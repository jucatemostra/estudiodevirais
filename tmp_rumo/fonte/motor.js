(function(){
const B='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const TIP='RIASEC', EST='POVL';
function calcular(resp){ // resp: array de 0..4 na ordem de PERGUNTAS
  const soma={},n={};
  PERGUNTAS.forEach((p,i)=>{soma[p.t]=(soma[p.t]||0)+(resp[i]??2);n[p.t]=(n[p.t]||0)+1;});
  const s={};Object.keys(soma).forEach(k=>s[k]=Math.round(soma[k]/(n[k]*4)*100));
  return s;
}
function codificar(s,sit,form){
  const q=v=>B[Math.max(0,Math.min(35,Math.round(v/100*35)))];
  const raw=TIP.split('').map(k=>q(s[k])).join('')+EST.split('').map(k=>q(s[k])).join('')+B[sit]+B[form];
  let ck=0;for(const ch of raw)ck=(ck*7+B.indexOf(ch))%36;
  const c=raw+B[ck];
  return c.slice(0,4)+'-'+c.slice(4,8)+'-'+c.slice(8,13);
}
function decodificar(code){
  const c=(code||'').toUpperCase().replace(/[^0-9A-Z]/g,'');
  if(c.length!==13)return null;
  let ck=0;for(const ch of c.slice(0,12))ck=(ck*7+B.indexOf(ch))%36;
  if(B[ck]!==c[12])return null;
  const v=ch=>Math.round(B.indexOf(ch)/35*100);
  const s={};TIP.split('').forEach((k,i)=>s[k]=v(c[i]));EST.split('').forEach((k,i)=>s[k]=v(c[6+i]));
  return {s,sit:B.indexOf(c[10]),form:B.indexOf(c[11])};
}
function ranking(s,form){
  const media=TIP.split('').reduce((a,k)=>a+s[k],0)/6;
  const lista=PROFISSOES.map(p=>{
    const w=[3,2,1];let raw=0;
    p.c.split('').forEach((k,i)=>raw+=w[i]*(s[k]-media));
    raw/=6;
    if(form===0&&p.f==='L')raw+=3; if(form===1&&p.f==='T')raw+=3; if(form===2&&p.f==='S')raw+=3;
    return {...p,raw};
  }).sort((a,b)=>b.raw-a.raw);
  const mx=lista[0].raw,mn=lista[lista.length-1].raw||0;
  lista.forEach(p=>p.pct=Math.round(35+63*(p.raw-mn)/((mx-mn)||1)));
  return lista;
}
function topTipos(s){return TIP.split('').sort((a,b)=>s[b]-s[a]);}
window.MOTOR={calcular,codificar,decodificar,ranking,topTipos,TIP,EST};
})();
