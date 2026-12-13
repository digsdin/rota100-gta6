/* UI 2.0: agrupa os botões da barra de capítulo numa linha (rolável no celular) */
{const bar=document.getElementById("capBar");if(bar){const acts=document.createElement("div");acts.className="acts";
 [...bar.children].filter(el=>el.tagName==="BUTTON").forEach(b=>acts.appendChild(b));
 const miss=acts.querySelector("#missBtn");if(miss)acts.prepend(miss);bar.appendChild(acts);
 new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.tagName==="BUTTON"&&n.parentNode===bar)acts.appendChild(n)}))).observe(bar,{childList:true});}}
