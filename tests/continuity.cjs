// node tests/continuity.cjs — real layout and input, no timing claims.
const assert = require('node:assert/strict');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {launch} = require('../scripts/audit.cjs');
const url = pathToFileURL(path.resolve(__dirname,'../examples/continuous.html')).href;
const wait = ms => new Promise(resolve=>setTimeout(resolve,ms));
async function until(page, condition) {
  for (let n=0; n<100; n++) {
    if (await page.js(condition)) return;
    await wait(50);
  }
  throw Error('Timed out waiting for '+condition);
}

// Run inside the example. Read rendered coordinates independently of its sampler.
async function inspectJourney() {
  const box = id=>document.getElementById(id).getBoundingClientRect();
  const tick = ()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())));
  const check = (ok,reason)=>{ if(!ok) throw Error(reason+' at scrollY='+scrollY) };
  const sections=[...document.querySelectorAll('section')];
  const [a,b,c]=sections.map(el=>el.offsetTop);
  check(a===0 && b>0 && c-b>b,'Expected two unequal scroll spans');
  check(document.documentElement.scrollWidth===innerWidth,'Horizontal overflow');
  const pose = ()=>{
    const m=box('moon'), ring=document.getElementById('ring').getScreenCTM();
    return [m.x,m.y,m.width,m.height,box('water').top,ring.e,ring.f,box('ring').width];
  };
  const jump=async y=>{scrollTo(0,y); await tick(); return pose()};
  const frames=new Map();
  const ys=[a,b/4,b/2,.75*b,b-4,b,b+4,b+(c-b)/4,(b+c)/2,b+.75*(c-b),c];
  for(const y of ys){
    const row=await jump(y);
    frames.set(y,row);
    const [x,top,w,h,water,rx,ry,rw]=row;
    check(Math.abs(scrollY-y)<1,'Unreachable stop');
    check(document.querySelectorAll('#disc #moon').length===1 && x>0 && x+w<innerWidth && top>0,'Missing, duplicate or cropped subject');
    check(Math.abs(box('reflection').left+box('reflection').width/2-(x+w/2))<w*.15,'Reflection detached');
    if(y===b) check(Math.abs(top+h-water)<.5 && Math.abs(ry-water)<.5 && Math.abs(rx-x-w/2)<.5,'Contact missed');
    if(y<=b) check(rw===0,'Ripple before contact');
    if(y>b && y<c) check(rw>0 && Math.abs(ry-water)<.5,'Missing or drifting ripple');
    for (const section of sections) {
      if (+getComputedStyle(section).opacity===0){
        check(section.querySelector('a').inert,'Hidden link takes focus');
        continue;
      }
      for (const el of section.querySelectorAll('small,h1,h2,p,a')) {
        const r=el.getBoundingClientRect();
        check(r.bottom<=top || r.top>=top+h || r.right<=x || r.left>=x+w,'Copy crosses subject');
      }
    }
  }
  const center=y=>frames.get(y)[0]+frames.get(y)[2]/2;
  check(Math.abs((center(b)-center(b-4))-(center(b+4)-center(b)))<.1,'Camera speed jumps at contact');
  for(const y of ys.reverse()){
    const current=await jump(y);
    check(current.every((n,i)=>Math.abs(n-frames.get(y)[i])<.1),'Reverse pose differs');
  }
  const titleTop=document.querySelector('h1').getBoundingClientRect().top;
  await jump(c);
  return {moon:frames.get(a),titleTop};
}

async function run(browser,width,height,mode='motion') {
  const page=await browser.page(), errors=[];
  page.on['Runtime.exceptionThrown']=event=>errors.push(event.exceptionDetails.text);
  try {
    await page.send('Page.enable');
    await page.send('Runtime.enable');
    const mobile=width<900;
    await page.send('Emulation.setDeviceMetricsOverride',{width,height,mobile,deviceScaleFactor:mobile?2:1});
    await page.send('Emulation.setTouchEmulationEnabled',{enabled:mobile});
    if (mode==='reduced') await page.send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
    if (mode==='no-script') await page.send('Emulation.setScriptExecutionDisabled',{value:true});
    await page.send('Page.navigate',{url:url+'#touch'});
    await until(page,"document.readyState==='complete' && document.getElementById('touch') && scrollY>0");
    if (mode==='no-script') {
      assert.equal(await page.js("document.querySelectorAll('section a[href]').length===3 && document.getElementById('pause').hidden && !document.querySelector('.ready')"),true);
      await page.js("document.querySelector('#touch a').click()");
      await until(page,"location.hash==='#drift' && scrollY>innerHeight");
    } else {
      await until(page,"Math.abs(document.getElementById('moon').getBoundingClientRect().bottom - document.getElementById('water').getBoundingClientRect().top)<.5");
      if (mode==='reduced') {
        assert.equal(await page.js("document.getElementById('pause').hidden"),true);
        await page.js("document.getElementById('drift').scrollIntoView()");
        await until(page,"!document.getElementById('again').inert");
        await page.js("document.getElementById('again').click()");
        await until(page,"scrollY===0 && !replay");
      } else {
        const opening=await page.js('('+inspectJourney+')()');
        assert.equal(await page.js("JSON.stringify(sample(0,innerWidth,innerHeight))===JSON.stringify(sample(3,innerWidth,innerHeight))"),true);
        await page.js("document.getElementById('pause').click()");
        for (let pass=0; pass<2; pass++) {
          await page.js("document.getElementById('drift').scrollIntoView()");
          await until(page,"!document.getElementById('again').inert && scrollY>innerHeight");
          await page.js("document.getElementById('again').focus()");
          for(const type of ['keyDown','keyUp']) await page.send('Input.dispatchKeyEvent',{type,key:'Enter',code:'Enter',windowsVirtualKeyCode:13});
          await until(page,"!!replay");
          const visibleBeforeReset=await page.js(`new Promise(resolve=>{
            function observe(){
              if(!replay) return resolve(false);
              const intro=document.getElementById('fall');
              const alpha=Number(getComputedStyle(document.querySelector('main')).opacity);
              const top=intro.querySelector('h1').getBoundingClientRect().top;
              if(scrollY>0 && Math.abs(top-${opening.titleTop})<1 &&
                alpha>.1 && alpha<.99 && getComputedStyle(intro).opacity==='1') return resolve(true);
              requestAnimationFrame(observe);
            }
            observe();
          })`);
          assert.ok(visibleBeforeReset,'Opening copy must fade in before scroll resets');
          await until(page,"scrollY===0 && document.activeElement.id==='fall' && !replay");
          const first=await page.js("document.getElementById('moon').getBoundingClientRect().toJSON()");
          assert.ok(Math.abs(first.x-opening.moon[0])<.1 && Math.abs(first.y-opening.moon[1])<.1);
          assert.equal(await page.js("paused && !document.querySelector('#fall a').inert"),true);
        }
      }
    }
    assert.deepEqual(errors,[]);
    console.log(width+'x'+height+' '+mode+' passed');
  } finally { await page.close(); }
}

(async()=>{
  const browser=await launch();
  try {
    for(const [w,h] of [[1440,900],[390,844],[320,568],[740,360]]) await run(browser,w,h);
    await run(browser,390,844,'reduced');
    await run(browser,390,844,'no-script');
  } finally { await browser.close(); }
})().catch(error=>{console.error(error);process.exitCode=1});
