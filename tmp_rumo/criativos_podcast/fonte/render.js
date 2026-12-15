const {chromium}=require('playwright');const fs=require('fs');
const k=process.argv[2];const S=JSON.parse(fs.readFileSync(`/home/user/cri/v2/spec_${k}.json`));const fps=30;const only=process.argv[3];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file:///home/user/cri/v2/comp.html');await p.evaluate(s=>setup(s),S);await p.waitForTimeout(300);
const dir=`/home/user/cri/v2/fr_${k}`;fs.mkdirSync(dir,{recursive:true});
const N=Math.round(S.dur*fps);const list=only?only.split(',').map(Number):[...Array(N).keys()];
for(const i of list){await p.evaluate(t=>frame(t),i/fps);await p.screenshot({path:`${dir}/${String(i).padStart(4,'0')}.png`,omitBackground:true});}
await b.close();console.log(k,list.length)})();
