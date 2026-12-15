/* Onda 5 — bairro em lista, distância honesta, resumo no Início, conquistas por bairro, Modo live e overlay para OBS */
(()=>{
const R=window.R100,P=window.PONTOS||[];if(!R)return;
const B=R.B,hx=t=>String(t==null?"":t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const toast=t=>{let el=document.getElementById("o4t");if(!el){el=document.createElement("div");el.id="o4t";el.setAttribute("role","status");document.body.appendChild(el)}el.textContent=t;el.classList.add("on");clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove("on"),3600)};
const q=new URLSearchParams(location.search);

/* ===== Overlay para OBS: ?overlay=1&c=<código de sincronia> ===== */
if(q.has("overlay")){
 document.body.classList.add("ovl");
 const c=q.get("c");
 const pull=()=>{if(!c)return;fetch("https://mdtpkqlhkcneoojkjdac.supabase.co/rest/v1/rpc/get_progress",{method:"POST",headers:{apikey:"sb_publishable_YP2mxwU6-z2ZpTAK7qGXUQ_3mc1rFSN","Content-Type":"application/json"},body:JSON.stringify({p_id:c})}).then(r=>r.ok?r.json():null).then(r=>{const d=r&&r[0]&&r[0].data;if(!d)return;let ch=false;["gta6r2","gta6found","gta6custom"].forEach(k=>{const v=d[k]==null?null:d[k];if(localStorage.getItem(k)!==v){v==null?localStorage.removeItem(k):localStorage.setItem(k,v);ch=true}});if(ch)location.reload()}).catch(()=>{})};
 const box=document.createElement("div");box.id="ovlBox";document.body.appendChild(box);
 const draw=()=>{const nx=[...document.querySelectorAll("#ordem input[data-t]")].find(i=>!i.checked&&(+((i.closest(".chap")||{}).dataset||{}).cap||0)<=99);
  const nome=nx?((nx.closest("label").querySelector("b")||{}).textContent||""):"";
  const pct=(document.getElementById("pct")||{}).textContent||"0%";
  const PP=P.filter(p=>p.camada!==2),done=PP.filter(R.isDone).length;
  box.innerHTML=`<div class="op">${hx(pct)}</div><div class="ot"><b>ROTA 100% · GTA VI</b><span>${fmtN(done)} de ${fmtN(PP.length)} itens · Cap. ${+S.cap>=6?"final":S.cap||1}</span>${nome?`<span class="on">Próximo: ${hx(nome)}</span>`:""}</div>`};
 setTimeout(draw,400);pull();setInterval(pull,30000);
 const st=document.createElement("style");st.textContent=`
 html,body.ovl{background:transparent!important}
 body.ovl>*:not(#ovlBox):not(script):not(style){display:none!important}
 #ovlBox{position:fixed;left:16px;bottom:16px;display:flex;gap:14px;align-items:center;padding:12px 18px;border-radius:18px;background:rgba(12,7,20,.82);border:2px solid #ff3cac;color:#fff;font:600 18px Inter,sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.5)}
 #ovlBox .op{font:400 46px "Bebas Neue",Inter,sans-serif;color:#ffd257;line-height:1}
 #ovlBox .ot{display:flex;flex-direction:column;gap:2px}
 #ovlBox .ot b{font:400 22px "Bebas Neue",Inter,sans-serif;letter-spacing:1px;color:#ff6fc1}
 #ovlBox .ot span{font-size:15px;opacity:.9}
 #ovlBox .ot .on{color:#22e3cf;opacity:1}`;document.head.appendChild(st);
 return;
}

/* ===== 1. Perto de mim: escolher o bairro numa lista ===== */
const pM=document.getElementById("pM");
if(pM){
 const nomes=Object.keys(B).sort((a,b)=>a.localeCompare(b));
 const w=document.createElement("div");w.className="o5bz";
 w.innerHTML=`<label for="o5bzSel">Ou escolha o bairro</label><select id="o5bzSel"><option value="">Escolher bairro…</option></select>`;
 const fill=()=>{const sl=w.querySelector("select");if(sl.options.length>1)return;sl.insertAdjacentHTML("beforeend",nomes.map(n=>`<option>${hx(n)}</option>`).join(""))};
 w.querySelector("select").addEventListener("focus",fill);w.querySelector("select").addEventListener("pointerdown",fill);w.querySelector("select").addEventListener("keydown",fill);
 const card=pM.closest(".card")||pM.parentElement;card.parentElement.insertBefore(w,card);
 w.querySelector("select").onchange=e=>{const b=B[e.target.value];if(!b)return;R.setMe(b[0],b[1]);try{R.drawPerto()}catch(x){}};
}

/* ===== 2. Distância honesta: posição por bairro, não exata ===== */
const meuB=()=>{const m=S.me;if(!m)return null;let best=null,bd=1e9;for(const[n,c]of Object.entries(B)){const d=Math.hypot(c[0]-m.x,c[1]-m.y);if(d<bd){bd=d;best=n}}return best};
const pl=document.getElementById("pList");
if(pl){let busy=false;new MutationObserver(()=>{if(busy)return;busy=true;const mb=meuB();
 pl.querySelectorAll(".prow[data-open]").forEach(r=>{const p=R.byId(r.dataset.open),d=r.querySelector(".dist");if(!p||!d||d.dataset.o5)return;d.dataset.o5=1;
  if(p.aj||p.ex)return; /* posição ajustada ou pelo prédio: mantém metros */
  if(p.bairro===mb){d.textContent="neste bairro";d.classList.add("o5same")}
  else{const km=d.textContent.replace("~","");d.textContent=`bairro a ~${km}`}});
 busy=false}).observe(pl,{childList:true});}

/* ===== 3. Resumo no Início + 4. conquistas por bairro ===== */
const hoje=new Date().toLocaleDateString("sv");
const total=()=>P.filter(p=>p.camada!==2&&R.isDone(p)).length; /* opcionais fora */
if(!S.dia||S.dia.d!==hoje){S.dia={d:hoje,base:total()};save()}
const porB=()=>{const m={};P.forEach(p=>{if(!p.bairro||p.camada===2)return;const o=m[p.bairro]=m[p.bairro]||{t:0,d:0};o.t++;if(R.isDone(p))o.d++});return Object.entries(m).filter(([,o])=>o.t>=5)};
S.bz100=S.bz100||[];
const ini=document.getElementById("inicio");
const res=document.createElement("div");res.className="card o5res";if(ini)ini.prepend(res);
let aberto=false;
function drawRes(){
 const t=total(),h=Math.max(0,t-S.dia.base),miss=((document.getElementById("missBtn")||{}).textContent||"").match(/\d+/);
 const nx=[...document.querySelectorAll("#ordem input[data-t]")].find(i=>!i.checked);
 const nome=nx?((nx.closest("label").querySelector("b")||{}).textContent||""):"";
 const bz=porB().map(([n,o])=>({n,...o,p:o.d/o.t})).sort((a,b)=>b.p-a.p||b.t-a.t);
 const feitos=bz.filter(b=>b.d===b.t).length;
 res.innerHTML=`<div class="o5top"><div><div class="o5k">Hoje</div><div class="o5v">${h}<small> ${h===1?"item":"itens"}</small></div></div>
 <div><div class="o5k">Perdíveis no capítulo</div><div class="o5v ${miss&&+miss[0]?"w":""}">${miss?miss[0]:0}</div></div>
 <div><div class="o5k">Bairros 100%</div><div class="o5v">${feitos}<small>/${bz.length}</small></div></div></div>
 ${nome?`<button type="button" class="o5next" data-o5="ordem">▶ Continuar: <b>${hx(nome)}</b></button>`:""}
 <div class="o5acts"><button type="button" data-o5="live">📺 Modo live <kbd>L</kbd></button><button type="button" data-o5="bz" aria-expanded="${aberto}">🏆 Conquistas por bairro ${aberto?"▴":"▾"}</button></div>
 ${aberto?`<div class="o5bzl">${bz.map(b=>`<div class="o5b ${b.d===b.t?"ok":""}"><span>${b.d===b.t?"🏆":"📍"} ${hx(b.n)}</span><span class="o5bar"><i style="width:${Math.round(b.p*100)}%"></i></span><span class="o5n">${fmtN(b.d)}/${fmtN(b.t)}</span></div>`).join("")}</div>`:""}`;
}
res.addEventListener("click",e=>{const b=e.target.closest("[data-o5]");if(!b)return;const a=b.dataset.o5;
 if(a==="bz"){aberto=!aberto;drawRes()}
 if(a==="live")(document.getElementById("liveBtn")||{click(){}}).click();
 if(a==="ordem"){const o=document.querySelector('#side nav button[data-v="ordem"]');if(o)o.click();setTimeout(()=>{const n=document.getElementById("nextFab");if(n&&!n.hidden){const c=document.querySelector(".o4cur");if(c)c.scrollIntoView({block:"center",behavior:"smooth"})}},150)}});
function checaBairros(){porB().forEach(([n,o])=>{if(o.d===o.t&&!S.bz100.includes(n)){S.bz100.push(n);save();toast(`🏆 ${n} 100%! Bairro completo.`)}})}
let tm;const upd=()=>{clearTimeout(tm);tm=setTimeout(()=>{drawRes();checaBairros()},120)};
document.addEventListener("change",e=>{if(e.target.matches("input[type=checkbox],#capSel"))upd()});
document.addEventListener("click",e=>{if(e.target.closest("#ficha [data-fd],#nextFab,nav button[data-v],.g9"))upd()});
/* marca como já conquistados os bairros completos antes desta versão, sem festa */
porB().forEach(([n,o])=>{if(o.d===o.t&&!S.bz100.includes(n))S.bz100.push(n)});save();
drawRes();

/* ===== 5. Modo live: tecla L e link de overlay ===== */
document.addEventListener("keydown",e=>{if((e.key==="l"||e.key==="L")&&!e.ctrlKey&&!e.metaKey&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){const b=document.getElementById("liveBtn");if(b)b.click()}});
const lv=document.getElementById("live")||document.querySelector(".live");
const addOvl=()=>{const L=[...document.querySelectorAll("#live,.live,[id*=live]")].find(el=>el.id!=="liveBtn"&&!el.classList.contains("hidden")&&el.offsetParent!==null);
 if(!L||L.querySelector(".o5obs"))return;const code=localStorage.getItem("gta6sync");
 const d=document.createElement("div");d.className="o5obs";
 d.innerHTML=code?`<button type="button">🎥 Copiar link do overlay para o OBS</button><small>Cole como "Fonte de navegador" no OBS (600×140). Ele atualiza sozinho a cada 30 s pela sincronia. O link contém seu código: não mostre na tela.</small>`:`<small>🎥 Para ter um overlay no OBS, ligue a sincronia (☁️) primeiro.</small>`;
 L.appendChild(d);const bt=d.querySelector("button");if(bt)bt.onclick=()=>{const u=location.origin+location.pathname+"?overlay=1&c="+encodeURIComponent(code);(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>toast("Link do overlay copiado. Não mostre na live."),()=>prompt("Copie o link do overlay:",u))}};
document.addEventListener("click",e=>{if(e.target.closest("#liveBtn,[data-o5=live]"))setTimeout(addOvl,120)});
document.addEventListener("keydown",e=>{if(e.key==="l"||e.key==="L")setTimeout(addOvl,150)});

const st=document.createElement("style");st.textContent=`
.o5bz{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin:0 0 12px}
.o5bz label{font-size:14px;opacity:.85}
.o5bz select{flex:1;min-width:200px}
.dist.o5same{color:#22e3cf;font-weight:600}
.o5res{display:flex;flex-direction:column;gap:12px}
.o5top{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.o5top>div{padding:10px;border-radius:14px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08)}
.o5k{font-size:12.5px;opacity:.75}
.o5v{font:400 30px "Bebas Neue",Inter,sans-serif;line-height:1.1;color:#ffd257}
.o5v.w{color:#ff8fa3}.o5v small{font:600 13px Inter,sans-serif;opacity:.7;color:#fff}
.o5next{display:block;width:100%;min-height:48px;padding:10px 14px;border-radius:14px;border:1px solid rgba(255,60,172,.6);background:linear-gradient(90deg,rgba(255,60,172,.25),rgba(120,75,255,.2));color:inherit;font:inherit;font-size:15px;text-align:left;cursor:pointer;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.o5acts{display:flex;gap:8px;flex-wrap:wrap}
.o5acts button{flex:1;min-width:150px;min-height:44px;border-radius:12px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.05);color:inherit;font:inherit;font-size:14px;cursor:pointer}
.o5acts kbd{font:600 12.5px Inter;padding:1px 6px;border-radius:5px;border:1px solid rgba(255,255,255,.3);margin-left:4px;opacity:.7}
@media(max-width:999px){.o5acts kbd{display:none}}
.o5bzl{display:flex;flex-direction:column;gap:6px;max-height:360px;overflow:auto}
.o5b{display:grid;grid-template-columns:minmax(0,1.3fr) 1fr auto;gap:10px;align-items:center;font-size:14px}
.o5b span:first-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.o5bar{height:8px;border-radius:9px;background:rgba(255,255,255,.08);overflow:hidden}
.o5bar i{display:block;height:100%;background:linear-gradient(90deg,#22e3cf,#ff3cac)}
.o5b.ok{color:#ffd257}.o5n{font-size:13px;opacity:.8}
.o5obs{position:fixed;left:16px;bottom:calc(16px + env(safe-area-inset-bottom));z-index:9999;width:min(420px,calc(100vw - 32px));display:flex;flex-direction:column;gap:6px;padding:12px;border-radius:14px;background:rgba(12,7,20,.92);border:1px solid rgba(255,255,255,.12)}
.o5obs button{min-height:44px;border-radius:12px;border:1px solid #22e3cf;background:rgba(34,227,207,.12);color:inherit;font:inherit;cursor:pointer}
.o5obs small{font-size:13px;opacity:.8}
`;document.head.appendChild(st);
})();
