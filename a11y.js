/* Nomes acessíveis para campos sem rótulo (contadores do Checklist e seletores) */
(()=>{const fix=()=>{
 document.querySelectorAll('#reqs input[data-k]').forEach(i=>{if(i.getAttribute("aria-label"))return;const r=i.closest(".req");const n=r&&r.querySelector(".nm");const t=n?n.childNodes[0].textContent.trim():i.dataset.k;i.setAttribute("aria-label",`${t}: quantidade${i.readOnly?" (automático)":""}`)});
 document.querySelectorAll('#reqs button[data-d]').forEach(b=>{if(b.getAttribute("aria-label"))return;const r=b.closest(".req");const n=r&&r.querySelector(".nm");b.setAttribute("aria-label",`${b.dataset.d>0?"Somar 1":"Tirar 1"}${n?" em "+n.childNodes[0].textContent.trim():""}`)});
 document.querySelectorAll("select:not([aria-label]):not([id])").forEach(s=>{const c=s.closest(".card");const h=c&&c.querySelector("h2,h3");s.setAttribute("aria-label",h?"Filtro: "+h.textContent.trim():"Escolher opção")});
 document.querySelectorAll("select[id]:not([aria-label])").forEach(s=>{if(!document.querySelector(`label[for="${s.id}"]`)&&!s.closest("label"))s.setAttribute("aria-label","Escolher opção")});
const pr=document.getElementById("pR");if(pr&&!pr.getAttribute("aria-label"))pr.setAttribute("aria-label","Raio de busca em metros");
};fix();let t;new MutationObserver(()=>{clearTimeout(t);t=setTimeout(fix,150)}).observe(document.querySelector("main"),{childList:true,subtree:true})})();
/* Botões de fechar sem nome (janelas abertas depois, como a da sincronia) e prévia flutuante do mapa com botão fechar + Esc */
(()=>{const nome=()=>document.querySelectorAll('[data-fx],[data-kx],#sX,#mgX').forEach(b=>{if(!b.getAttribute("aria-label"))b.setAttribute("aria-label","Fechar")});
nome();let t;new MutationObserver(()=>{clearTimeout(t);t=setTimeout(nome,120)}).observe(document.body,{childList:true,subtree:true});
const pop=document.getElementById("mgPop");if(!pop)return;
const x=document.createElement("button");x.type="button";x.id="mgX";x.setAttribute("aria-label","Fechar prévia do mapa");x.textContent="✕";pop.appendChild(x);
const fechar=()=>{pop.style.display="none"};x.addEventListener("click",e=>{e.stopPropagation();fechar()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&pop.style.display!=="none"&&pop.style.display!=="")fechar()});
const st=document.createElement("style");st.textContent="#mgPop{position:fixed}#mgX{position:absolute;top:6px;right:6px;z-index:2;width:44px;height:44px;border-radius:12px;border:1px solid #ffffff33;background:#0b0710e6;color:#fff;font-size:18px;cursor:pointer}";document.head.appendChild(st)})();
/* Etapa 3: ao fechar ficha, busca ou painéis (Esc ou ✕), o foco volta para quem abriu */
(()=>{let ult=null;document.addEventListener("focusin",e=>{if(!e.target.closest("#ficha,#srch,#onb,dialog"))ult=e.target},true);
 document.addEventListener("pointerdown",e=>{const t=e.target.closest("button,a,[tabindex],input,summary,[data-open],[data-v]");if(t&&!t.closest("#ficha,#srch,#onb,dialog"))ult=t},true);
 ["ficha","srch","onb"].forEach(id=>{const el=document.getElementById(id);if(!el)return;let on=el.classList.contains("on"),de=null;
  new MutationObserver(()=>{const agora=el.classList.contains("on");if(agora&&!on)de=ult;
   if(!agora&&on){const a=document.activeElement;if(de&&de.isConnected&&(!a||a===document.body||el.contains(a)))setTimeout(()=>{try{de.focus({preventScroll:true})}catch(x){}},0)}on=agora}).observe(el,{attributes:true,attributeFilter:["class"]})});
})();
/* modo live: Esc fecha e trocar de tela/endereço também fecha */
(()=>{const L=document.getElementById("live");if(!L)return;const fecha=()=>{if(!L.classList.contains("hidden")){L.classList.add("hidden");const b=document.getElementById("liveBtn");if(b&&b.offsetParent)b.focus({preventScroll:true})}};
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!L.classList.contains("hidden")){e.stopPropagation();fecha()}},true);
 addEventListener("hashchange",fecha);document.addEventListener("click",e=>{if(e.target.closest("nav button[data-v],.bbar button,.g9,#subT button")&&!e.target.closest("#live"))fecha()},true)})();
/* linhas que abrem item (role=button) respondem a Enter/Espaço */
document.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches&&e.target.matches('.prow[role="button"]')){e.preventDefault();e.target.click()}});
