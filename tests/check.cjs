const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {inspect,failed} = require('../scripts/audit.cjs');
const root = path.resolve(__dirname,'..');
for (const name of fs.readdirSync(root,{recursive:true}).filter(n=>n.endsWith('.md'))) {
  const file = path.join(root,name);
  for (const [,link] of fs.readFileSync(file,'utf8').matchAll(/\]\(([^)]+)\)/g)) {
    if (!link.startsWith('http')) assert.ok(fs.existsSync(path.resolve(path.dirname(file),link.split('#')[0])),link);
  }
}
global.document = {
  documentElement:{clientWidth:320,scrollWidth:320},
  querySelectorAll:()=>[{tagName:'DIV',id:'wide',getBoundingClientRect:()=>({right:450})}]
};
const initial = inspect();
assert.equal(failed({initial,errors:[]}),false);
document.documentElement.scrollWidth = 450;
const open = inspect();
assert.deepEqual(open,{overflow:130,suspects:['DIV#wide']});
assert.equal(failed({initial,open,errors:[]}),true);
assert.equal(failed({initial:open,errors:[]}),true);
assert.equal(failed({initial,errors:['page error']}),true);
console.log('Local Markdown links and synthetic audit cases passed');
