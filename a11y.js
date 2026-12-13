/* Nomes acessíveis para campos sem rótulo (contadores do Checklist e seletores) */
(()=>{const fix=()=>{
 document.querySelectorAll('#reqs input[data-k]').forEach(i=>{if(i.getAttribute("aria-label"))return;const r=i.closest(".req");const n=r&&r.querySelector(".nm");const t=n?n.childNodes[0].textContent.trim():i.dataset.k;i.setAttribute("aria-label",`${t}: quantidade${i.readOnly?" (automático)":""}`)});
 document.querySelectorAll('#reqs button[data-d]').forEach(b=>{if(b.getAttribute("aria-label"))return;const r=b.closest(".req");const n=r&&r.querySelector(".nm");b.setAttribute("aria-label",`${b.dataset.d>0?"Somar 1":"Tirar 1"}${n?" em "+n.childNodes[0].textContent.trim():""}`)});
 document.querySelectorAll("select:not([aria-label]):not([id])").forEach(s=>{const c=s.closest(".card");const h=c&&c.querySelector("h2,h3");s.setAttribute("aria-label",h?"Filtro: "+h.textContent.trim():"Escolher opção")});
 document.querySelectorAll("select[id]:not([aria-label])").forEach(s=>{if(!document.querySelector(`label[for="${s.id}"]`)&&!s.closest("label"))s.setAttribute("aria-label","Escolher opção")});
const pr=document.getElementById("pR");if(pr&&!pr.getAttribute("aria-label"))pr.setAttribute("aria-label","Raio de busca em metros");
};fix();let t;new MutationObserver(()=>{clearTimeout(t);t=setTimeout(fix,150)}).observe(document.querySelector("main"),{childList:true,subtree:true})})();
