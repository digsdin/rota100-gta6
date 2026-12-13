/* Prioridade 1: pontos unificados, antispoiler, perdíveis, perto de mim, ficha */
{
const nz=t=>(t||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();
const hx=s=>String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");

/* ---- Bairros: [x, y, capítulo em que a região abre]. Mapa próprio 1000x1000, 1 unidade ≈ 40 m (aproximado) ---- */
const B={"Key Lento":[500,930,1],"Abismo Key":[380,962,1],"Maroon Key":[440,962,1],"Permit Keys":[300,950,1],"Riquezas Keys":[250,922,1],"Mile Zero":[420,918,1],"Corsair Key":[560,900,1],"Shoeless Keys":[620,878,1],"Southwind":[580,945,1],"Leonida Keys":[350,940,1],"Gambit Bay":[470,900,1],"Watson Bay":[400,780,1],"Bobcat Key":[360,800,1],"Bobcat Bight":[382,822,1],"Grassrivers":[330,730,1],"Grasslands":[320,715,1],"Big Pine":[360,700,1],"Gullet Marsh":[300,760,1],"Cottonmouth Lake":[280,700,1],"Pelican Valley":[240,760,1],"Pelican River":[255,740,1],"Wetman Bay":[220,800,1],"Nehrling River":[450,700,1],"Breakwater":[480,680,1],"Tola Bay":[250,850,1],"Tortoise Lake":[520,740,2],"Capri Sound":[540,805,2],"Capri":[560,770,2],"Belpoint":[600,822,2],
"Hamlet":[450,600,1],"Bluegrass":[505,622,3],"Southside":[600,640,3],"Peacock Estates":[662,722,3],"Peacock Bay":[650,700,3],"Catalan Key":[720,700,3],"Catalan Island":[725,705,3],"Gloriana Key":[760,722,3],"Tequesta Retreat":[710,672,3],"Tequesta":[700,650,3],"Salton Memorial":[690,640,3],"Salton":[680,620,3],"Little Cuba":[720,600,3],"Downtown":[770,600,3],"Balsero":[700,560,3],"Rockridge":[740,540,3],"La Perle":[780,520,3],"Crosstown":[800,560,3],"Stockyard":[790,540,3],"Decor District":[820,580,3],"Bayside":[830,610,3],"VCIA":[640,580,3],"West Vice-Dale":[580,580,3],"Ocean Beach":[880,620,3],"Vice Beach":[880,600,3],"Washington Beach":[890,560,3],"Washington Island":[870,540,3],"Vespucci Island":[860,662,3],"Rialto Islands":[850,682,3],"Casanova Island":[840,650,3],"Oldby Island":[830,640,3],"Dalton Island":[900,702,3],"Leaf Links":[820,520,3],"Port Vice City":[800,652,3],"Waxman Island":[760,620,3],"Penmarch Isle":[850,700,3],"Flamingo Island":[842,692,3],"Panos Plaza":[760,582,3],
"Belville":[700,380,3],"Waning Sands":[850,400,3],"Vinewood Beach":[900,380,3],"Lake Leonida":[700,300,3],"Little Hardin":[920,300,3],"Hardin Island":[900,322,3],"Richard Barebone":[880,260,3],
"Port Gellhorn":[120,420,2],"Gellhorn Raceway":[100,480,2],"Gellhorn":[140,440,2],"Draper Island":[80,460,2],"Ambrosia":[250,380,2],"Buckskin Swamp":[330,520,2],"Manifest Canyon":[180,330,2],"Frogswater":[300,440,2],"Emerald Springs":[350,400,2],"Wild Hog Point":[60,520,2],"Crude Islands":[40,560,2],"Three Needles":[200,500,2],"Lost Vista":[160,470,2],"Borrachero Sound":[70,540,2],
"Grayson":[200,180,2],"Moreau":[320,150,2],"Mount Kalaga":[450,180,2],"Kalaga":[455,200,2],"Dawson Dam":[520,140,2],"Lake Tallaloko":[620,100,2],"Tallaloko":[600,120,2],"Millport":[680,90,2],"Bonanza":[380,60,2],"MacAlister":[330,100,2],"Saint Attaway":[120,80,2],"Featherstone":[60,150,2],"Adler Creek":[300,130,2],"Frampton":[960,760,3],"Starfish Island":[862,628,3],"Crimson Palms":[800,600,3],
"North Mariana":[420,690,1],"Mariana":[400,820,1],"Vice-Dale":[700,600,3],"Vice City":[770,600,3],"Leonard":[760,350,3],"Kelly":[250,470,2],"Lummox":[400,150,2]};
const AL={"casa do jason":"Key Lento","starlet":"Port Gellhorn","ape do jason":"Vice Beach","catalan blvd":"Vice Beach","ajax gym":"Oldby Island","pegassi":"Vice Beach","delights":"Port Gellhorn","kingpin":"Port Gellhorn","mile zero":"Mile Zero","griffin":"Hamlet","rodgers":"Kelly","vcia":"VCIA","sunlite":"Vice City","badger":"Key Lento","mall rats":"Vice City","jack of hearts":"Crosstown"};
const BK=Object.keys(B).sort((a,b)=>b.length-a.length);
const findB=t=>{const n=nz(t);const a=Object.keys(AL).find(k=>n.includes(k));if(a)return AL[a];return BK.find(k=>n.includes(nz(k)))||null};
const M_PER_U=40;

/* ---- Categorias ---- */
const CATS={cd:["🃏","Cartas"],fl:["🦩","Flamingos"],wt:["⌚","Relógios"],md:["🧘","Meditação"],bk:["📚","Book Swaps"],uw:["🌊","Mar"],ks:["🏺","Tesouros"],wk:["📸","WAiNK"],st:["💈","Estilos"],go:["🦹","Operações"],bn:["🏦","Bancos"],pd:["💵","Payday"],dr:["🚁","Drones"],sr:["🎯","Tiro"],
 tm:["📖","Revistas"],tc:["🔐","Códigos"],tw:["🔫","Armas"],te:["🥚","Easter eggs"],tk:["🃏","Cartas"],tx:["⭐","Atividades"]};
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
S.cap=S.cap||1;if(S.spAll==null)S.spAll=1;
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
PTS.forEach(p=>{const tgt=p.el.querySelector("b");if(!tgt)return;
 const t=document.createElement("span");t.className="spTag";t.textContent=(p.cap>=6?"pós":"Cap. "+p.cap)+(p.capEst?"*":"");t.title=p.capEst?"Capítulo estimado pela região":"Capítulo confirmado";tgt.after(t);
 const f=document.createElement("button");f.className="fbtn";f.type="button";f.textContent="ficha ›";f.dataset.fid=p.id;t.after(f);});

/* ---- Perdíveis ---- */
const pend=()=>PTS.filter(p=>p.perdivel&&!isDone(p)&&p.prazo>=S.cap&&p.cap<=S.cap);
function refresh(){
 const cur=S.cap,all=!!S.spAll;
 PTS.forEach(p=>p.el.classList.toggle("spl",!all&&p.cap>cur));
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
function ficha(p){const c=CATS[p.cat]||["📍",""],done=isDone(p),mg=MG()[p.nome];
 const body=lvl==="destino"?`<p>📍 <b>${hx(p.bairro||"Região não identificada")}</b></p><p class="mut">Só o destino. Escolha "Pista" ou "Resposta" para ver mais.</p>`
  :lvl==="pista"?`<p>📍 <b>${hx(p.bairro||"—")}</b></p><p>💡 ${hx(pista(p))}</p>`
  :`<p>📍 <b>${hx(p.bairro||"—")}</b></p><p>${hx(p.txt).replace(/\b(\d{4,}|[A-Z]{5,})\b/g,"<code>$1</code>")}</p>`;
 fi.firstElementChild.innerHTML=`<div style="display:flex;justify-content:space-between;gap:8px;align-items:start"><h2 id="fT" style="margin:0">${c[0]} ${hx(p.nome)}</h2><button class="ghost" data-fx>✕</button></div>
 <div class="fmeta"><span>${hx(c[1])}</span><span>${p.cap>=6?"Depois da história":"Libera no Cap. "+p.cap}${p.capEst?" (estimado)":""}</span>${p.perdivel?`<span style="background:#3a1010;color:#ffb3b3">⚠ Perdível: some no fim do Cap. ${p.prazo}</span>`:""}${p.x!=null?`<span>Posição aproximada por bairro</span>`:""}</div>
 <div class="lv"><button data-lv="destino">Só o destino</button><button data-lv="pista">Uma pista</button><button data-lv="resposta">Resposta</button></div>
 <div class="fbody">${body}</div>
 <div class="mut" style="font-size:12px;margin-top:8px">📷 Foto e 🎬 vídeo: ainda não há para este ponto.</div>
 <div class="fact"><button class="go" data-fd>${done?"↺ Desmarcar":"✓ Coletado"}</button>${mg?`<button class="ghost" data-fm>📍 Ver no Map Genie</button>`:""}${p.x!=null?`<button class="ghost" data-fp>🧭 Perto daqui</button>`:""}<button class="ghost" data-fr>🚩 Reportar erro</button></div>`;
 fi.firstElementChild.querySelectorAll("[data-lv]").forEach(b=>b.classList.toggle("on",b.dataset.lv===lvl));
 fi.dataset.pid=p.id;fi.classList.add("on");setTimeout(()=>fi.querySelector("[data-fx]").focus(),30);}
const byId=id=>PTS.find(p=>p.id===id);
fi.addEventListener("click",e=>{const p=byId(fi.dataset.pid);if(e.target===fi||e.target.closest("[data-fx]")){fi.classList.remove("on");return}
 const lb=e.target.closest("[data-lv]");if(lb){lvl=lb.dataset.lv;S.fLvl=lvl;save();ficha(p);return}
 if(e.target.closest("[data-fd]")){setDone(p,!isDone(p));ficha(p);return}
 if(e.target.closest("[data-fm]")){fi.classList.remove("on");document.querySelector('[data-v="mgenie"]').click();const f=document.getElementById("mgF");if(f)f.src="https://mapgenie.io/grand-theft-auto-6/maps/leonida?embed=light&locationIds="+MG()[p.nome];return}
 if(e.target.closest("[data-fp]")){fi.classList.remove("on");me={x:p.x,y:p.y};document.querySelector('[data-v="perto"]').click();return}
 if(e.target.closest("[data-fr]")){const t=encodeURIComponent("Erro no ponto: "+p.nome),b=encodeURIComponent(`Ponto: ${p.nome}\nID: ${p.id}\nBairro: ${p.bairro||"-"}\nTexto atual: ${p.txt}\n\nO que está errado:\n`);
  open(`https://github.com/digsdin/rota100-gta6/issues/new?title=${t}&body=${b}`,"_blank","noopener");}});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&fi.classList.contains("on"))fi.classList.remove("on")});
