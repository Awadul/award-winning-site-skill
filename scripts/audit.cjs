// node scripts/audit.cjs URL NEW_OUTPUT_DIR [OPEN_SELECTOR CLOSE_SELECTOR]
const fs = require('node:fs');
const path = require('node:path');
const {pathToFileURL} = require('node:url');

function inspect() {
  const width = document.documentElement.clientWidth;
  const overflow = document.documentElement.scrollWidth - width;
  const suspects = overflow > 0 ? [...document.querySelectorAll('body *')]
    .filter(el => el.getBoundingClientRect().right > width + 0.5)
    .slice(0, 10).map(el => el.tagName + (el.id ? '#' + el.id : '')) : [];
  return {overflow, suspects};
}

async function audit(browser, url, dir, open, close) {
  fs.mkdirSync(dir);
  const rows = [];
  for (const [width,height] of [[320,568],[390,844],[820,1180],[1440,900],[2560,1440],[740,360]]) {
    for (const reducedMotion of ['no-preference','reduce']) {
      const page = await browser.newPage({viewport:{width,height}, reducedMotion});
      const key = width + '-' + reducedMotion;
      const row = {width,height,reducedMotion,errors:[]};
      rows.push(row);
      page.on('pageerror', e => row.errors.push(e.message));
      page.on('console', m => { if (m.type()==='error') row.errors.push(m.text()); });
      page.setDefaultTimeout(10000);
      const capture = state => page.screenshot({path:path.join(dir,key+'-'+state+'.png'),fullPage:state==='full'});
      try {
        const response = await page.goto(url,{timeout:30000});
        if (response && !response.ok()) row.errors.push('HTTP '+response.status());
        await page.evaluate(() => document.fonts.ready);
        row.initial = await page.evaluate(inspect);
        await capture('viewport');
        await capture('full');
        if (open) {
          const trigger = page.locator(open).first();
          const dismiss = page.locator(close).first();
          await trigger.focus();
          await page.keyboard.press('Enter');
          await dismiss.waitFor({state:'visible'});
          row.open = await page.evaluate(inspect);
          await capture('open');
          await page.keyboard.press('Escape');
          await dismiss.waitFor({state:'hidden'});
          if (!await trigger.evaluate(el => document.activeElement===el))
            row.errors.push('Focus did not return');
        }
      } catch (e) { row.errors.push(e.message); }
      finally { await page.close(); }
      fs.writeFileSync(path.join(dir,'report.json'),JSON.stringify(rows,null,2));
    }
  }
  return rows.some(failed);
}

function failed(r) {
  return r.errors.length > 0 || r.initial?.overflow > 0 || r.open?.overflow > 0;
}

async function main() {
  const [target,dir,open,close] = process.argv.slice(2);
  if (!target || !dir || !!open !== !!close)
    throw Error('Expected URL or local file, new directory and optionally two selectors');
  const url = fs.existsSync(target) ? pathToFileURL(target).href : new URL(target).href;
  const browser = await require('playwright').chromium.launch({channel:process.env.BROWSER_CHANNEL || undefined});
  try { if (await audit(browser,url,dir,open,close)) process.exitCode = 1; }
  finally { await browser.close(); }
}
module.exports = {audit,inspect,failed};
if (require.main === module) main().catch(e => { console.error(e); process.exitCode = 1; });
