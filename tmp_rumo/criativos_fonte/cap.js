const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});
const S='/home/user/cri/shots/';
await p.goto('file:///home/user/carreira/index.html');await p.screenshot({path:S+'00_landing.png'});
await p.click('text=Começar o teste grátis');await p.fill('#nome','');
await p.click('#sit button:nth-child(1)');await p.click('#form button:nth-child(3)');await p.screenshot({path:S+'01_dados.png'});
await p.click('text=Ir para as perguntas');
const val={A:4,E:4,S:3,I:2,R:1,C:1,P:3,O:1,V:3,L:4};
const Q=await p.evaluate(()=>PERGUNTAS.map(q=>q.t));
for(let k=0;k<Q.length;k++){const n=val[Q[k]];
  if([0,2,4,9,16,23,30].includes(k)){await p.screenshot({path:S+`q${String(k).padStart(2,'0')}_a.png`});
   await p.evaluate(n=>document.querySelectorAll('#opcoes button')[n].classList.add('on'),n);await p.screenshot({path:S+`q${String(k).padStart(2,'0')}_b.png`});}
  await p.click(`#opcoes button:nth-child(${n+1})`);await p.waitForTimeout(220);}
await p.waitForTimeout(300);await p.screenshot({path:S+'calc1.png'});await p.waitForTimeout(1400);await p.screenshot({path:S+'calc2.png'});
await p.waitForTimeout(3000);await p.screenshot({path:S+'res_full.png',fullPage:true});
console.log(await p.evaluate(()=>document.getElementById('perfil').innerText));await b.close();})();