document.addEventListener("click",e=>{const b=e.target.closest(".fbtn[data-fid]");if(!b)return;e.preventDefault();e.stopPropagation();const p=byId(b.dataset.fid);if(p)ficha(p)},true);

/* lista genérica num modal (perdíveis) */
function openList(title,list,sub){fi.dataset.pid="";fi.firstElementChild.innerHTML=`<div style="display:flex;justify-content:space-between;gap:8px"><h2 style="margin:0">${hx(title)}</h2><button class="ghost" data-fx>✕</button></div>
 <div class="mlist">${list.map(p=>`<div class="prow" data-open="${p.id}"><span>${(CATS[p.cat]||["📍"])[0]}</span><div><b>${hx(p.nome)}</b><small>${hx(p.bairro||"")} · ${hx(sub(p))}</small></div></div>`).join("")||'<p class="mut">Tudo certo por enquanto.</p>'}</div>`;fi.classList.add("on")}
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
const REG=`<rect width="1000" height="1000" fill="#081a2a"/>
<path d="M30 40 L760 30 L740 250 L60 260 Z" fill="#4a6b3c" opacity=".55"/><text x="400" y="45" class="rl">LUMMOX</text>
<path d="M20 270 L440 260 L450 610 L20 600 Z" fill="#7a6142" opacity=".55"/><text x="230" y="285" class="rl">KELLY</text>
<path d="M600 210 L980 200 L980 460 L590 460 Z" fill="#3f6b75" opacity=".55"/><text x="790" y="225" class="rl">LEONARD</text>
<path d="M440 470 L980 470 L960 760 L560 770 L440 640 Z" fill="#8a3a6a" opacity=".55"/><text x="720" y="490" class="rl">VICE-DALE</text>
<path d="M200 650 L560 660 L640 860 L560 990 L220 990 L190 820 Z" fill="#2f7a5a" opacity=".55"/><text x="380" y="672" class="rl">MARIANA</text>`;
const curP=()=>PTS.filter(p=>p.x!=null&&(S.spAll||p.cap<=S.cap));
function drawPerto(){const r=+document.getElementById("pR").value;document.getElementById("pRv").textContent=r>=1000?(r/1000).toFixed(1).replace(".",",")+" km":r+" m";
 const pts=curP(),bz={};pts.forEach(p=>{(bz[p.bairro]=bz[p.bairro]||[]).push(p)});
 let h=REG+`<style>.rl{font:700 22px Inter;fill:#ffffff55;text-anchor:middle}.bl{font:600 15px Inter;fill:#fff;text-anchor:middle;paint-order:stroke;stroke:#081a2a;stroke-width:4;pointer-events:none}</style>`;
 Object.entries(bz).forEach(([n,l])=>{const[x,y]=B[n],left=l.filter(p=>!isDone(p)).length;h+=`<circle cx="${x}" cy="${y}" r="${5+Math.min(10,Math.sqrt(l.length)*1.5)}" fill="${left?"#22e3cf":"#5a4a75"}" opacity=".85"/>`});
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
}
