// node scripts/audit.cjs URL_OR_FILE NEW_FOLDER [OPEN_SELECTOR CLOSE_SELECTOR]
// Needs Node 22+ and Edge, Chrome or Chromium. Set BROWSER_PATH if it is not found.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {spawn} = require('node:child_process');
const {pathToFileURL} = require('node:url');
const running = new Set();
process.on('exit', () => running.forEach(c => c.kill()));
for (const sig of ['SIGINT','SIGTERM']) process.on(sig, () => process.exit(130));
const wait = ms => new Promise(r => setTimeout(r, ms));
const SIZES = [[320,568],[390,844],[820,1180],[1440,900],[2560,1440],[740,360]];
const SLOW_PAINT = 2000;

// Runs inside the page.
function inspect() {
  const width = document.documentElement.clientWidth;
  const overflow = document.documentElement.scrollWidth - width;
  const suspects = overflow > 0 ? [...document.querySelectorAll('body *')]
    .filter(el => el.getBoundingClientRect().right > width + 0.5)
    .slice(0, 10).map(el => el.tagName + (el.id ? '#' + el.id : '')) : [];
  return {overflow, suspects};
}

function failed(r) {
  return r.errors.length > 0 || r.initial?.overflow > 0 || r.open?.overflow > 0;
}

function findBrowser() {
  const p = process.env;
  const found = [p.BROWSER_PATH,
    ...[p['PROGRAMFILES(X86)'], p.PROGRAMFILES, p.LOCALAPPDATA].filter(Boolean).flatMap(d =>
      [path.join(d,'Microsoft/Edge/Application/msedge.exe'), path.join(d,'Google/Chrome/Application/chrome.exe')]),
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser','/usr/bin/microsoft-edge'
  ].find(f => f && fs.existsSync(f));
  if (!found) throw Error('No Edge, Chrome or Chromium found. Set BROWSER_PATH.');
  return found;
}

// A new profile each time, so the first paint is a real first visit.
async function launch() {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(),'site-audit-'));
  const child = spawn(findBrowser(), ['--headless=new','--remote-debugging-port=0',
    '--user-data-dir=' + profile,'--no-first-run','--hide-scrollbars','about:blank'], {stdio:'ignore'});
  running.add(child); child.once('exit', () => running.delete(child));
  const portFile = path.join(profile,'DevToolsActivePort');
  let port;
  for (let i = 0; i < 80 && !port; i++) {
    await wait(150);
    try { port = fs.readFileSync(portFile,'utf8').split('\n')[0]; } catch {}
  }
  if (!port) { child.kill(); throw Error('The browser did not start'); }
  const base = 'http://127.0.0.1:' + port;
  return {
    async page() {
      const target = await (await fetch(base + '/json/new?about:blank',{method:'PUT'})).json();
      const ws = new WebSocket(target.webSocketDebuggerUrl);
      await new Promise((ok,no) => { ws.onopen = ok; ws.onerror = no; });
      let id = 0; const pending = {}, on = {};
      ws.onmessage = m => {
        const d = JSON.parse(m.data);
        if (d.id) { const p = pending[d.id]; delete pending[d.id]; d.error ? p[1](Error(d.error.message)) : p[0](d.result); }
        else on[d.method]?.(d.params);
      };
      const send = (method, params = {}, limit = 30000) => new Promise((ok,no) => {
        const t = setTimeout(() => no(Error(method + ' took too long')), limit);
        const n = ++id; pending[n] = [v => { clearTimeout(t); ok(v); }, e => { clearTimeout(t); no(e); }];
        ws.send(JSON.stringify({id:n,method,params}));
      });
      const js = async expression => {
        const r = await send('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});
        if (r.exceptionDetails) throw Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
        return r.result.value;
      };
      return {send, js, on, close: () => fetch(base + '/json/close/' + target.id).then(() => ws.close())};
    },
    async close() {
      const gone = new Promise(r => child.once('exit', r));
      child.kill(); await Promise.race([gone, wait(3000)]); await wait(300);
      try { fs.rmSync(profile,{recursive:true,force:true,maxRetries:5,retryDelay:300}); } catch {}
    }
  };
}

const VISIBLE = s => `(() => { const e = document.querySelector(${JSON.stringify(s)}); if (!e) return null;
  return e.checkVisibility({visibilityProperty:true,opacityProperty:true}); })()`;

