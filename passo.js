/* Passo a passo em tela cheia no celular: o Map Genie do passo ocupa a tela e o card do passo fica por cima, como uma folha que abre e fecha. */
(()=>{
const sec=document.getElementById("inicio");if(!sec)return;
const card=sec.querySelector("#iT")&&sec.querySelector("#iT").closest(".card");if(!card)return;
const mapcol=card.querySelector(".mapcol");
const tg=document.createElement("button");tg.type="button";tg.className="ppTg";tg.setAttribute("aria-expanded","true");tg.setAttribute("aria-label","Recolher o card do passo");
tg.innerHTML='<span class="ppBar" aria-hidden="true"></span>';card.prepend(tg);
tg.onclick=()=>{const min=card.classList.toggle("ppMin");tg.setAttribute("aria-expanded",String(!min));tg.setAttribute("aria-label",min?"Abrir o card do passo":"Recolher o card do passo")};
const medir=()=>{const tb=document.querySelector(".topbar"),bb=document.querySelector(".bbar"),sb=document.getElementById("subT");
 const t=tb&&getComputedStyle(tb).display!=="none"?tb.getBoundingClientRect().bottom:0,b=bb&&getComputedStyle(bb).display!=="none"?bb.getBoundingClientRect().height:0;
 const s=sb&&!sb.hidden?sb.getBoundingClientRect().height:0;
 document.documentElement.style.setProperty("--ppT",t+"px");document.documentElement.style.setProperty("--ppS",s+"px");document.documentElement.style.setProperty("--ppB",b+"px")};
const liga=()=>{const on=sec.classList.contains("on")&&innerWidth<1000;document.body.classList.toggle("ppOn",on);if(on)medir()};
new MutationObserver(liga).observe(sec,{attributes:true,attributeFilter:["class"]});addEventListener("resize",liga);addEventListener("load",liga);liga();
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&document.body.classList.contains("ppOn")&&!card.classList.contains("ppMin")&&!document.querySelector("#ficha.on,dialog[open]")){card.classList.add("ppMin");tg.setAttribute("aria-expanded","false")}});
const st=document.createElement("style");st.textContent=`
.ppTg{display:none}
@media (max-width:999px){
 body.ppOn #inicio,body.ppOn #inicio>.card{transform:none!important;animation:none!important;filter:none!important}
 body.ppOn #capBar,body.ppOn #inicio>.sbar,body.ppOn #inicio>.mut{display:none!important}
 body.ppOn #inicio .mapcol iframe{position:fixed;left:0;right:0;top:var(--ppT,56px);bottom:var(--ppB,64px);width:100%!important;height:calc(100dvh - var(--ppT,56px) - var(--ppB,64px))!important;max-height:none!important;aspect-ratio:auto!important;border:0;border-radius:0;z-index:1}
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
