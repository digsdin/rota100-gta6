/* Prioridade 1: pontos unificados, antispoiler, perdíveis, perto de mim, ficha */
{
const nz=t=>(t||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();
const hx=s=>String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");

/* ---- Bairros: [x, y, capítulo em que a região abre]. Mapa próprio 1000x1000, 1 unidade ≈ 40 m (aproximado) ---- */
const B={"Key Lento":[541,875,1],"Abismo Key":[395,954,1],"Maroon Key":[439,928,1],"Permit Keys":[351,894,1],"Riquezas Keys":[306,837,1],"Mile Zero":[406,822,1],"Corsair Key":[490,796,1],"Shoeless Keys":[528,773,1],"Southwind":[329,904,1],"Leonida Keys":[440,905,1],"Gambit Bay":[437,803,1],"Watson Bay":[404,733,1],"Bobcat Key":[318,687,1],"Bobcat Bight":[397,741,1],"Grassrivers":[468,773,1],"Grasslands":[376,651,1],"Big Pine":[401,635,1],"Gullet Marsh":[358,692,1],"Cottonmouth Lake":[355,641,1],"Pelican Valley":[323,696,1],"Pelican River":[335,678,1],"Wetman Bay":[306,732,1],"Nehrling River":[454,629,1],"Breakwater":[474,610,1],"Tola Bay":[316,774,1],"Tortoise Lake":[489,659,2],"Capri Sound":[491,715,2],"Capri":[302,545,2],"Belpoint":[241,584,2],"Hamlet":[529,735,1],"Bluegrass":[534,686,3],"Southside":[577,669,3],"Peacock Estates":[611,698,3],"Peacock Bay":[608,659,3],"Catalan Key":[660,660,3],"Catalan Island":[692,490,3],"Gloriana Key":[705,638,3],"Tequesta Retreat":[662,616,3],"Tequesta":[624,615,3],"Salton Memorial":[602,560,3],"Salton":[597,588,3],"Little Cuba":[610,551,3],"Downtown":[639,565,3],"Balsero":[552,526,3],"Rockridge":[606,512,3],"La Perle":[625,475,3],"Crosstown":[639,494,3],"Stockyard":[655,459,3],"Decor District":[661,437,3],"Bayside":[653,501,3],"VCIA":[520,600,3],"West Vice-Dale":[547,515,3],"Ocean Beach":[768,515,3],"Vice Beach":[767,504,3],"Washington Beach":[775,455,3],"Washington Island":[757,443,3],"Vespucci Island":[704,488,3],"Rialto Islands":[702,488,3],"Casanova Island":[720,484,3],"Oldby Island":[758,462,3],"Dalton Island":[766,632,3],"Leaf Links":[699,421,3],"Port Vice City":[707,584,3],"Waxman Island":[699,541,3],"Penmarch Isle":[687,602,3],"Flamingo Island":[737,387,3],"Panos Plaza":[651,505,3],"Belville":[602,401,3],"Waning Sands":[673,351,3],"Vinewood Beach":[694,314,3],"Lake Leonida":[656,262,3],"Little Hardin":[784,247,3],"Hardin Island":[769,268,3],"Richard Barebone":[766,215,3],"Port Gellhorn":[322,351,2],"Gellhorn Raceway":[281,461,2],"Gellhorn":[315,407,2],"Draper Island":[282,293,2],"Ambrosia":[513,336,2],"Buckskin Swamp":[409,480,2],"Manifest Canyon":[349,324,2],"Frogswater":[403,412,2],"Emerald Springs":[457,419,2],"Wild Hog Point":[261,370,2],"Crude Islands":[235,535,2],"Three Needles":[336,471,2],"Lost Vista":[317,448,2],"Borrachero Sound":[255,515,2],"Grayson":[374,184,2],"Moreau":[463,128,2],"Mount Kalaga":[465,222,2],"Kalaga":[527,192,2],"Dawson Dam":[574,135,2],"Lake Tallaloko":[638,93,2],"Tallaloko":[623,112,2],"Millport":[614,204,2],"Bonanza":[458,97,2],"MacAlister":[469,113,2],"Saint Attaway":[349,110,2],"Featherstone":[304,175,2],"Adler Creek":[447,141,2],"Frampton":[742,647,3],"Starfish Island":[715,531,3],"Crimson Palms":[672,518,3],"North Mariana":[438,622,1],"Mariana":[408,738,1],"Vice-Dale":[614,525,3],"Vice City":[615,539,3],"Leonard":[684,302,3],"Kelly":[370,442,2],"Lummox":[502,152,2]};
const AL={"casa do jason":"Key Lento","starlet":"Port Gellhorn","ape do jason":"Vice Beach","catalan blvd":"Vice Beach","ajax gym":"Oldby Island","pegassi":"Vice Beach","delights":"Port Gellhorn","kingpin":"Port Gellhorn","mile zero":"Mile Zero","griffin":"Hamlet","rodgers":"Kelly","vcia":"VCIA","sunlite":"Vice City","badger":"Key Lento","mall rats":"Vice City","jack of hearts":"Crosstown"};
const BK=Object.keys(B).sort((a,b)=>b.length-a.length);
const findB=t=>{const n=nz(t);const a=Object.keys(AL).find(k=>n.includes(k));if(a)return AL[a];return BK.find(k=>n.includes(nz(k)))||null};
const M_PER_U=18.4;

/* ---- Categorias ---- */
const CATS={cd:["🃏","Cartas"],fl:["🦩","Flamingos"],wt:["⌚","Relógios"],md:["🧘","Meditação"],bk:["📚","Book Swaps"],uw:["🌊","Mar"],ks:["🏺","Tesouros"],wk:["📸","WAiNK"],st:["💈","Estilos"],go:["🦹","Operações"],bn:["🏦","Bancos"],pd:["💵","Payday"],dr:["🚁","Drones"],sr:["🎯","Tiro"],
 tm:["📖","Revistas"],tc:["🔐","Códigos"],tw:["🔫","Armas"],te:["🥚","Easter eggs"],tk:["✉️","Bilhetes e cartas"],tx:["⭐","Atividades"]};
const capFromText=t=>{const m=t.match(/a partir do Cap\.?\s*(\d)|Cap\.?\s*(\d)\s*\+|só a partir do Cap\.?\s*(\d)/i);return m?+(m[1]||m[2]||m[3]):null};
const prazoFromText=t=>{const q=t.match(/Cap\.?\s*(\d)\s*·\s*PERD/i);if(q)return +q[1];const m=t.match(/(?:some|fecha|somem)[^.]*?(?:depois|fim) do Cap\.?\s*(\d)|depois do Cap\.?\s*(\d)/i);return m?+(m[1]||m[2]):null};

/* ---- Lista única de pontos, montada a partir do que já existe na página ---- */
const PTS=[];
document.querySelectorAll("#db input[data-c]").forEach(i=>{
 const l=i.closest("label");if(!l)return;const id=i.dataset.c,pre=id.replace(/[\d_].*$/,"");
 const nm=(l.querySelector("b")||{}).textContent||"",sm=(l.querySelector("small")||{}).textContent||"",full=nm+" "+sm;
 const bz=findB(sm)||findB(nm);const perd=/PERD[IÍ]VEL/i.test(full);
 PTS.push({id,src:"c",cat:pre,nome:nm.trim(),txt:sm.replace(/^📍\s*/,"").trim(),bairro:bz,
  x:bz?B[bz][0]:null,y:bz?B[bz][1]:null,cap:capFromText(full)||(bz?B[bz][2]:1),capEst:!capFromText(full),
  perdivel:perd,prazo:perd?(prazoFromText(full)||2):null,el:l,inp:i});
});
document.querySelectorAll("#ordem .card.chap").forEach(card=>{
 const h=(card.querySelector("h2")||{}).textContent||"";const m=h.match(/Cap[íi]tulo\s*(\d)/);const cap=m?+m[1]:6;card.dataset.cap=cap;
 card.querySelectorAll("label.tl").forEach(l=>{const i=l.querySelector("input[data-t]");if(!i)return;
  const nm=(l.querySelector("b")||{}).textContent||"",sm=(l.querySelector("small")||{}).textContent||"";const bz=findB(sm)||findB(nm)||findB(h);
  const perd=!!l.querySelector(".lt.a");
  PTS.push({id:"t"+i.dataset.t,src:"t",cat:"t"+(l.dataset.tt||"x"),nome:nm.trim(),txt:sm.trim(),bairro:bz,x:bz?B[bz][0]:null,y:bz?B[bz][1]:null,
   cap:Math.min(cap,6),capEst:false,perdivel:perd,prazo:perd?Math.min(cap,5):null,el:l,inp:i});});
});
window.PONTOS=PTS;

/* ---- Estado ---- */
const GEO2=(x,y)=>[Math.round(0.5824593237925306*x+-0.14120466741277976*y+290.5858331600567),Math.round(-0.06869819591439671*x+0.8743780171022535*y+48.01947739906145)];if(!S.geo2){if(S.me){const q=GEO2(S.me.x,S.me.y);S.me={x:q[0],y:q[1]}}if(S.pos)Object.keys(S.pos).forEach(k=>{S.pos[k]=GEO2(S.pos[k][0],S.pos[k][1])});S.geo2=1;save()}
S.cap=S.cap||1;if(S.spAll==null)S.spAll=0;
const isDone=p=>p.src==="c"?!!(S.c&&S.c[p.id]):p.src==="x"?!!(S.x&&S.x[p.id]):!!(S.t&&S.t[p.id.slice(1)]);
function setDone(p,v){if(p.src==="x"){S.x=S.x||{};S.x[p.id]=v;save();refresh();return}if(p.src==="c"){S.c=S.c||{};S.c[p.id]=v}else{S.t=S.t||{};S.t[p.id.slice(1)]=v}save();
 try{if(p.src==="c")drawC();else drawT()}catch(e){}p.inp.checked=v;refresh()}

/* ---- Barra de capítulo (antispoiler) ---- */
const css=document.createElement("style");css.textContent=`
.spl{display:none!important}
#capBar{position:sticky;top:0;z-index:30;display:flex;gap:6px 8px;align-items:center;flex-wrap:wrap;font-size:13px;background:#0b0710f2;backdrop-filter:blur(8px);border:1px solid var(--ln);border-radius:12px;padding:8px 10px;margin:0 0 12px}
@media(max-width:999px){#capBar{top:52px}}
#capBar label{font-size:13px;color:var(--mut)}#capBar select{background:#1f1530;color:var(--tx);border:1px solid var(--ln);border-radius:8px;padding:5px 6px;font:600 13px Inter}
#capBar .miss{margin-left:auto;background:#3a1010;border:1px solid #ff5050;color:#ffb3b3;border-radius:999px;padding:5px 10px;font:600 12px Inter;cursor:pointer}
#capBar .miss.ok{background:#0f2f3b;border-color:var(--tl);color:var(--tl)}
.spTag{display:inline-block;font-size:11px;color:var(--mut);margin-left:6px}
.fbtn{background:none;border:0;color:var(--tl);font-size:12px;cursor:pointer;padding:0 0 0 6px}
#ficha{position:fixed;inset:0;z-index:80;background:#000a;display:none;align-items:flex-end;justify-content:center}
#ficha.on{display:flex}#ficha .fc{background:linear-gradient(180deg,#1f1530,#160f1f);border:1px solid var(--ln);border-radius:16px 16px 0 0;width:min(560px,100%);max-height:85vh;overflow:auto;padding:16px}
@media(min-width:700px){#ficha{align-items:center}#ficha .fc{border-radius:16px}}
.lv{display:flex;gap:6px;margin:10px 0}.lv button{flex:1;background:#2a1d3d;border:1px solid var(--ln);color:var(--tx);border-radius:10px;padding:8px;font:600 13px Inter;cursor:pointer}.lv button.on{border-color:var(--pk);background:#3a1430}
.fbody{font-size:15px;min-height:60px}.fbody code{background:#0f2f3b;color:var(--tl);padding:2px 7px;border-radius:6px;font-weight:800}
.fmeta{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.fmeta span{font-size:12px;background:#2a1d3d;border-radius:999px;padding:3px 9px}
.fact{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
#perto .pmap{width:100%;max-width:560px;display:block;margin:auto;border-radius:12px;cursor:crosshair;touch-action:manipulation}
.prow{display:flex;gap:10px;align-items:center;padding:8px 2px;border-top:1px solid #ffffff0d;cursor:pointer}.prow b{font-size:14px}.prow small{display:block;color:var(--mut);font-size:12px}.prow .dist{margin-left:auto;font:700 13px Inter;color:var(--gd);white-space:nowrap}
.prow.d b{text-decoration:line-through;color:var(--mut)}
.rng{display:flex;align-items:center;gap:10px;margin:10px 0}.rng input{flex:1;accent-color:var(--pk)}
.mlist .prow{cursor:pointer}`;document.head.appendChild(css);

const main=document.querySelector("main");
const bar=document.createElement("div");bar.id="capBar";
bar.innerHTML=`<label for="capSel">📖 Estou no</label><select id="capSel">${[1,2,3,4,5].map(c=>`<option value="${c}">Capítulo ${c}</option>`).join("")}<option value="6">Depois da história</option></select>
<label style="display:flex;gap:6px;align-items:center" title="Mostra itens de capítulos que você ainda não jogou"><input type="checkbox" id="spAll"> Ver spoilers</label><button class="miss" id="missBtn"></button>`;
main.prepend(bar);
const sel=bar.querySelector("#capSel"),spA=bar.querySelector("#spAll");sel.value=S.cap;spA.checked=!!S.spAll;
sel.onchange=()=>{S.cap=+sel.value;save();refresh()};spA.onchange=()=>{S.spAll=spA.checked?1:0;save();refresh()};

/* tag de capítulo e botão de ficha em cada linha */
PTS.forEach(p=>{if(!p.el)return;const tgt=p.el.querySelector("b");if(!tgt)return;
 const t=document.createElement("span");t.className="spTag";t.textContent=(p.cap>=6?"pós":"Cap. "+p.cap)+(p.capEst?"*":"");t.title=p.capEst?"Capítulo estimado pela região":"Capítulo confirmado";tgt.after(t);
 const f=document.createElement("button");f.className="fbtn";f.type="button";f.textContent="ficha ›";f.dataset.fid=p.id;t.after(f);});

/* ---- Perdíveis ---- */
const pend=()=>PTS.filter(p=>p.perdivel&&!isDone(p)&&p.prazo>=S.cap&&p.cap<=S.cap);
function refresh(){
 const cur=S.cap,all=!!S.spAll;
 PTS.forEach(p=>p.el&&p.el.classList.toggle("spl",!all&&p.cap>cur));
 document.querySelectorAll("#ordem .card.chap").forEach(c=>c.classList.toggle("spl",!all&&+c.dataset.cap>cur));
 const pp=pend(),now=pp.filter(p=>p.prazo===cur);
 const mb=document.getElementById("missBtn");
 mb.classList.toggle("ok",!pp.length);
 mb.textContent=!pp.length?"✓ Nenhum perdível pendente":now.length?`⚠ ${now.length} somem no fim deste capítulo`:`⚠ ${pp.length} perdíveis pendentes`;
 if(document.getElementById("perto").classList.contains("on"))drawPerto();
}
document.getElementById("missBtn").onclick=()=>{const pp=pend().sort((a,b)=>a.prazo-b.prazo);
 openList(pp.length?`Perdíveis até o fim do Cap. ${Math.max(...pp.map(p=>p.prazo))}`:"Nenhum perdível pendente",pp,p=>`some no fim do Cap. ${p.prazo}`)};

/* ---- Ficha ---- */
const MG=()=>window.MGIDS||{};
const fi=document.createElement("div");fi.id="ficha";fi.innerHTML=`<div class="fc" role="dialog" aria-modal="true" aria-labelledby="fT"></div>`;document.body.appendChild(fi);
let lvl=S.fLvl||"destino";
function pista(p){const t=p.txt.replace(/\b\d{4,}\b/g,"••••");const c=t.split(/[;,.(]| · /)[0];return c.length<t.length?c+"…":t.split(" ").slice(0,Math.max(3,Math.ceil(t.split(" ").length/2))).join(" ")+"…"}
function ficha(p,forceLvl){const c=CATS[p.cat]||["📍",""],done=isDone(p),mg=MG()[p.nome];const lv=forceLvl||lvl;
 const body=lv==="destino"?`<p>📍 <b>${hx(p.bairro||"Região não identificada")}</b></p><p class="mut">Só o destino. Escolha "Pista" ou "Resposta" para ver mais.</p>`
  :lv==="pista"?`<p>📍 <b>${hx(p.bairro||"—")}</b></p><p>💡 ${hx(pista(p))}</p>`
  :`<p>📍 <b>${hx(p.bairro||"—")}</b></p><p>${hx(p.txt).replace(/\b(\d{4,}|[A-Z]{5,})\b/g,"<code>$1</code>")}</p>`;
 fi.firstElementChild.innerHTML=`<div style="display:flex;justify-content:space-between;gap:8px;align-items:start"><h2 id="fT" style="margin:0">${c[0]} ${hx(p.nome)}</h2><button class="ghost" data-fx>✕</button></div>
 <div class="fmeta"><span>${hx(c[1])}</span><span>${p.cap>=6?"Depois da história":"Libera no Cap. "+p.cap}${p.capEst?" (estimado)":""}</span>${p.perdivel?`<span style="background:#3a1010;color:#ffb3b3">⚠ Perdível: some no fim do Cap. ${p.prazo}</span>`:""}${p.x!=null?(s=>`<span class="selo ${s?s[0]:""}" title="${p.pf==="opengta6map"?"Fonte: Open GTA 6 Map, CC BY 4.0":p.pf==="gtadb"?"Fonte: GTADB, CC BY 4.0":p.pf==="voce"?"Ajustada por você":"Centro do bairro"}">${p.aj?"📍 Posição ajustada por você":s?s[1]:"Região aproximada"}${p.ex&&p.pc!=="exata"?" · perto de "+hx(p.ex):""}</span>`)(window.R100&&R100.selo&&R100.selo(p)):""}</div>
 <div class="lv"><button data-lv="destino">Só o destino</button><button data-lv="pista">Uma pista</button><button data-lv="resposta">Resposta</button></div>
 <div class="fbody">${body}</div>
 <div class="fotoSlot" data-pid="${p.id}"></div>
 <div class="fact"><button class="go" data-fd>${done?"↺ Desmarcar":"✓ Coletado"}</button>${mg?`<button class="ghost" data-fm>📍 Ver no Map Genie</button>`:""}${p.x!=null?`<button class="ghost" data-fp>🧭 Perto daqui</button>`:""}<button class="ghost" data-fs>🔗 Compartilhar</button><button class="ghost" data-fr>🚩 Reportar erro</button></div>`;
 fi.firstElementChild.querySelectorAll("[data-lv]").forEach(b=>b.classList.toggle("on",b.dataset.lv===lv));
 fi.dataset.pid=p.id;fi.classList.add("on");setTimeout(()=>fi.querySelector("[data-fx]").focus(),30);}
const byId=id=>PTS.find(p=>p.id===id);
const limpaHash=()=>{if(location.hash.startsWith("#item="))try{history.replaceState(null,"",location.pathname+location.search)}catch(x){}};
fi.addEventListener("click",e=>{const p=byId(fi.dataset.pid);if(e.target===fi||e.target.closest("[data-fx]")){fi.classList.remove("on");limpaHash();return}
 if(e.target.closest("[data-fs]")){const url=new URL("i/"+encodeURIComponent(p.id)+".html",location.href).href; /* página do item com meta tags próprias; abre o app na ficha */
  const txt=`📍 ${p.nome} — Rota 100%, guia de rota sem spoiler`;
  const btn=e.target.closest("[data-fs]");
  if(navigator.share){navigator.share({title:"Rota 100%",text:txt,url}).catch(()=>{})}
  else if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(url).then(()=>{btn.textContent="✓ Link copiado";setTimeout(()=>btn.textContent="🔗 Compartilhar",2200)},()=>prompt("Copie o link do item:",url))}
  else prompt("Copie o link do item:",url);
  return}
 const lb=e.target.closest("[data-lv]");if(lb){lvl=lb.dataset.lv;S.fLvl=lvl;save();ficha(p);return}
 if(e.target.closest("[data-fd]")){setDone(p,!isDone(p));ficha(p);return}
 if(e.target.closest("[data-fm]")){fi.classList.remove("on");document.querySelector('[data-v="mgenie"]').click();const f=document.getElementById("mgF");if(f)f.src="https://mapgenie.io/grand-theft-auto-6/maps/leonida?embed=light&locationIds="+MG()[p.nome];return}
 if(e.target.closest("[data-fp]")){fi.classList.remove("on");me={x:p.x,y:p.y};document.querySelector('[data-v="perto"]').click();return}
 if(e.target.closest("[data-fr]")){const t=encodeURIComponent("Erro no ponto: "+p.nome),b=encodeURIComponent(`Ponto: ${p.nome}\nID: ${p.id}\nBairro: ${p.bairro||"-"}\nTexto atual: ${p.txt}\n\nO que está errado:\n`);
  open(`https://github.com/digsdin/rota100-gta6/issues/new?title=${t}&body=${b}`,"_blank","noopener");}});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&fi.classList.contains("on")){fi.classList.remove("on");limpaHash()}});
