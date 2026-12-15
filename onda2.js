/* Onda 2 — menu com 9 seções, sub-abas, busca única e ícones únicos */
(()=>{
const side=document.getElementById("side");if(!side)return;
const nav=side.querySelector("nav");if(!nav)return;
const G=[
 ["inicio","🏠","Hoje",[["home","🏠 Hoje"]]],
 ["ordem","📜","Tudo em ordem",[["inicio","📋 Passo a passo"],["ordem","📜 Ordem"],["rota","🧭 Rota"],["hoje","📅 Rota de hoje"]]],
 ["check","✅","Checklist 100%",[["check","✅ Checklist"]]],
 ["mapa","🗺️","Mapa",[["mapa2","🗺️ Mapa"],["perto","📍 Perto de mim"],["calor","🔥 Calor"],["mapa","🏙️ Rota no mapa"]]],
 ["colecoes","📚","Coleções",[["db","📚 Banco de dados"],["cats2","📂 Categorias"],["eggs","🥚 Easter eggs"],["garagem","🚗 Garagem"],["trofeus","🏆 Troféus e cheats"]]],
 ["descobrir","✨","Descobrir",[["descobrir","✨ Para você"],["guias","📰 Guias"]]],
 ["up","🛠️","Upgrades e treino",[["up","🛠️ Upgrades"]]],
 ["fim","🎬","Finais",[["fim","🎬 Finais"]]],
 ["jornada","📊","Jornada e Pro",[["jornada","📊 Sua jornada"],["save","🔎 Analisar meu save"],["pro","✨ Rota 100% Pro"]]],
["novidades","🆕","Novidades",[["novidades","🆕 Novidades"]]]
];
const groupOf={};G.forEach(g=>g[3].forEach(([v])=>groupOf[v]=g));
/* botões originais ficam escondidos: o resto do app continua clicando neles */
const old=[...nav.querySelectorAll("button[data-v]")];
const btn=v=>nav.querySelector(`:scope > :not(.nav9) button[data-v="${v}"], :scope > button[data-v="${v}"]`);
const box=document.createElement("div");box.className="nav9";
G.forEach(([k,ic,nome,subs])=>{if(!subs.some(([v])=>btn(v)))return;
 const b=document.createElement("button");b.type="button";b.className="g9";b.dataset.g=k;
 b.innerHTML=`<i>${ic}</i><span>${nome}</span>${subs.filter(([v])=>btn(v)).length>1?`<small title="${subs.filter(([v])=>btn(v)).length} telas neste grupo" aria-label="${subs.filter(([v])=>btn(v)).length} telas">${subs.filter(([v])=>btn(v)).length} telas</small>`:""}`;box.appendChild(b)});
nav.querySelectorAll(":scope > *").forEach(el=>el.classList.add("navOld"));
nav.prepend(box);
const lv=document.getElementById("liveBtn");if(lv&&nav.contains(lv)){const w=document.createElement("div");w.className="liveW";nav.appendChild(w);w.appendChild(lv)}
let last={};try{last=JSON.parse(localStorage.getItem("r100sub")||"{}")}catch(e){}
box.addEventListener("click",e=>{const b=e.target.closest(".g9");if(!b)return;const g=G.find(x=>x[0]===b.dataset.g);
 const v=(last[g[0]]&&btn(last[g[0]]))?last[g[0]]:g[3].find(([v])=>btn(v))[0];btn(v).click()});
/* sub-abas */
const main=document.querySelector("main");const bar=document.createElement("div");bar.id="subT";bar.setAttribute("role","tablist");bar.hidden=true;main.prepend(bar);
function mark(v){const g=groupOf[v];box.querySelectorAll(".g9").forEach(b=>{const on=!!g&&b.dataset.g===g[0];b.classList.toggle("on",on);b.setAttribute("aria-current",on?"page":"false")});
 if(!g||g[3].length<2){bar.hidden=true;return}
 last[g[0]]=v;try{localStorage.setItem("r100sub",JSON.stringify(last))}catch(e){}
 bar.hidden=false;bar.innerHTML=g[3].filter(([s])=>btn(s)).map(([s,t])=>`<button type="button" role="tab" data-sv="${s}" aria-selected="${s===v}" class="${s===v?"on":""}">${t}</button>`).join("");
 const on=bar.querySelector(".on");if(on)on.scrollIntoView({block:"nearest",inline:"center"})}
bar.addEventListener("click",e=>{const b=e.target.closest("[data-sv]");if(b)btn(b.dataset.sv).click()});
document.addEventListener("click",e=>{const t=e.target.closest("nav button[data-v]");if(t)setTimeout(()=>mark(t.dataset.v),0)});
/* ícones únicos nos botões originais (o título do topo usa o texto deles) e na barra de baixo */
G.forEach(g=>g[3].forEach(([v,t])=>{const b=btn(v);if(b)b.textContent=t}));
const bo=document.querySelector('.bbar [data-v="ordem"] i');if(bo)bo.textContent="📜";
/* busca única: um botão no topo abre a busca geral; campos das abas viram filtros da lista */
const srchBtn=[...document.querySelectorAll("#capBar button")].find(b=>/Buscar/.test(b.textContent));
const tb=document.getElementById("tbSec");
if(srchBtn&&tb){const s=document.createElement("button");s.type="button";s.id="tbSrch";s.setAttribute("aria-label","Buscar em tudo");s.textContent="🔍";s.onclick=()=>srchBtn.click();tb.after(s)}
document.querySelectorAll('input[placeholder^="🔍 Buscar:"]').forEach(i=>{i.placeholder="Filtrar esta lista…";i.setAttribute("aria-label","Filtrar esta lista")});
document.addEventListener("keydown",e=>{if(e.key==="/"&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)&&srchBtn){e.preventDefault();srchBtn.click()}});
const cur=old.find(b=>b.classList.contains("on"));mark(cur?cur.dataset.v:"inicio");
/* estilos */
const st=document.createElement("style");st.textContent=`
#side nav .navOld{display:none!important}
.liveW{margin-top:10px;padding-top:10px;border-top:1px solid rgba(255,255,255,.08)}
.liveW #liveBtn{width:100%;min-height:48px}
.nav9{display:flex;flex-direction:column;gap:4px;padding:4px 0}
.nav9 .g9{display:flex;align-items:center;gap:12px;min-height:48px;padding:10px 14px;border-radius:14px;border:1px solid transparent;background:none;color:inherit;font:inherit;font-size:clamp(15px,1.05rem,17px);text-align:left;cursor:pointer;transition:background .2s,border-color .2s,transform .15s}
.nav9 .g9 i{font-style:normal;font-size:1.2em;width:1.6em;text-align:center}
.nav9 .g9 span{flex:1}
.nav9 .g9 small{font-size:12px;opacity:.65;padding:2px 8px;border-radius:99px;background:rgba(255,255,255,.08)}
.nav9 .g9:hover{background:rgba(255,255,255,.06)}
.nav9 .g9:active{transform:scale(.98)}
.nav9 .g9.on{background:linear-gradient(90deg,rgba(255,60,172,.22),rgba(120,75,255,.14));border-color:rgba(255,60,172,.45)}
#subT{position:sticky;top:var(--subTop,0px);z-index:20;display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;padding:10px 2px;margin:0 0 6px;background:linear-gradient(var(--bg,#120d1d) 75%,transparent)}
#subT::-webkit-scrollbar{display:none}
#subT button{flex:none;min-height:44px;padding:8px 16px;border-radius:99px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.05);color:inherit;font:inherit;font-size:clamp(14px,.95rem,16px);cursor:pointer;transition:background .2s,border-color .2s}
#subT button.on{background:rgba(255,60,172,.2);border-color:rgba(255,60,172,.6);font-weight:600}
#tbSrch{min-width:44px;min-height:44px;border-radius:12px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.05);color:inherit;font-size:18px;cursor:pointer;margin-left:6px}
`;document.head.appendChild(st);
})();
