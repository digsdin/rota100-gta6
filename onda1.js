/* Onda 1 (DMAIC): progresso único entre abas, anel de % automático e telas mais leves */
{
const R=window.R100,PTS=window.PONTOS;if(!R||!PTS)throw new Error("p1.js precisa carregar antes");
const nz=t=>(t||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/\(cap\.[^)]*\)/g,"").replace(/[^a-z0-9]+/g," ").trim();

/* ---------- 1. Progresso único: o mesmo item em abas diferentes vira um só ---------- */
const GEN=new Set(["","1","2","3"]);
const groups={};PTS.forEach(p=>{if(p.camada)return; /* camadas: nomes genéricos repetidos (ex.: "Meteorite Fragment" x211) — cada ponto conta só por si */const k=nz(p.nome);if(k.length<5||GEN.has(k)||/^#?\d+$/.test(k))return;(groups[k]=groups[k]||[]).push(p)});
/* cartas citadas no Tudo em ordem ("Carta da Vicki") = a carta do Banco de dados */
const core=t=>nz(t).replace(/\b\d+\b/g," ").replace(/\b(perdivel|carta|cartas|da|do|de)\b/g," ").replace(/\s+/g," ").trim();
PTS.filter(p=>p.cat==="tk").forEach(t=>{const ct=" "+core(t.nome)+" ";PTS.filter(c=>c.cat==="cd").forEach(c=>{const cc=core(c.nome).split(" (")[0];if(cc.length>=4&&ct.includes(" "+cc+" ")){const k="tk:"+t.id;(groups[k]=groups[k]||[t]).push(c)}})});
const md1=R.byId("md0");PTS.filter(p=>p.cat==="tx"&&/medita/i.test(p.nome)&&/cap\.? ?1/i.test(p.nome)).forEach(t=>{if(md1)groups["md:"+t.id]=[t,md1]});
const twins=new Map();Object.values(groups).forEach(g=>{if(g.length>1)g.forEach(p=>twins.set(p.id,g))});
const raw=p=>p.src==="c"?!!(S.c&&S.c[p.id]):p.src==="x"?!!(S.x&&S.x[p.id]):!!(S.t&&S.t[p.id.slice(1)]);
const put=(p,v)=>{if(p.src==="c"){S.c=S.c||{};S.c[p.id]=v}else if(p.src==="x"){S.x=S.x||{};S.x[p.id]=v}else{S.t=S.t||{};S.t[p.id.slice(1)]=v}if(p.inp&&"checked"in p.inp)p.inp.checked=v;if(p.el)p.el.classList.toggle("d",v)};
function syncTwins(p,v){const g=twins.get(p.id);if(!g)return false;let ch=false;g.forEach(q=>{if(raw(q)!==v){put(q,v);ch=true}});return ch}
/* migração: se qualquer cópia já estava marcada, marca todas */
let mig=0;new Set(twins.values()).forEach(g=>{if(g.some(raw)&&!g.every(raw)){g.forEach(q=>put(q,true));mig++}});
if(mig){save();try{drawC();drawT()}catch(e){}}
/* qualquer caixa marcada em qualquer lista propaga para as cópias */
document.addEventListener("change",e=>{const i=e.target;let id=null;if(i.matches("input[data-c]"))id=i.dataset.c;else if(i.matches("input[data-t]"))id="t"+i.dataset.t;if(!id)return;
 const p=R.byId(id);if(p&&syncTwins(p,i.checked)){save();try{drawC();drawT()}catch(err){}}setTimeout(auto,0)},true);
/* a ficha e as outras telas usam R.setDone: passa a propagar também */
const sd=R.setDone;R.setDone=(p,v)=>{sd(p,v);if(syncTwins(p,v)){save();try{drawC();drawT()}catch(e){}}auto()};
document.addEventListener("click",e=>{if(!e.target.closest("#ficha [data-fd]"))return;const id=document.getElementById("ficha").dataset.pid;setTimeout(()=>{const p=R.byId(id);if(p&&syncTwins(p,raw(p))){save();try{drawC();drawT()}catch(err){}}auto()},0)},true);
new MutationObserver(()=>setTimeout(auto,0)).observe(document.getElementById("ficha"),{attributes:true,attributeFilter:["class"]});

/* ---------- 2. Anel de %: requisitos que viram contagem passam a contar sozinhos ---------- */
const done=pre=>PTS.filter(p=>p.cat===pre&&raw(p));
const cardSets=()=>{const s={};PTS.filter(p=>p.cat==="cd").forEach(p=>{const k=p.id.split("_")[0];(s[k]=s[k]||[]).push(raw(p))});return Object.values(s).filter(a=>a.every(Boolean)).length};
const MD=[1,2,2,2,2,2,2,2,2,1];
const AUTO={gang:()=>done("go").length,bank:()=>done("bn").length,pay:()=>done("pd").length,
 vault:()=>done("bn").filter(p=>+p.id.slice(2)>=14).length,kenton:()=>done("ks").length,cards:cardSets,waink:()=>done("wk").length,under:()=>done("uw").length,
 mags:()=>done("tm").length+done("bk").length,med:()=>done("md").reduce((a,p)=>a+(MD[+p.id.slice(2)]||1),0),flam:()=>done("fl").length,
 style:()=>done("st").length+done("wt").length,drone:()=>done("dr").length*3,shoot:()=>(raw(R.byId("sr0")||{})?18:0)+(raw(R.byId("sr1")||{})?24:0),bret:null};
delete AUTO.bret;
function auto(){S.r=S.r||{};let ch=false;Object.entries(AUTO).forEach(([k,f])=>{const v=f();if(S.r[k]!==v){S.r[k]=v;ch=true}});if(ch){save();try{drawReqs()}catch(e){}}try{totals()}catch(e){}mark()} /* % recalcula sempre: marcar camada também conta */
function mark(){document.querySelectorAll("#reqs .req").forEach(row=>{const inp=row.querySelector("input[data-k]");if(!inp||!AUTO[inp.dataset.k])return;
 row.querySelectorAll("button[data-k]").forEach(b=>b.hidden=true);inp.readOnly=true;inp.title="Conta sozinho pelo que você marca nas listas";
 if(!row.querySelector(".autoTag")){const t=document.createElement("span");t.className="lt i autoTag";t.textContent="automático";t.style.marginLeft="6px";const nm=row.querySelector(".nm");if(nm)nm.firstChild.after(t)}})}
const reqs=document.getElementById("reqs");if(reqs)new MutationObserver(()=>mark()).observe(reqs,{childList:true});
auto();

/* ---------- 3. Telas mais leves ---------- */
/* Tudo em ordem: só o capítulo atual vem aberto; os outros ficam recolhidos */
function fold(){document.querySelectorAll("#ordem .card.chap").forEach(c=>{const cap=+c.dataset.cap||6,open=cap===Math.min(S.cap||1,6);
 let btn=c.querySelector(".foldBtn");const items=c.querySelectorAll("label.tl").length,left=[...c.querySelectorAll("label.tl input")].filter(i=>!i.checked).length;
 if(!btn){btn=document.createElement("button");btn.className="ghost foldBtn";btn.type="button";btn.style.cssText="width:100%;margin-top:8px";c.querySelector("h2").after(btn);
  btn.onclick=()=>{c.classList.toggle("folded");label()}}
 const label=()=>{btn.textContent=c.classList.contains("folded")?`Mostrar ${items} itens (${left} faltando) ▾`:"Recolher ▴";btn.setAttribute("aria-expanded",!c.classList.contains("folded"))};
 if(!c.dataset.touched){c.classList.toggle("folded",!open)}label()})}
document.addEventListener("click",e=>{const b=e.target.closest(".foldBtn");if(b)b.closest(".card").dataset.touched=1},true);
const css=document.createElement("style");css.textContent=`
#ordem .card.chap.folded>label.tl,#ordem .card.chap.folded>.tip{display:none!important}
/* o navegador só desenha o que está perto da tela */
#db .crow2,#db .crow,#ordem label.tl,#eggs .egg,#mgenie .pr,#reqs .req,.cset>label{content-visibility:auto;contain-intrinsic-size:auto 56px}
.view:not(.on){content-visibility:hidden}`;document.head.appendChild(css);
fold();document.getElementById("capSel").addEventListener("change",()=>{document.querySelectorAll("#ordem .card.chap").forEach(c=>delete c.dataset.touched);fold()});
}