document.addEventListener("click",e=>{const b=e.target.closest(".fbtn[data-fid]");if(!b)return;e.preventDefault();e.stopPropagation();const p=byId(b.dataset.fid);if(p)ficha(p)},true);

/* lista genérica num modal (perdíveis) */
function openList(title,list,sub){fi.dataset.pid="";fi.firstElementChild.innerHTML=`<div style="display:flex;justify-content:space-between;gap:8px"><h2 style="margin:0">${hx(title)}</h2><button class="ghost" data-fx>✕</button></div>
 <div class="mlist">${list.map(p=>`<div class="prow" data-open="${p.id}" role="button" tabindex="0" aria-label="Abrir ${hx(p.nome)}"><span>${(CATS[p.cat]||["📍"])[0]}</span><div><b>${hx(p.nome)}</b><small>${hx(p.bairro||"")} · ${hx(sub(p))}</small></div></div>`).join("")||'<p class="mut">Tudo certo por enquanto.</p>'}</div>`;fi.classList.add("on")}
fi.addEventListener("click",e=>{const r=e.target.closest("[data-open]");if(r){const p=byId(r.dataset.open);if(p)ficha(p)}});

/* ---- Perto de mim ---- */
const sec=document.createElement("section");sec.className="view";sec.id="perto";
sec.innerHTML=`<div class="card"><h2>Perto de mim</h2><div class="mut">Toque no mapa onde você está no jogo. O app lista tudo no raio escolhido, do mais perto para o mais longe. As posições são <b>aproximadas pelo bairro</b> (margem de algumas centenas de metros).</div>
<div class="rng"><span>Raio</span><input type="range" id="pR" min="200" max="2000" step="100" value="${S.pR||800}"><b id="pRv"></b></div>
<label style="font-size:13px;color:var(--mut)"><input type="checkbox" id="pHide" ${S.pHide?"checked":""}> Ocultar coletados</label></div>
<div class="card"><svg class="pmap" id="pM" viewBox="0 0 1000 1000" role="img" aria-label="Mapa esquemático de Leonida. Toque para marcar onde você está."></svg></div>
<div class="card"><h3 id="pTit">Toque no mapa para começar</h3><div id="pList"></div></div>`;
document.getElementById("mgenie").after(sec);
const nb=document.createElement("button");nb.dataset.v="perto";nb.textContent="🧭 Perto de mim";
const mgb=document.querySelector('#side nav button[data-v="mgenie"]')||document.querySelector('nav button[data-v="mgenie"]');if(mgb)mgb.after(nb);
let me=S.me||null;
const REG=`<rect width="1000" height="1000" fill="#0b1526"/><image href="mapa/leonida.webp" x="0" y="0" width="1000" height="1000" preserveAspectRatio="none"/>`;
const curP=()=>PTS.filter(p=>p.x!=null&&(S.spAll||p.cap<=S.cap));
function drawPerto(){const r=+document.getElementById("pR").value;document.getElementById("pRv").textContent=r>=1000?(r/1000).toFixed(1).replace(".",",")+" km":r+" m";
 const pts=curP(),bz={};pts.forEach(p=>{(bz[p.bairro]=bz[p.bairro]||[]).push(p)});
 let h=REG+`<style>.rl{font:700 22px Inter;fill:#ffffff55;text-anchor:middle}.bl{font:600 15px Inter;fill:#fff;text-anchor:middle;paint-order:stroke;stroke:#081a2a;stroke-width:4;pointer-events:none}</style>`;
 Object.entries(bz).forEach(([n,l])=>{if(!B[n])return;const[x,y]=B[n],left=l.filter(p=>!isDone(p)).length;h+=`<circle cx="${x}" cy="${y}" r="${5+Math.min(10,Math.sqrt(l.length)*1.5)}" fill="${left?"#22e3cf":"#5a4a75"}" opacity=".85"/>`});
 if(me){const ru=r/M_PER_U;h+=`<circle cx="${me.x}" cy="${me.y}" r="${ru}" fill="#ff3d9a22" stroke="#ff3d9a" stroke-width="3" stroke-dasharray="8 6"/><circle cx="${me.x}" cy="${me.y}" r="11" fill="#ff3d9a" stroke="#fff" stroke-width="3"/>`}
 document.getElementById("pM").innerHTML=h;
 const T=document.getElementById("pTit"),L=document.getElementById("pList");
 if(!me){T.textContent="Toque no mapa para começar";L.innerHTML="";return}
 const near=pts.map(p=>({p,d:Math.hypot(p.x-me.x,p.y-me.y)*M_PER_U})).filter(o=>o.d<=r&&!(S.pHide&&isDone(o.p))).sort((a,b)=>a.d-b.d||a.p.nome.localeCompare(b.p.nome));
 T.textContent=near.length?`${near.length} pontos num raio de ${document.getElementById("pRv").textContent}`:"Nada nesse raio. Aumente o raio ou toque em outro lugar.";
 L.innerHTML=near.slice(0,300).map(({p,d})=>`<div class="prow ${isDone(p)?"d":""}" data-open="${p.id}"><span>${(CATS[p.cat]||["📍"])[0]}</span><div><b>${hx(p.nome)}</b><small>${hx(p.bairro)}${p.perdivel?" · ⚠ perdível":""}</small></div><span class="dist">~${d<1000?Math.round(d/50)*50+" m":(d/1000).toFixed(1).replace(".",",")+" km"}</span></div>`).join("")+(near.length>300?`<p class="mut">Mostrando os 300 mais perto.</p>`:"");}
