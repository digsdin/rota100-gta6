/* Onda 3 — leitura e toque confortáveis, "Rota no mapa" no menu, ajuste de pinos */
(()=>{
const R=window.R100;
/* 1. Rota no mapa vira sub-aba do Mapa */
const nav=document.querySelector("#side nav");
if(nav&&!nav.querySelector('button[data-v="mapa"]')&&document.getElementById("mapa")){const b=document.createElement("button");b.dataset.v="mapa";b.textContent="🏙️ Rota no mapa";b.className="navOld";nav.appendChild(b);
 const g=document.querySelector('.g9[data-g="mapa"] small');if(g){const n=(parseInt(g.textContent,10)||0)+1;g.textContent=n+" telas";g.title=n+" telas neste grupo";g.setAttribute("aria-label",n+" telas")}}

/* 2. Ajustar posição de um ponto (fica salvo no aparelho e vira sugestão de correção) */
const P=window.PONTOS||[];S.pos=S.pos||{};
P.forEach(p=>{const o=S.pos[p.id];if(o){p.x0=p.x0??p.x;p.y0=p.y0??p.y;p.x=o[0];p.y=o[1];p.aj=1;p.pc="aproximada";p.pf="voce"}}); /* selo honesto: ajustado à mão não é exata */
let alvo=null;
const fi=document.getElementById("ficha");
const ban=document.createElement("div");ban.id="ajBan";ban.hidden=true;ban.setAttribute("role","status");
ban.innerHTML='<span></span><button type="button" id="ajX">Cancelar</button>';
document.body.appendChild(ban);
const fim=msg=>{alvo=null;document.body.classList.remove("ajustando");ban.querySelector("span").textContent=msg;ban.querySelector("#ajX").textContent="OK";setTimeout(()=>{if(!alvo)ban.hidden=true},3500)};
ban.querySelector("#ajX").onclick=()=>{alvo=null;ban.hidden=true;document.body.classList.remove("ajustando")};
if(fi)new MutationObserver(()=>{if(!fi.classList.contains("on")||fi.querySelector("[data-aj]"))return;const ref=fi.querySelector("[data-fp]");const p=R&&R.byId(fi.dataset.pid);if(!ref||!p)return;
 const b=document.createElement("button");b.type="button";b.dataset.aj="1";b.className=ref.className;b.textContent=p.aj?"📌 Ajustar de novo":"📌 Posição errada? Ajustar";ref.after(b);
 if(p.aj){const r=document.createElement("button");r.type="button";r.dataset.ajr="1";r.className=ref.className;r.textContent="↺ Voltar posição original";b.after(r)}
}).observe(fi,{attributes:true,childList:true,subtree:true});
document.addEventListener("click",e=>{
 const a=e.target.closest("#ficha [data-aj]"),rr=e.target.closest("#ficha [data-ajr]");
 if(rr){const p=R.byId(fi.dataset.pid);delete S.pos[p.id];p.x=p.x0;p.y=p.y0;delete p.aj;save();fi.classList.remove("on");try{R.drawPerto()}catch(x){}return}
 if(!a)return;alvo=R.byId(fi.dataset.pid);fi.classList.remove("on");
 const go=document.querySelector('#side nav button[data-v="perto"]');if(go)go.click();
 document.body.classList.add("ajustando");ban.hidden=false;ban.querySelector("#ajX").textContent="Cancelar";
 ban.querySelector("span").textContent=`Toque no mapa onde fica: ${alvo.nome}`;
 setTimeout(()=>{const m=document.getElementById("pM");if(m)m.scrollIntoView({block:"center",behavior:"smooth"})},80)});
document.addEventListener("click",e=>{const m=e.target.closest("#pM");if(!m||!alvo)return;e.stopImmediatePropagation();e.preventDefault();
 const pt=m.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const q=pt.matrixTransform(m.getScreenCTM().inverse());
 const p=alvo,x=Math.round(q.x),y=Math.round(q.y);p.x0=p.x0??p.x;p.y0=p.y0??p.y;p.x=x;p.y=y;p.aj=1;p.pc="aproximada";p.pf="voce";S.pos[p.id]=[x,y];save();
 try{R.drawPerto()}catch(x){}
 fim("✓ Posição salva neste aparelho. Obrigado!");
 try{fetch("https://mdtpkqlhkcneoojkjdac.supabase.co/rest/v1/rpc/send_feedback",{method:"POST",headers:{apikey:"sb_publishable_YP2mxwU6-z2ZpTAK7qGXUQ_3mc1rFSN","Content-Type":"application/json"},body:JSON.stringify({p_kind:"erro",p_texto:`Ajuste de posição: de (${p.x0},${p.y0}) para (${x},${y})`,p_ponto_id:p.id,p_ponto_nome:p.nome,p_contato:null})}).catch(()=>{})}catch(x){}
},true);

/* 3. Leitura e toque: nada abaixo de 12,5 px, controles com área de toque de 44 px */
const st=document.createElement("style");st.textContent=`
html body small,html body .bbar button,html body .acts button,html body .gun span,html body .spTag,.num,.lt i,.lt w,.lt a,.w,.ng,.tool,.miss,.ich,.where,.autoTag{font-size:max(12.5px,.8rem)!important}
#side small,.nav9 small{font-size:12.5px!important}
input[type=checkbox]{width:22px;height:22px;min-width:22px}
label:has(> input[type=checkbox]){min-height:44px;display:inline-flex;align-items:center;gap:10px}
.mgpin{position:relative;min-width:32px;min-height:32px}
.mgpin::after,.plink::after{content:"";position:absolute;inset:-8px}
.plink{position:relative;display:inline-flex;align-items:center;min-height:32px}
.fbtn,.view button:not(.mgpin):not([class*=g9]){min-height:40px}
#ajBan{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(84px + env(safe-area-inset-bottom));z-index:200;display:flex;gap:12px;align-items:center;max-width:min(560px,calc(100vw - 24px));padding:12px 14px 12px 18px;border-radius:16px;background:#2a1640;border:1px solid rgba(255,60,172,.6);box-shadow:0 12px 40px rgba(0,0,0,.5);font-size:15px;animation:ajIn .25s ease}
#ajBan button{min-height:44px;padding:0 16px;border-radius:12px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.08);color:inherit;font:inherit;cursor:pointer}
body.ajustando #pM{outline:3px dashed rgba(255,60,172,.8);outline-offset:4px;cursor:crosshair}
@keyframes ajIn{from{opacity:0;transform:translate(-50%,10px)}}
@media (prefers-reduced-motion:reduce){#ajBan{animation:none}}
`;document.head.appendChild(st);
})();
