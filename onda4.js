/* Onda 4 — pedidos do teste como jogador: capítulo automático, barra compacta, "Peguei, próximo", filtros com nome */
(()=>{
const bar=document.getElementById("capBar"),sel=document.getElementById("capSel"),spA=document.getElementById("spAll"),miss=document.getElementById("missBtn");
const toast=t=>{let el=document.getElementById("o4t");if(!el){el=document.createElement("div");el.id="o4t";el.setAttribute("role","status");document.body.appendChild(el)}el.textContent=t;el.classList.add("on");clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove("on"),3200)};

/* 1. Capítulo avança sozinho pelas missões marcadas na Rota (nunca volta sozinho) */
function capAuto(){if(typeof CH==="undefined"||!sel)return;let c=1;
 for(let i=0;i<CH.length;i++){const n=CH[i].m.split("|").length,d=CH[i].m.split("|").filter((_,j)=>S.m[i+"-"+j]).length;if(d===n)c=i+2;else break}
 c=Math.min(c,6);if(c>(+S.cap||1)){sel.value=String(c);sel.dispatchEvent(new Event("change",{bubbles:true}));toast(c>=6?"🏁 História concluída: tudo liberado":`📖 Você chegou ao Capítulo ${c}. Lista e avisos atualizados.`)}}
document.addEventListener("change",e=>{if(e.target.matches("input[data-m]"))setTimeout(capAuto,0)});

/* 2. Barra de capítulo compacta (uma linha; toque para abrir) e sem o segundo "Buscar" */
if(bar&&sel){
 [...bar.querySelectorAll("button")].filter(b=>/Buscar/.test(b.textContent)).forEach(b=>b.classList.add("o4hide"));
 const sum=document.createElement("button");sum.type="button";sum.className="capSum";sum.setAttribute("aria-expanded","false");const sw=document.createElement("div");sw.className="capSumW";sw.appendChild(sum);bar.prepend(sw);
 const draw=()=>{const n=(miss&&miss.textContent.match(/\d+/)||[0])[0];const c=+S.cap||1;
  sum.innerHTML=`<span>📖 ${c>=6?"Pós-história":"Cap. "+c}</span><span>${S.spAll?"👁 com spoilers":"🙈 sem spoilers"}</span>${+n?`<span class="w4">⚠ ${n} perdíve${n==1?"l":"is"}</span>`:""}<span class="ch4">${bar.classList.contains("cb4min")?"▾":"▴"}</span>`};
 if(!S.capOpen)bar.classList.add("cb4min");
 sum.onclick=()=>{const m=bar.classList.toggle("cb4min");S.capOpen=m?0:1;save();sum.setAttribute("aria-expanded",String(!m));draw()};
 new MutationObserver(draw).observe(miss||bar,{childList:true,characterData:true,subtree:true});
 sel.addEventListener("change",()=>setTimeout(draw,0));if(spA)spA.addEventListener("change",()=>setTimeout(draw,0));
 draw();
}

/* 3. Filtros do Tudo em ordem com nome */
const NM={m:"Revistas",c:"Códigos",w:"Armas",k:"Cartas",e:"Easter eggs",x:"Atividades"};
document.querySelectorAll('#ordem .fbar button[data-f]').forEach(b=>{const n=NM[b.dataset.f];if(n&&!/[a-z]/i.test(b.textContent)){b.innerHTML=`${b.textContent} <span>${n}</span>`;b.setAttribute("aria-label",n)}});

/* 4. "Peguei · próximo": um toque marca o item atual do Tudo em ordem e mostra o seguinte */
const ord=document.getElementById("ordem");
if(ord){
 const fab=document.createElement("button");fab.type="button";fab.id="nextFab";fab.hidden=true;document.body.appendChild(fab);
 const vis=el=>el.offsetParent!==null&&getComputedStyle(el).display!=="none";
 const atual=()=>[...ord.querySelectorAll("input[data-t]")].find(i=>!i.checked&&vis(i.closest("label")||i));
 let cur=null;
 const upd=()=>{const on=ord.classList.contains("on");cur=on?atual():null;fab.hidden=!cur;if(!cur)return;
  const t=(cur.closest("label").querySelector("b")||{}).textContent||"próximo item";
  fab.innerHTML=`<span class="k">✓ Peguei</span><span class="n">${t.replace(/[<>&]/g,"")}</span>`;
  ord.querySelectorAll(".o4cur").forEach(x=>x.classList.remove("o4cur"));cur.closest("label").classList.add("o4cur")};
 fab.onclick=()=>{if(!cur)return;cur.checked=true;cur.dispatchEvent(new Event("change",{bubbles:true}));
  setTimeout(()=>{upd();if(cur)cur.closest("label").scrollIntoView({block:"center",behavior:"smooth"});else toast("🎉 Nada pendente nesta lista")},60)};
 document.addEventListener("click",e=>{if(e.target.closest("nav button[data-v],.g9,#subT button,.fbar button,.foldBtn"))setTimeout(upd,80)});
 document.addEventListener("change",e=>{if(e.target.matches("input[data-t],#capSel,#spAll"))setTimeout(upd,60)});
 setTimeout(upd,200);
}

const st=document.createElement("style");st.textContent=`
.o4hide{display:none!important}
#capBar .capSum{display:none}
#capBar.cb4min{padding:6px!important}
#capBar.cb4min>*:not(.capSumW){display:none!important}
#capBar>.capSumW{grid-column:1/-1;width:100%}
#capBar.cb4min{display:block!important}
#capBar.cb4min .capSum,#capBar .capSum{display:flex;width:100%;align-items:center;gap:10px;flex-wrap:wrap;min-height:44px;padding:8px 12px;border:0;border-radius:12px;background:transparent;color:inherit;font:inherit;font-size:14px;text-align:left;cursor:pointer}
#capBar:not(.mini) .capSum{margin-bottom:6px;border-bottom:1px solid rgba(255,255,255,.08);border-radius:12px 12px 0 0}
.capSum .w4{color:#ff8fa3;font-weight:600}
.capSum .ch4{margin-left:auto;opacity:.7}
#ordem .fbar button[data-f] span{font-size:13px;margin-left:4px}
#nextFab{position:fixed;right:12px;left:12px;bottom:calc(78px + env(safe-area-inset-bottom));z-index:150;display:flex;align-items:center;gap:12px;max-width:520px;margin:0 auto;min-height:56px;padding:8px 18px;border-radius:18px;border:1px solid rgba(255,60,172,.7);background:linear-gradient(90deg,#ff3cac,#784bff);color:#fff;font:inherit;font-size:15px;box-shadow:0 10px 30px rgba(0,0,0,.45);cursor:pointer;text-align:left}
#nextFab .k{font-weight:800;white-space:nowrap}
#nextFab .n{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;opacity:.95}
#nextFab:active{transform:scale(.98)}
body:has(#ficha.on) #nextFab,body:has(#srch.on) #nextFab,body:has(#onb.on) #nextFab,body:has(#side.open) #nextFab,body:has(#live:not(.hidden)) #nextFab,body:has(#cfDlg[open]) #nextFab,body:has(#ajBan:not([hidden])) #nextFab{display:none!important}
body:has(#nextFab:not([hidden])) #ordem{padding-bottom:96px}
@media(min-width:1000px){#nextFab{left:auto;right:24px;bottom:24px;width:420px}}
#ordem{padding-bottom:90px}
body:has(#ficha.on) #nextFab,body:has(#cfDlg[open]) #nextFab,body:has(#side.open) #nextFab,body:has(#onb.on) #nextFab,body:has(#srch.on) #nextFab,body:has(#live:not(.hidden)) #nextFab{display:none!important}
.o4cur{outline:2px solid rgba(255,60,172,.8);outline-offset:3px;border-radius:10px}
#o4t{position:fixed;left:50%;top:70px;transform:translate(-50%,-20px);opacity:0;z-index:300;padding:12px 18px;border-radius:14px;background:#2a1640;border:1px solid rgba(255,60,172,.6);font-size:15px;transition:.25s;pointer-events:none;max-width:calc(100vw - 24px)}
#o4t.on{opacity:1;transform:translate(-50%,0)}
@media (prefers-reduced-motion:reduce){#o4t{transition:none}}
`;document.head.appendChild(st);
})();
