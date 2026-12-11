const {chromium}=require('playwright');const fs=require('fs');
const V=JSON.parse(fs.readFileSync('/home/user/cri/tl.json'));const k=process.argv[2];const fps=30;const only=process.argv[3];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});
await p.goto('file:///home/user/cri/comp.html');await p.evaluate(tl=>setup(tl),V[k]);await p.waitForTimeout(300);
const dir=`/home/user/cri/fr_${k}`;fs.mkdirSync(dir,{recursive:true});
const N=Math.round(V[k].dur*fps);const list=only?only.split(',').map(Number):[...Array(N).keys()];
for(const i of list){await p.evaluate(t=>frame(t),i/fps);await p.screenshot({path:`${dir}/${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:90});}
await b.close();console.log(k,list.length)})();