const svgPt=(svg,e)=>{const pt=svg.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;return pt.matrixTransform(svg.getScreenCTM().inverse())};
document.getElementById("pM").addEventListener("click",e=>{const q=svgPt(e.currentTarget,e);me={x:Math.round(q.x),y:Math.round(q.y)};S.me=me;save();drawPerto()});
document.getElementById("pR").oninput=e=>{S.pR=+e.target.value;save();drawPerto()};
document.getElementById("pHide").onchange=e=>{S.pHide=e.target.checked?1:0;save();drawPerto()};
sec.addEventListener("click",e=>{const r=e.target.closest("[data-open]");if(r){const p=byId(r.dataset.open);if(p)ficha(p)}});
document.addEventListener("click",e=>{const b=e.target.closest('[data-v="perto"]');if(b)setTimeout(drawPerto,0)});

/* mantém tudo em dia quando o usuário marca itens nas listas */
document.addEventListener("change",e=>{if(e.target.matches("input[data-c],input[data-t]"))setTimeout(refresh,0)});
window.R100={B,CATS,ficha,isDone,setDone,byId,findB,M_PER_U,REG,setMe:(x,y)=>{me={x,y};S.me=me;save()},drawPerto,refresh};
refresh();
/* deep link #item=<id>: abre a ficha; item de capítulo futuro abre só no destino, sem spoiler */
const abreItem=()=>{const m=location.hash.match(/^#item=(.+)$/);if(!m)return;const p=byId(decodeURIComponent(m[1]));if(!p)return;
 const futuro=p.cap>S.cap&&!S.spAll;ficha(p,futuro?"destino":null)};
addEventListener("hashchange",abreItem);setTimeout(abreItem,60);
}