async function visit(browser, url, dir, width, height, reduce, open, close) {
  const row = {width,height,reducedMotion:reduce ? 'reduce' : 'no-preference',errors:[],notes:[]};
  const key = width + 'x' + height + (reduce ? '-reduced' : '');
  const p = await browser.page();
  p.on['Runtime.exceptionThrown'] = e => row.errors.push(e.exceptionDetails.exception?.description || e.exceptionDetails.text);
  p.on['Runtime.consoleAPICalled'] = e => { if (e.type === 'error') row.errors.push(e.args.map(a => a.value ?? a.description).join(' ')); };
  p.on['Network.responseReceived'] = e => { if (e.response.status >= 400) row.errors.push('HTTP ' + e.response.status + ' ' + e.response.url); };
  p.on['Network.loadingFailed'] = e => { if (!e.canceled) row.errors.push('Failed to load a ' + e.type + ': ' + e.errorText); };
  const press = async (key,code,text) => { for (const type of ['keyDown','keyUp'])
    await p.send('Input.dispatchKeyEvent',{type,key,code:key,windowsVirtualKeyCode:code,...(type === 'keyDown' && text ? {text} : {})}); };
  const until = async (selector,want) => { for (let i = 0; i < 40; i++) { if (!!await p.js(VISIBLE(selector)) === want) return; await wait(100); }
    throw Error(selector + (want ? ' did not open' : ' did not close')); };
  const shot = async (name,extra = {}) => fs.writeFileSync(path.join(dir,key + '-' + name + '.jpg'),
    Buffer.from((await p.send('Page.captureScreenshot',{format:'jpeg',quality:80,...extra})).data,'base64'));
  try {
    for (const d of ['Page','Runtime','Network']) await p.send(d + '.enable');
    await p.send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:false});
    await p.send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:row.reducedMotion}]});
    const loaded = new Promise(r => { p.on['Page.loadEventFired'] = r; });
    const nav = await p.send('Page.navigate',{url});
    if (nav.errorText) throw Error('Could not open the page: ' + nav.errorText);
    if (await Promise.race([loaded.then(() => 'done'), wait(20000)]) !== 'done') row.notes.push('Still loading after 20 seconds');
    await p.js('Promise.race([document.fonts.ready.then(() => 1), new Promise(r => setTimeout(r,5000))])');
    await wait(2500);
    row.initial = await p.js('(' + inspect + ')()');
    if (!await p.js(VISIBLE('h1'))) row.notes.push('No visible main heading at the top');
    if (reduce) {
      row.running = await p.js("document.getAnimations().filter(a => a.playState === 'running' && a.timeline === document.timeline && a.effect.getComputedTiming().duration > 50).length");
      if (row.running) row.notes.push(row.running + ' animations still running with reduced motion');
    }
    await shot('first');
    const total = await p.js(`(async () => { const s = ms => new Promise(r => setTimeout(r,ms));
      for (let y = 0; y < document.documentElement.scrollHeight && y < 30000; y += innerHeight * .7) { scrollTo({top:y,behavior:'instant'}); await s(90); }
      scrollTo({top:0,behavior:'instant'}); await s(300); return document.documentElement.scrollHeight; })()`);
    await shot('full',{captureBeyondViewport:true,clip:{x:0,y:0,width,height:Math.min(total,15000),scale:width > 1500 ? .5 : 1}});
    if (open) {
      if (!await p.js(`(() => { const e = document.querySelector(${JSON.stringify(open)}); if (!e) return false; e.focus(); window.__opener = e; return document.activeElement === e; })()`))
        throw Error(open + ' was not found or cannot take focus');
      await press('Enter',13,'\r');
      await until(close,true); await wait(600);
      row.open = await p.js('(' + inspect + ')()');
      await shot('open');
      await press('Escape',27);
      await until(close,false); await wait(600);
      if (!await p.js('document.activeElement === window.__opener')) row.errors.push('Focus did not return');
    }
  } catch (e) { row.errors.push(e.message); }
  await p.close().catch(() => {});
  return row;
}

async function audit(url, dir, open, close) {
  fs.mkdirSync(dir);
  // First visit, alone and in a new profile, so nothing else slows it or helps it.
  let browser = await launch(), first;
  try { first = await firstVisit(browser,url); } finally { await browser.close(); }
  console.log('first visit | first paint ' + first.firstPaintMs + 'ms' + (first.slow ? ' | SLOW: show text and a still before anything heavy' : ''));
  const jobs = SIZES.flatMap(([width,height]) => [false,true].map(reduce => ({width,height,reduce})));
  const rows = Array(jobs.length);
  let next = 0;
  await Promise.all([0,1,2].map(async () => {
    const b = await launch();
    try {
      for (let i; (i = next++) < jobs.length;) {
        const {width,height,reduce} = jobs[i];
        rows[i] = await visit(b,url,dir,width,height,reduce,open,close);
      }
    } finally { await b.close(); }
  }));
  fs.writeFileSync(path.join(dir,'report.json'),JSON.stringify({url,first,rows},null,2));
  for (const r of rows) console.log([r.width + 'x' + r.height + (r.reducedMotion === 'reduce' ? ' reduced' : ''), failed(r) ? 'FAILED' : 'ok',
    r.initial?.overflow > 0 ? 'sideways scroll ' + r.initial.overflow + 'px' : '',
    r.open?.overflow > 0 ? 'sideways scroll when open ' + r.open.overflow + 'px' : '',
    ...r.errors.map(e => e.split('\n')[0]), ...r.notes].filter(Boolean).join(' | '));
  return rows.some(failed);
}

async function firstVisit(browser, url) {
  const p = await browser.page();
  await p.send('Page.enable');
  await p.send('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
  const nav = await p.send('Page.navigate',{url});
  if (nav.errorText) throw Error('Could not open the page: ' + nav.errorText);
  let ms = -1;
  for (let i = 0; i < 100 && ms < 0; i++) {
    await wait(200);
    ms = await p.js("Math.round(performance.getEntriesByName('first-contentful-paint')[0]?.startTime ?? -1)").catch(() => -1);
  }
  await p.close();
  return {firstPaintMs:ms, slow:ms < 0 || ms > SLOW_PAINT};
}

async function main() {
  const [target,dir,open,close] = process.argv.slice(2);
  if (!target || !dir || !!open !== !!close)
    throw Error('Usage: node audit.cjs URL_OR_FILE NEW_FOLDER [OPEN_SELECTOR CLOSE_SELECTOR]');
  if (typeof WebSocket === 'undefined') throw Error('Node 22 or later is needed');
  const url = fs.existsSync(target) ? pathToFileURL(path.resolve(target)).href : new URL(target).href;
  if (await audit(url,dir,open,close)) process.exitCode = 1;
}
module.exports = {audit,inspect,failed,launch};
if (require.main === module) main().catch(e => { console.error(e.message); process.exitCode = 1; });
