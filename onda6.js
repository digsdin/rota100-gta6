/* Onda 6 — Início de verdade (painel). O antigo "Início perfeito" vira "Passo a passo" dentro de Tudo em ordem.
   Carrega ANTES de onda2.js (para o menu ver a nova tela) e desenha depois que tudo carregou. */
(()=>{
const main=document.querySelector("main"),old=document.getElementById("inicio"),nav=document.querySelector("#side nav");
if(!main||!old||!nav)return;
const home=document.createElement("section");home.className="view";home.id="home";main.insertBefore(home,old);
const nb=document.createElement("button");nb.dataset.v="home";nb.textContent="🏠 Início";nav.insertBefore(nb,nav.firstChild);
const ob=nav.querySelector('button[data-v="inicio"]');if(ob)ob.textContent="📋 Passo a passo";
const bb=document.querySelector('.bbar [data-v="inicio"]');if(bb)bb.dataset.v="home";
const hx=t=>String(t==null?"":t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const go=(v,after)=>{const b=document.querySelector(`#side nav button[data-v="${v}"]`);if(b)b.click();if(after)setTimeout(after,120)};

function render(){
 const R=window.R100,P=window.PONTOS||[];if(!R)return;
 const nome=(S.onb&&S.onb.name||"").trim(),cap=+S.cap||1;
 const pct=(document.getElementById("pct")||{}).textContent||"0%",pn=parseFloat(pct)||0;
 let mt=0,md=0;const chs=(typeof CH!=="undefined"?CH:[]).map((c,i)=>{const ms=c.m.split("|"),d=ms.filter((_,j)=>S.m[i+"-"+j]).length;mt+=ms.length;md+=d;return{n:c.n,t:ms.length,d}});
 const done=P.filter(R.isDone).length;
 const miss=+(((document.getElementById("missBtn")||{}).textContent||"").match(/\d+/)||[0])[0];
 const st=(typeof IS!=="undefined"&&IS[S.ic||0])||null,stN=typeof IS!=="undefined"?IS.length:0,stD=typeof IS!=="undefined"?IS.filter((_,j)=>S.i[j]).length:0;
 const nx=[...document.querySelectorAll("#ordem input[data-t]")].find(i=>!i.checked);
 const nxN=nx?((nx.closest("label").querySelector("b")||{}).textContent||""):"";
 const cats={};P.forEach(p=>{const o=cats[p.cat]=cats[p.cat]||{t:0,d:0};o.t++;if(R.isDone(p))o.d++});
 const col=Object.entries(cats).filter(([c])=>R.CATS[c]).sort((a,b)=>b[1].t-a[1].t).slice(0,8);
 const news=(typeof window.R100.news!=="undefined"&&window.R100.news)||null;
 const R0=2*Math.PI*44;
 const keep=document.querySelector(".o5res");if(keep)keep.remove();
 home.innerHTML=`
 <div class="card h6hero">
  <svg class="h6ring" viewBox="0 0 100 100" role="img" aria-label="${hx(pct)} do 100%"><circle cx="50" cy="50" r="44" class="bg"/><circle cx="50" cy="50" r="44" class="fg" stroke-dasharray="${R0}" stroke-dashoffset="${R0*(1-Math.min(100,pn)/100)}"/><text x="50" y="57">${hx(pct)}</text></svg>
  <div class="h6hi"><div class="h6k">${cap>=6?"Depois da história":"Capítulo "+cap} · GTA VI</div><h2>${nome?"Bem-vindo de volta, "+hx(nome):"Seu 100% em Leonida"}</h2>
  <div class="h6m"><span><b>${md}</b>/${mt} missões</span><span><b>${done}</b>/${P.length} itens</span><span><b>${stD}</b>/${stN} passos</span></div></div>
 </div>
 ${miss?`<button type="button" class="h6warn" data-h6="miss">⚠ <b>${miss} ${miss===1?"item some":"itens somem"}</b> no fim do capítulo ${cap}. Ver quais →</button>`:""}
 <div class="h6two">
  ${st?`<button type="button" class="card h6go" data-h6="passo"><span class="h6k">📋 Próximo passo da história · ${(S.ic||0)+1}/${stN}</span><b>${hx(st.t)}</b><span class="h6s">Cap. ${st.c} · abrir passo a passo →</span></button>`:""}
  ${nxN?`<button type="button" class="card h6go" data-h6="ordem"><span class="h6k">📜 Próximo item na ordem</span><b>${hx(nxN)}</b><span class="h6s">abrir Tudo em ordem →</span></button>`:""}
 </div>
 <div id="h6res"></div>
 <h3 class="h6t">Atalhos</h3>
 <div class="h6grid">
  ${[["hoje","📅","Rota de hoje","20 a 90 min"],["perto","📍","Perto de mim","o que tem aqui"],["srch","🔍","Buscar","código, item, lugar"],["descobrir","✨","Descobrir","um ponto por vez"],["mgenie","🗺️","Mapa","interativo"],["live","📺","Modo live","para a stream"]].map(([k,i,t,s])=>`<button type="button" data-h6="${k}"><span class="i">${i}</span><b>${t}</b><small>${s}</small></button>`).join("")}
 </div>
 <h3 class="h6t">Coleções</h3>
 <div class="card h6col">${col.map(([c,o])=>{const p=Math.round(o.d/o.t*100);return `<button type="button" class="h6c" data-h6="db" data-cat="${c}"><span>${R.CATS[c][0]} ${hx(R.CATS[c][1])}</span><span class="h6bar"><i style="width:${p}%"></i></span><span class="h6n">${o.d}/${o.t}</span></button>`}).join("")}
  <button type="button" class="h6more" data-h6="cats">Ver todas as categorias →</button></div>
 <h3 class="h6t">História</h3>
 <div class="card h6col">${chs.map((c,i)=>{const p=Math.round(c.d/c.t*100),lock=!S.spAll&&i+1>cap;return `<button type="button" class="h6c ${i+1===cap?"cur":""}" data-h6="rota"><span>${lock?"🔒 Capítulo "+(i+1):hx(c.n)}</span><span class="h6bar"><i style="width:${p}%"></i></span><span class="h6n">${c.d}/${c.t}</span></button>`}).join("")}</div>
 ${news?`<button type="button" class="card h6news" data-h6="novidades"><span class="h6k">🆕 Novidade · ${hx(news[0])}</span><b>${hx(news[1])}</b></button>`:""}`;
 const res=keep;const slot=home.querySelector("#h6res");if(res&&slot)slot.appendChild(res);
}
home.addEventListener("click",e=>{const b=e.target.closest("[data-h6]");if(!b)return;const a=b.dataset.h6;
 if(a==="miss"){(document.getElementById("missBtn")||{click(){}}).click();return}
 if(a==="passo")return go("inicio");
 if(a==="ordem")return go("ordem",()=>{const c=document.querySelector(".o4cur");if(c)c.scrollIntoView({block:"center",behavior:"smooth"})});
 if(a==="srch"){(document.getElementById("tbSrch")||{click(){}}).click();return}
 if(a==="live"){(document.getElementById("liveBtn")||{click(){}}).click();return}
 if(a==="db")return go("db",()=>{const t=document.querySelector(`[data-db="${b.dataset.cat}"]`);if(t)t.click()});
 if(a==="cats")return go("cats2");
 go(a)});
let tm;const upd=()=>{clearTimeout(tm);tm=setTimeout(()=>{if(home.classList.contains("on"))render()},150)};
document.addEventListener("change",upd);
document.addEventListener("click",e=>{if(e.target.closest('nav button[data-v="home"],.g9[data-g="inicio"],#ficha [data-fd],#nextFab'))setTimeout(render,60)});
const boot=()=>{try{const NEWS=window.R100&&window.R100.news;}catch(x){}
 render();const h=location.hash.slice(1);
 /* ao atualizar a página (F5 / puxar para recarregar), sempre volta ao Início; links diretos para uma aba continuam funcionando */
 let rec=false;try{rec=(performance.getEntriesByType("navigation")[0]||{}).type==="reload"}catch(x){}
 if(rec||!h||h==="inicio"||h==="home"){go("home");try{history.replaceState(null,"",location.pathname+location.search+"#home")}catch(x){}window.scrollTo(0,0)}};
if(document.readyState==="complete")setTimeout(boot,0);else addEventListener("load",()=>setTimeout(boot,0));

const st=document.createElement("style");st.textContent=`
#home{display:none}#home.on{display:flex;flex-direction:column;gap:14px}
#home .card{margin:0}
.h6hero{display:flex;gap:16px;align-items:center}
.h6ring{width:96px;height:96px;flex:none}
.h6ring circle{fill:none;stroke-width:9}.h6ring .bg{stroke:rgba(255,255,255,.08)}
.h6ring .fg{stroke:url(#none);stroke:#ff3cac;stroke-linecap:round;transform:rotate(-90deg);transform-origin:50% 50%;transition:stroke-dashoffset .8s ease}
.h6ring text{fill:#ffd257;font:400 24px "Bebas Neue",Inter,sans-serif;text-anchor:middle}
.h6hi{min-width:0}.h6hi h2{margin:2px 0 8px;font-size:clamp(22px,5.5vw,30px);line-height:1.1}
.h6k{font-size:12.5px;letter-spacing:.06em;text-transform:uppercase;color:#22e3cf;font-weight:600}
.h6m{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:14px;opacity:.9}.h6m b{color:#ffd257}
.h6warn{display:block;width:100%;min-height:48px;padding:12px 16px;border-radius:14px;border:1px solid #ff5a7a;background:rgba(255,60,90,.14);color:#ffc2cd;font:inherit;font-size:15px;text-align:left;cursor:pointer}
.h6two{display:grid;gap:12px!important;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px}
.h6go{display:flex;flex-direction:column;gap:4px;text-align:left;cursor:pointer;color:inherit;font:inherit;border:1px solid rgba(255,60,172,.45)!important;transition:transform .15s,border-color .2s}
.h6go:hover{border-color:#ff3cac!important}.h6go:active{transform:scale(.99)}
.h6go b{font-size:18px;line-height:1.25}.h6s{font-size:13px;opacity:.75}
.h6t{margin:6px 2px -4px;font-size:15px;letter-spacing:.08em;text-transform:uppercase;opacity:.8}
.h6grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
@media(min-width:760px){.h6grid{grid-template-columns:repeat(6,1fr)}}
.h6grid button{display:flex;flex-direction:column;align-items:flex-start;gap:2px;min-height:92px;padding:12px;border-radius:16px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.04);color:inherit;font:inherit;text-align:left;cursor:pointer;transition:background .2s,transform .15s}
.h6grid button:hover{background:rgba(255,255,255,.08)}.h6grid button:active{transform:scale(.97)}
.h6grid .i{font-size:24px}.h6grid b{font-size:14.5px}.h6grid small{font-size:12.5px;opacity:.7}
.h6col{display:flex;flex-direction:column;gap:2px}
.h6c{display:grid;grid-template-columns:minmax(0,1.2fr) 1fr auto;gap:12px;align-items:center;min-height:44px;padding:4px 6px;border:0;border-radius:10px;background:none;color:inherit;font:inherit;font-size:14.5px;text-align:left;cursor:pointer}
.h6c:hover{background:rgba(255,255,255,.05)}.h6c.cur{background:rgba(34,227,207,.08)}
.h6c span:first-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.h6bar{height:8px;border-radius:9px;background:rgba(255,255,255,.08);overflow:hidden}
.h6bar i{display:block;height:100%;background:linear-gradient(90deg,#22e3cf,#ff3cac)}
.h6n{font-size:13px;opacity:.8;min-width:56px;text-align:right}
.h6more{align-self:flex-start;margin-top:6px;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.04);color:inherit;font:inherit;font-size:14px;cursor:pointer}
.h6news{display:flex;flex-direction:column;gap:4px;text-align:left;color:inherit;font:inherit;cursor:pointer}
#home .o5res .o5next,#home .o5res .o5top>div:nth-child(2),#home .o5res [data-o5=live]{display:none}
#home .o5res .o5top{grid-template-columns:1fr 1fr}
#home .h6two{row-gap:12px}
@media (prefers-reduced-motion:reduce){.h6ring .fg{transition:none}}
`;document.head.appendChild(st);
})();
