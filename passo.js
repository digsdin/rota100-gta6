/* Passo a passo em tela cheia no celular: o nosso mapa (sem iframe do Map Genie) ocupa a tela e o card do passo fica por cima, como uma folha que abre e fecha. */
(()=>{
const sec=document.getElementById("inicio");if(!sec)return;
const card=sec.querySelector("#iT")&&sec.querySelector("#iT").closest(".card");if(!card)return;
const mapcol=card.querySelector(".mapcol");
/* troca o iframe do Map Genie pelo mapa próprio, com o pino do passo (posição por região, aproximada) */
if(mapcol){const fr=mapcol.querySelector("iframe");if(fr)fr.remove();
 const NS="http://www.w3.org/2000/svg",sv=document.createElementNS(NS,"svg");sv.id="ppM";sv.setAttribute("viewBox","0 0 1000 1000");sv.setAttribute("role","img");sv.setAttribute("aria-label","Mapa do passo");sv.setAttribute("class","ppMap");
 if(window.R100&&R100.REG)sv.innerHTML=R100.REG;mapcol.prepend(sv);const liga2=()=>{if(!sv._mz&&window.mzAttach)try{mzAttach(sv)}catch(e){}};liga2();addEventListener("load",liga2);let ult=-1;
 const pino=()=>{liga2();if(!window.R100||!R100.REG)return;if(!sv.querySelector("image"))sv.insertAdjacentHTML("afterbegin",R100.REG);
  const x=typeof IS!=="undefined"&&IS[S.ic],c=x&&typeof cen==="function"?cen(x):null;let g=sv.querySelector("g.ppPin");if(g)g.remove();
  if(c){g=document.createElementNS(NS,"g");g.setAttribute("class","ppPin");g.innerHTML=`<circle cx="${c[0]}" cy="${c[1]}" r="60" fill="#ff2e8833" stroke="#ff2e88" stroke-width="4"/><circle cx="${c[0]}" cy="${c[1]}" r="12" fill="#ff2e88" stroke="#0d1021" stroke-width="4"/>`;sv.appendChild(g)}
  if(ult!==S.ic&&sv._mz){ult=S.ic;if(c){const r=sv.getBoundingClientRect(),ar=r.width?r.height/r.width:1,cheia=document.body.classList.contains("ppOn");sv.dataset.padB=cheia?Math.round(420*ar*.6):0;sv._mz.focus(c[0],c[1]+(cheia?420*ar*.33:0),420)}else sv._mz.reset()}};
 sv.addEventListener("pprefoco",()=>{ult=-1;pino()});const it=document.getElementById("iT");if(it)new MutationObserver(pino).observe(it,{childList:true,characterData:true,subtree:true});
 addEventListener("load",()=>setTimeout(pino,300));sec.addEventListener("transitionend",pino);new MutationObserver(()=>{if(sec.classList.contains("on"))setTimeout(()=>{ult=-1;if(sv._mz)sv._mz.refit();pino()},120)}).observe(sec,{attributes:true,attributeFilter:["class"]})}
const tg=document.createElement("button");tg.type="button";tg.className="ppTg";tg.setAttribute("aria-expanded","true");tg.setAttribute("aria-label","Recolher o card do passo");
tg.innerHTML='<span class="ppBar" aria-hidden="true"></span>';card.prepend(tg);
tg.onclick=()=>{const min=card.classList.toggle("ppMin");tg.setAttribute("aria-expanded",String(!min));tg.setAttribute("aria-label",min?"Abrir o card do passo":"Recolher o card do passo")};
const medir=()=>{const tb=document.querySelector(".topbar"),bb=document.querySelector(".bbar"),sb=document.getElementById("subT");
 const t=tb&&getComputedStyle(tb).display!=="none"?tb.getBoundingClientRect().bottom:0,b=bb&&getComputedStyle(bb).display!=="none"?bb.getBoundingClientRect().height:0;
 const s=sb&&!sb.hidden?sb.getBoundingClientRect().height:0;
 document.documentElement.style.setProperty("--ppT",t+"px");document.documentElement.style.setProperty("--ppS",s+"px");document.documentElement.style.setProperty("--ppB",b+"px")};
const liga=()=>{const on=sec.classList.contains("on")&&innerWidth<1000;document.body.classList.toggle("ppOn",on);if(on)medir();
 /* no celular o mapa sai de dentro do card (senão cobre o texto) e vira o fundo da tela */
 const sv=document.getElementById("ppM"),w=sv&&sv.closest(".mzWrap");if(w&&mapcol){if(on&&w.parentNode!==document.body){w.classList.add("ppFull");document.body.appendChild(w)}else if(!on&&w.parentNode===document.body){w.classList.remove("ppFull");mapcol.prepend(w)}
  if(sv._mz)setTimeout(()=>{medir();sv._mz.refit();sv.dispatchEvent(new Event("pprefoco"));sv._mz.tiles()},80)}};
new MutationObserver(liga).observe(sec,{attributes:true,attributeFilter:["class"]});addEventListener("resize",liga);addEventListener("load",liga);liga();
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&document.body.classList.contains("ppOn")&&!card.classList.contains("ppMin")&&!document.querySelector("#ficha.on,dialog[open]")){card.classList.add("ppMin");tg.setAttribute("aria-expanded","false")}});
const st=document.createElement("style");st.textContent=`
.mapcol svg.ppMap{display:block;width:100%;aspect-ratio:1;background:#0b2238;border-radius:12px;touch-action:none}
.ppTg{display:none}
@media (max-width:999px){
 body.ppOn #inicio,body.ppOn #inicio>.card{transform:none!important;animation:none!important;filter:none!important}
 body.ppOn #capBar,body.ppOn #inicio>.sbar,body.ppOn #inicio>.mut{display:none!important}
 .mzWrap.ppFull{display:none}body.ppOn .mzWrap.ppFull{display:block;position:fixed;left:0;right:0;top:var(--ppT,56px);height:calc(100dvh - var(--ppT,56px) - var(--ppB,64px));z-index:1}body.ppOn .mzWrap.ppFull .mzUi{top:calc(var(--ppS,56px) + 52px)}body.ppOn .mzWrap.ppFull svg.ppMap{width:100%;height:100%;aspect-ratio:auto;border-radius:0}
 body.ppOn #subT{position:fixed!important;left:0;right:0;top:var(--ppT,56px);z-index:5;margin:0;padding:8px 10px;background:#0d1021e6;backdrop-filter:blur(6px)}
 body.ppOn #inicio .mapcol .where{position:fixed;left:10px;top:calc(var(--ppT,56px) + var(--ppS,60px) + 6px);z-index:4;padding:6px 12px;border-radius:999px;background:#0d1021e6;border:1px solid var(--ln)}
 body.ppOn #inicio>.card:has(#iT){position:fixed;left:8px;right:8px;bottom:calc(var(--ppB,64px) + 8px);max-height:58vh;overflow:auto;z-index:6;margin:0;padding-top:0;box-shadow:0 -12px 40px #000a;background:linear-gradient(180deg,#1a1f3df7,#11152bf7);overscroll-behavior:contain}
 body.ppOn #inicio>.card:has(#iT) .ppTg{display:flex;position:sticky;top:0;z-index:2;width:100%;min-height:44px;align-items:center;justify-content:center;border:0;background:linear-gradient(#1a1f3d,#1a1f3d00);cursor:pointer}
 .ppBar{width:44px;height:5px;border-radius:9px;background:#ffffff55}
 body.ppOn #inicio>.card.ppMin:has(#iT){max-height:none}
 body.ppOn #inicio>.card.ppMin .isteps,body.ppOn #inicio>.card.ppMin .itext{display:none}
 body.ppOn #inicio .ibody{display:block}
 body.ppOn #inicio>.card:not(:has(#iT)){display:none}
}`;document.head.appendChild(st);
})();
