/* Créditos do mapa de Leonida (CC BY 4.0) sob cada mapa que usa a base */
(()=>{const T='Mapa: <a href="https://map.gtadb.org" target="_blank" rel="noopener">YANIS v18 · GTADB.ORG</a> (<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>), cores alteradas. Posições por bairro, aproximadas.';
const add=()=>document.querySelectorAll("svg.pmap,#pM,#hM,#calor svg").forEach(s=>{const c=s.closest(".card")||s.parentElement;if(c&&!c.querySelector(".mapCred")){const p=document.createElement("p");p.className="mapCred";p.innerHTML=T;c.appendChild(p)}});
add();new MutationObserver(()=>{clearTimeout(add.t);add.t=setTimeout(add,200)}).observe(document.querySelector("main"),{childList:true,subtree:true});
const st=document.createElement("style");st.textContent=".mapCred{margin:8px 2px 0;font-size:12.5px;color:var(--mut2,#c4b8d8)}.mapCred a{color:#22e3cf}";document.head.appendChild(st)})();
