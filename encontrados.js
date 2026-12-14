/* Parte B · 4 — "Esconder encontrados": filtro global que oculta itens já coletados nas listas e no mapa,
   com contador do que está oculto. Fica salvo no progresso (S.hideFound), então vai junto na sincronia e no backup. */
(()=>{
const ic=n=>window.icon?icon(n):"";
/* o que conta como "item encontrado" em cada lugar (missões da Rota e contadores do Checklist ficam de fora: não são itens) */
const ITENS='.view:not(#rota):not(#check) label.ms:has(> input[type=checkbox]:checked), .view .pr.d, .view .prow.d';
const st=document.createElement("style");st.textContent=`
body.hf .view:not(#rota):not(#check) label.ms:has(> input[type=checkbox]:checked),
body.hf .view .pr.d, body.hf .view .prow.d,
body.hf #pM circle.o5done, body.hf #hM circle.o5done{display:none!important}
#hfChip{display:none;align-items:center;gap:10px;flex-wrap:wrap;margin:0 0 10px;padding:8px 8px 8px 14px;border-radius:14px;background:rgba(34,227,207,.08);border:1px solid #22e3cf55;font-size:14px}
body.hf #hfChip.tem{display:flex}
#hfChip b{color:#22e3cf}
#hfChip button{margin-left:auto;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #ffffff26;background:rgba(255,255,255,.06);color:inherit;font:inherit;font-size:14px;cursor:pointer}
#hfBtn[aria-pressed="true"]{background:rgba(34,227,207,.16)!important;border-color:#22e3cf!important;color:#22e3cf!important}
`;document.head.appendChild(st);

/* botão na barra de capítulo */
const acts=document.querySelector("#capBar .acts")||document.getElementById("capBar");
const bt=document.createElement("button");bt.type="button";bt.id="hfBtn";bt.className="tool";
if(acts)acts.insertBefore(bt,acts.firstChild);
/* aviso com contador, logo acima da tela ativa */
const chip=document.createElement("div");chip.id="hfChip";chip.setAttribute("role","status");chip.setAttribute("aria-live","polite");
const main=document.querySelector("main"),sub=document.getElementById("subT");
if(main)(sub&&sub.parentElement===main?sub.after(chip):main.prepend(chip));

const on=()=>!!S.hideFound;
function contar(){
 const v=document.querySelector(".view.on");if(!v)return 0;
 let n=v.querySelectorAll(ITENS.replace(/\.view(:not\([^)]*\))*/g,"")).length;
 if(v.id==="rota"||v.id==="check")n=0;
 return n;
}
function marcarMapa(){/* bolinhas de bairro sem nada pendente: some no modo esconder */
 document.querySelectorAll("#pM circle,#hM circle").forEach(c=>{const f=(c.getAttribute("fill")||"").toLowerCase();c.classList.toggle("o5done",f==="#5a4a75")})}
function draw(){
 document.body.classList.toggle("hf",on());
 bt.setAttribute("aria-pressed",String(on()));
 bt.innerHTML=`${ic(on()?"eye-off":"eye")} ${on()?"Encontrados ocultos":"Esconder encontrados"}`;
 marcarMapa();
 const n=on()?contar():0;
 chip.classList.toggle("tem",n>0);
 chip.innerHTML=n?`<span>${ic("eye-off")} <b>${n}</b> ${n===1?"item encontrado oculto":"itens encontrados ocultos"} nesta tela</span><button type="button" id="hfShow">Mostrar</button>`:"";
 const s=chip.querySelector("#hfShow");if(s)s.onclick=alternar;
}
function alternar(){S.hideFound=on()?0:1;save();draw()}
bt.onclick=alternar;

/* atalho também em Configurações */
const cfg=document.getElementById("config");
if(cfg){const c=document.createElement("div");c.className="card cfg";c.innerHTML=`<h3>${ic("eye-off")} Esconder encontrados</h3><p class="mut">Oculta nas listas e no mapa tudo o que você já pegou. Vale para o app todo.</p><label class="ms"><input type="checkbox" id="hfCfg"> <span>Esconder itens já encontrados</span></label>`;
 const ref=cfg.querySelector(".cfg");ref?ref.before(c):cfg.appendChild(c);
 const cb=c.querySelector("#hfCfg");cb.checked=on();cb.onchange=()=>{S.hideFound=cb.checked?1:0;save();draw()};
 const sync=()=>{cb.checked=on()};bt.addEventListener("click",()=>setTimeout(sync,0))}

let t;const agenda=()=>{clearTimeout(t);t=setTimeout(draw,120)};
document.addEventListener("change",e=>{if(e.target.matches("input[type=checkbox]"))agenda()});
document.addEventListener("click",e=>{if(e.target.closest("nav button[data-v],.g9,#subT button,.fbar button,.tabs2 button,[data-db],#ficha [data-fd],#nextFab,[data-pk]"))agenda()});
["pM","hM","pList"].forEach(id=>{const el=document.getElementById(id);if(el)new MutationObserver(agenda).observe(el,{childList:true})});
draw();
})();
