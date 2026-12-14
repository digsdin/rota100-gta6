/* Cards com ações em todas as telas: ver no nosso mapa, Map Genie filtrado (link externo), vídeo, marcar como visto e compartilhar.
   - Vídeos: só links verificados (pesquisa de 13/12/2026); sem link verificado, o botão vira "Buscar vídeo" (busca no YouTube).
   - Map Genie: abre o local exato quando o app conhece o ID dele (window.MGIDS); se não, abre o mapa de Leonida.
   - "Visto" fica em S.visto (progresso): vai junto na sincronia e no backup. */
(()=>{
const R=window.R100;if(!R)return;
const hx=t=>String(t==null?"":t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const nz=t=>String(t||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/\s+/g," ").trim();
const ic=n=>window.icon?icon(n):"";
const MGB="https://mapgenie.io/grand-theft-auto-6/maps/leonida";
const yt=id=>`https://www.youtube.com/watch?v=${id}`;
/* vídeos verificados por item (nome normalizado) */
const VID={
 "cachorro do jet ski":["KPmMFfUvslg","GTA 6 Easter Egg - Cool Dog on a Jet Ski"],
 "tommy vercetti (vice city 2002)":["PIfk0s6Qe8Y","Tommy Vercetti Shirt Unlock & Full Malibu Club Easter Egg Guide"],
 "chapeu do arthur morgan":["https://www.youtube.com/shorts/IhgiYHMK6og","GTA 6 - Arthur Morgan's Hat Location"],
 "bigfoot (skunk ape)":["_OHlCq-GPFQ","GTA 6 Bigfoot (Skunk Ape) Location"],
 "questline dos aliens / ovni":["ffKJWBXieXE","GTA 6: UFO Alien Quest (Full Walkthrough)"],
 "fantasmas do farol":["JUiWTeBb55k","Ghost Ship Lighthouse (Easter Egg) - GTA 6"],
 "caranguejo gigante":["DHAF--fwA9g","Giant Mutant Crab (Easter Egg) - GTA 6"],
 "papagaio falante":["PqQeXOvncP0","How To Find the Talking Parrot Easter Egg in GTA 6"],
 "the final flush":["MSEpNDgPmEU","How to do \"The Final Flush\" Secret Mission"],
 "scarface":["tQZViAjyH3I","I Found the Scarface Easter Egg in GTA 6"]
};
/* vídeo-guia de cada coleção (categoria do ponto) */
const VCAT={cd:["M9yHyKcS1sI","All Card Locations (15 sets para o 100%)"],fl:["CUZFytJyCG8","All 125 Flamingo Locations"],wt:["Yrw_7SsT2y8","All 34 Luxury Watch Locations"],md:["ToOuwXo_3WI","All Meditation Spot Locations"],ks:["ykvMGWxsXn0","All Kenton Treasure Locations (parte 1)"]};
const vurl=v=>v[0].startsWith("http")?v[0]:yt(v[0]);
const busca=n=>`https://www.youtube.com/results?search_query=${encodeURIComponent("GTA 6 "+n)}`;
const mgUrl=n=>{const id=(window.MGIDS||{})[String(n||"").trim()];return id?`${MGB}?locationIds=${id}`:MGB};
const temMg=n=>!!(window.MGIDS||{})[String(n||"").trim()];
S.visto=S.visto||{};

function barra({chave,nome,ponto,cat,share}){
 const v=VID[nz(nome)],vc=!v&&cat&&VCAT[cat];const visto=!!S.visto[chave];
 return `<div class="cAct" data-ck="${hx(chave)}">
 ${ponto&&ponto.x!=null?`<button type="button" class="cA" data-ca="mapa" data-id="${hx(ponto.id)}">${ic("map")}<span>Mapa</span></button>`:""}
 ${temMg(nome)?`<a class="cA" href="${hx(mgUrl(nome))}" target="_blank" rel="noopener" aria-label="Abrir este local no Map Genie (site externo)">${ic("map-pin")}<span>Map Genie ↗</span></a>`:""}
 ${v?`<a class="cA vid" href="${hx(vurl(v))}" target="_blank" rel="noopener" title="${hx(v[1])}">${ic("play")}<span>Vídeo</span></a>`
  :vc?`<a class="cA vid" href="${hx(vurl(vc))}" target="_blank" rel="noopener" title="${hx(vc[1])}">${ic("play")}<span>Guia da coleção</span></a>`
  :`<a class="cA" href="${hx(busca(nome))}" target="_blank" rel="noopener" aria-label="Buscar vídeo no YouTube">${ic("search")}<span>Buscar vídeo</span></a>`}
 <button type="button" class="cA vis" data-ca="visto" aria-pressed="${visto}">${ic(visto?"eye":"eye-off")}<span>${visto?"Visto":"Registrar visto"}</span></button>
 ${share?`<button type="button" class="cA" data-ca="share" data-id="${hx(share)}">${ic("share-2")}<span>Compartilhar</span></button>`:""}
 </div>`}

/* ===== Easter eggs: cada card ganha a barra ===== */
function eggs(){let ix=null;document.querySelectorAll("#eggs .egg").forEach(el=>{if(el.querySelector(".cAct"))return;if(!ix){ix=new Map();(window.PONTOS||[]).forEach(x=>{const k=nz(x.nome);if(!ix.has(k))ix.set(k,x)})}
 const nome=(el.querySelector(".eh b")||{}).textContent||"";if(!nome)return;
 const p=ix.get(nz(nome));
 el.insertAdjacentHTML("beforeend",barra({chave:"egg:"+nz(nome),nome,ponto:p,share:p&&p.id}));
 el.classList.toggle("visto",!!S.visto["egg:"+nz(nome)])})}

/* ===== Ficha (todos os itens): Map Genie vira link externo + vídeo + visto ===== */
const fi=document.getElementById("ficha");
function ficha(){if(!fi||!fi.classList.contains("on"))return;const p=R.byId(fi.dataset.pid);const f=fi.querySelector(".fact");if(!p||!f||fi.querySelector(".cAct"))return;
 const old=fi.querySelector("[data-fm]");if(old)old.remove();
 f.insertAdjacentHTML("beforebegin",barra({chave:p.id,nome:p.nome,ponto:p,cat:p.cat}))}
if(fi)new MutationObserver(()=>ficha()).observe(fi,{childList:true,subtree:true,attributes:true,attributeFilter:["class"]});

/* ===== Passo a passo: barra no card do passo ===== */
function passo(){const card=document.querySelector("#inicio #iT");if(!card)return;const box=card.closest(".card");const t=card.textContent.trim();
 let b=box.querySelector(".cAct");const k="passo:"+nz(t);if(b&&b.dataset.ck===k)return;if(b)b.remove();
 const where=box.querySelector(".itext");if(where)where.insertAdjacentHTML("beforeend",barra({chave:k,nome:t}))}
const iT=document.getElementById("iT");if(iT)new MutationObserver(passo).observe(iT,{childList:true,characterData:true,subtree:true});

/* ===== ações ===== */
document.addEventListener("click",e=>{const b=e.target.closest(".cAct [data-ca]");if(!b)return;const box=b.closest(".cAct");const k=box.dataset.ck;const a=b.dataset.ca;
 if(a==="visto"){if(S.visto[k])delete S.visto[k];else S.visto[k]=Date.now();save();const on=!!S.visto[k];
  b.setAttribute("aria-pressed",String(on));b.innerHTML=`${ic(on?"eye":"eye-off")}<span>${on?"Visto":"Registrar visto"}</span>`;
  const egg=box.closest(".egg");if(egg)egg.classList.toggle("visto",on);return}
 if(a==="mapa"){const p=R.byId(b.dataset.id);if(fi)fi.classList.remove("on");if(R.abrirNoMapa)R.abrirNoMapa(p);return}
 if(a==="share"){const p=R.byId(b.dataset.id);if(!p)return;R.ficha(p);setTimeout(()=>{const s=fi&&fi.querySelector("[data-fs]");if(s)s.click()},60)}});

const run=()=>{eggs();passo()};
document.addEventListener("click",e=>{if(e.target.closest("nav button[data-v],.g9,#subT button,#iPrev,#iNext,#iDots i,.bbar button"))setTimeout(run,80)});
run();

const st=document.createElement("style");st.textContent=`
.cAct{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
.cA{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:44px;min-width:44px;padding:0 12px;border-radius:12px;border:1px solid var(--ln);background:#161a33;color:var(--tx);font:inherit;font-size:13.5px;font-weight:600;text-decoration:none;cursor:pointer}
.cA:hover{background:#1e2346}
.cA svg.ic{width:18px!important;height:18px!important}
.cA.vid{border-color:#ff2e8866;color:#ffd0e4}
.cA.vis[aria-pressed="true"]{border-color:#22d3ee;color:#22d3ee;background:#22d3ee14}
.egg.visto .eh b::after{content:" · visto";font-weight:600;font-size:12.5px;color:#22d3ee}
@media (max-width:420px){.cA span{font-size:13px}.cA{padding:0 10px}}
`;document.head.appendChild(st);
})();
