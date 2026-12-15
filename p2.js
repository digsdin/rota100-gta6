/* Prioridade 2: busca inteligente, Rota de hoje, Descobrir, Guias ligados ao mapa */
{
const R=window.R100,PTS=window.PONTOS;if(!R||!PTS)throw new Error("p1.js precisa carregar antes");
const nz=t=>(t||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();
const hx=s=>String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const ic=p=>(R.CATS[p.cat]||["📍"])[0];
const vis=p=>S.spAll||p.cap<=S.cap;
const goView=v=>{const b=document.querySelector(`#side nav button[data-v="${v}"]`)||document.querySelector(`nav button[data-v="${v}"]`);if(b)b.click()};
const css=document.createElement("style");css.textContent=`
#srch{position:fixed;inset:0;z-index:85;background:#000c;display:none;padding:12px}#srch.on{display:block}
#srch .sw{max-width:640px;margin:0 auto;background:linear-gradient(180deg,#1f1530,#160f1f);border:1px solid var(--ln);border-radius:14px;padding:12px;max-height:92vh;display:flex;flex-direction:column}
#srch .rs{overflow:auto;margin-top:8px}
.chips2{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0}.chips2 button{background:#2a1d3d;border:1px solid var(--ln);color:var(--tx);border-radius:999px;padding:7px 12px;font:600 13px Inter;cursor:pointer}.chips2 button.on{border-color:var(--pk);background:#3a1430}
.stop{display:flex;gap:10px;align-items:center;padding:8px 2px;border-top:1px solid #ffffff0d}.stop .n{flex:none;width:26px;height:26px;border-radius:50%;background:var(--pk);color:#160612;font:800 13px Inter;display:grid;place-items:center}.stop.d .n{background:var(--tl)}.stop.d b{text-decoration:line-through;color:var(--mut)}.stop b{font-size:14px}.stop small{display:block;color:var(--mut);font-size:12px}.stop .t{margin-left:auto;font-size:12px;color:var(--gd);white-space:nowrap}
.dcard{text-align:center;padding:22px 16px}.dcard .big{font-size:56px}.dcard h2{margin:8px 0 4px}.dact{display:flex;gap:10px;justify-content:center;margin-top:14px;flex-wrap:wrap}
.art h3{margin:14px 0 4px;color:var(--gd)}.art p{margin:6px 0}.plink{background:none;border:0;border-bottom:1px dashed var(--tl);color:var(--tl);font:inherit;cursor:pointer;padding:0}
#capBar .tool{background:#2a1d3d;border:1px solid var(--ln);color:var(--tx);border-radius:999px;padding:5px 10px;font:600 12px Inter;cursor:pointer}`;document.head.appendChild(css);

/* ---------- 7. Busca inteligente ---------- */
const SYN={cachorro:["cao","dog","cachorrinho","doguinho"],oculos:["oculos de sol","shades"],"jet ski":["jetski","moto aquatica","moto d agua"],cofre:["safe","caixa forte","senha","codigo"],codigo:["senha","code","combinacao"],arma:["weapon","gun","fuzil","rifle","pistola","escopeta","sniper","metralhadora"],relogio:["watch","rolex"],carta:["card","figurinha","cartinha"],flamingo:["passaro rosa"],revista:["magazine","livro","hq","quadrinho","gibi"],tesouro:["treasure","bau","naufragio"],mar:["agua","mergulho","subaquatico","fundo do mar"],alien:["et","ovni","ufo","extraterrestre","disco voador"],fantasma:["ghost","assombracao"],dinheiro:["grana","money","cash","bufunfa"],banco:["bank","assalto"],meditacao:["meditar","yoga"],chapeu:["hat","cowboy"],caranguejo:["crab","siri"],tubarao:["shark"],drone:["corrida de drone"],farol:["lighthouse"]};
const REV={};Object.entries(SYN).forEach(([k,a])=>{a.forEach(w=>REV[nz(w)]=k);REV[k]=k});
const lev=(a,b)=>{if(Math.abs(a.length-b.length)>2)return 9;const d=Array.from({length:a.length+1},(_,i)=>[i]);for(let j=1;j<=b.length;j++)d[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[a.length][b.length]};
const STOP=new Set("o a os as um uma de do da dos das no na nos nas em com que e para pra por onde fica ta esta tem quero achar acho cade como".split(" "));
const EGGS=[...document.querySelectorAll("#eggs .egg")].map((e,i)=>({id:"egg"+i,nome:(e.querySelector(".eh b")||{}).textContent||"",txt:e.textContent,egg:true,el:e}));
let IDX=null;const mkIDX=()=>{IDX=PTS.map(p=>({p,t:nz(p.nome+" "+p.txt+" "+(p.bairro||"")+" "+((R.CATS[p.cat]||[])[1]||""))})).concat(EGGS.map(e=>({p:e,t:nz(e.txt)})));
IDX.forEach(o=>{o.w=[...new Set(o.t.split(/[^a-z0-9]+/).filter(w=>w.length>1))]})};
function search(q){if(!IDX||IDX.length<PTS.length+EGGS.length)mkIDX();
 const qn=nz(q);let toks=qn.split(/[^a-z0-9]+/).filter(w=>w&&!STOP.has(w));
 Object.keys(SYN).forEach(k=>{if(k.includes(" ")&&qn.includes(k))toks.push(k)});SYN["jet ski"].forEach(v=>{if(qn.includes(v))toks.push("jet ski")});
 if(!toks.length)return[];
 const groups=toks.map(t=>{const base=REV[t]||t;return[...new Set([t,base,...(SYN[base]||[]).map(nz)])]});
 return IDX.map(o=>{let sc=0,hit=0;groups.forEach(g=>{let best=0;g.forEach(v=>{if(v.includes(" ")){if(o.t.includes(v))best=Math.max(best,3)}else{if(o.w.includes(v))best=Math.max(best,3);else if(v.length>=4&&o.w.some(w=>w.startsWith(v)))best=Math.max(best,2);else if(v.length>=4&&o.w.some(w=>Math.abs(w.length-v.length)<=2&&lev(w,v)<=(v.length>6?2:1)))best=Math.max(best,1.5)}});if(best){hit++;sc+=best}});
  if(nz(o.p.nome).includes(qn))sc+=4;return{o,sc,hit}}).filter(r=>r.hit>=Math.max(1,Math.ceil(groups.length*0.6))).sort((a,b)=>b.hit-a.hit||b.sc-a.sc).slice(0,60).map(r=>r.o.p);
}
const sw=document.createElement("div");sw.id="srch";sw.innerHTML=`<div class="sw" role="dialog" aria-modal="true" aria-label="Buscar"><div style="display:flex;gap:8px"><input id="sQ" class="dbq" style="margin:0" placeholder='Missão, item ou lugar: "Prologue", "flamingo", "Key Lento"' autocomplete="off"><button class="ghost" id="sX">✕</button></div><div class="mut" style="font-size:12px;margin-top:6px">Entende sinônimos e erros de digitação. Respeita o capítulo escolhido.</div><div class="rs" id="sR"></div></div>`;document.body.appendChild(sw);
const sQ=sw.querySelector("#sQ"),sR=sw.querySelector("#sR");
const openS=()=>{sw.classList.add("on");sQ.focus();sQ.select()};R.abrirBusca=openS;const _x=0,closeS=()=>sw.classList.remove("on");
sw.querySelector("#sX").onclick=closeS;sw.addEventListener("click",e=>{if(e.target===sw)closeS()});window.addEventListener("hashchange",closeS);
let tmr;sQ.oninput=()=>{clearTimeout(tmr);tmr=setTimeout(()=>{const q=sQ.value.trim();if(q.length<2){sR.innerHTML="";return}
 const all=search(q),sn=new Set(),res=all.filter(p=>{if(!(p.egg||vis(p)))return false;const k=nz(p.nome);if(sn.has(k))return false;sn.add(k);return true}),hid=all.filter(p=>!p.egg&&!vis(p)).length;
 const EX=R.buscaExtra?R.buscaExtra(q):{html:"",n:0,ocultas:0};
 sR.innerHTML=EX.html+(res.length||EX.n?res.map(p=>p.egg?`<div class="prow" data-egg="${p.id}"><span>🥚</span><div><b>${hx(p.nome)}</b><small>Easter egg</small></div></div>`:`<div class="prow ${R.isDone(p)?"d":""}" data-open="${p.id}"><span>${ic(p)}</span><div><b>${hx(p.nome)}</b><small>${hx(p.bairro||"")} · ${hx(p.txt.slice(0,70))}</small></div></div>`).join(""):(hid||EX.ocultas?'<p class="mut">Só tem resultado em capítulos mais à frente.</p>':'<p class="mut">Não achei nada com isso. Confere a grafia ou tenta uma palavra só: o nome do item, do bairro ou da missão.</p>'))+(hid+EX.ocultas?`<p class="mut" style="font-size:12px">${hid+EX.ocultas} resultado(s) de capítulos mais à frente. Ligue "Ver spoilers" para ver.</p>`:"")},120)};
sR.addEventListener("click",e=>{const o=e.target.closest("[data-open]"),g=e.target.closest("[data-egg]");if(o){closeS();R.ficha(R.byId(o.dataset.open))}if(g){closeS();const it=EGGS.find(x=>x.id===g.dataset.egg);goView("eggs");setTimeout(()=>{it.el.scrollIntoView({block:"center"});it.el.style.outline="2px solid var(--pk)";setTimeout(()=>it.el.style.outline="",2000)},120)}});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&sw.classList.contains("on"))closeS();if((e.key==="/"||(e.key==="k"&&(e.ctrlKey||e.metaKey)))&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){e.preventDefault();openS()}});
const bar=document.getElementById("capBar");const sb=document.createElement("button");sb.className="tool";sb.type="button";sb.textContent="🔍 Buscar";sb.onclick=openS;bar.insertBefore(sb,document.getElementById("syBtn")||document.getElementById("missBtn"));

/* ---------- 6. Rota de hoje ---------- */
const MIN={cd:2,fl:1,wt:4,md:3,bk:1,uw:4,ks:6,wk:1,st:2,go:12,bn:12,pd:6,dr:8,sr:20,tm:2,tc:4,tw:5,te:6,tk:2,tx:10};
const SPEED=900;/* metros por minuto de carro, aproximado */
const RF=new Set(S.rCats||[]);
const sec=document.createElement("section");sec.className="view";sec.id="hoje";
sec.innerHTML=`<div class="card"><h2>Rota de hoje</h2><div class="mut">Diga quanto tempo você tem. O app monta uma rota com os itens que faltam, perto um do outro, respeitando o seu capítulo. Tempos e distâncias são estimativas.</div>
<div class="chips2" id="hT">${[[30,"30 min"],[60,"1 h"],[120,"2 h"]].map(([t,l])=>`<button data-t="${t}">${l}</button>`).join("")}</div>
<div class="chips2" id="hC"></div>
<div class="mut" id="hFrom" style="font-size:13px"></div>
<div class="fact"><button class="go" id="hGo">Montar rota</button><button class="ghost" id="hSaved">❤️ Rota com os salvos</button></div></div>
<div class="card"><svg class="pmap" id="hM" viewBox="0 0 1000 1000" role="img" aria-label="Rota no mapa. Toque para mudar o ponto de partida."></svg></div>
<div class="card"><h3 id="hTit">Escolha o tempo e toque em Montar rota</h3><div id="hL"></div></div>`;
document.getElementById("perto").after(sec);
const nbH=document.createElement("button");nbH.dataset.v="hoje";nbH.textContent="⏱️ Rota de hoje";const pb=document.querySelector('#side nav button[data-v="perto"]');if(pb)pb.after(nbH);
let T=S.hT||60,route=S.route||[];
const CG={"🃏 Cartas":["cd","tk"],"🦩 Flamingos":["fl"],"⌚ Relógios":["wt"],"📸 WAiNK":["wk"],"🦹 Crimes":["go","bn","pd"],"🔫 Armas":["tw"],"📖 Revistas":["tm","bk"],"🌊 Mar":["uw","ks"]};
document.getElementById("hC").innerHTML=Object.keys(CG).map(k=>`<button data-cg="${k}" class="${!RF.size||CG[k].some(c=>RF.has(c))?"on":""}">${k}</button>`).join("");
const hT=document.getElementById("hT");const markT=()=>hT.querySelectorAll("button").forEach(b=>b.classList.toggle("on",+b.dataset.t===T));markT();
hT.onclick=e=>{const b=e.target.closest("[data-t]");if(b){T=+b.dataset.t;S.hT=T;save();markT()}};
document.getElementById("hC").onclick=e=>{const b=e.target.closest("[data-cg]");if(!b)return;b.classList.toggle("on");RF.clear();document.querySelectorAll("#hC .on").forEach(x=>CG[x.dataset.cg].forEach(c=>RF.add(c)));S.rCats=[...RF];save()};
const start=()=>S.me||{x:500,y:930};
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)*R.M_PER_U;
function build(pool,limit){let cur=start(),used=0,out=[];const left=pool.slice();
 while(left.length){let bi=-1,bd=1e12;left.forEach((p,i)=>{const d=dist(cur,p)+(p.perdivel?-3000:0);if(d<bd){bd=d;bi=i}});
  const p=left[bi],tr=dist(cur,p)/SPEED,cost=tr+(MIN[p.cat]||3);if(limit&&used+cost>limit){left.splice(bi,1);if(out.length>40)break;continue}
  used+=cost;out.push({id:p.id,tr:Math.round(tr),c:MIN[p.cat]||3});cur=p;left.splice(bi,1);if(out.length>=60)break}
 return{out,used}}
function make(ids){const pool=(ids?ids.map(R.byId).filter(Boolean):PTS.filter(p=>p.x!=null&&vis(p)&&!R.isDone(p)&&(!RF.size||RF.has(p.cat))));
 const r=build(pool,ids?0:T);route=r.out;S.route=route;S.routeMin=Math.round(r.used);save();drawH()}
document.getElementById("hGo").onclick=()=>make();
document.getElementById("hSaved").onclick=()=>{const sv=(S.saved||[]).filter(id=>{const p=R.byId(id);return p&&p.x!=null&&!R.isDone(p)});if(!sv.length){document.getElementById("hTit").textContent="Você ainda não salvou nada. Use a aba ✨ Descobrir.";return}make(sv)};
function drawH(){const s=start();document.getElementById("hFrom").textContent=S.me?"Partida: o ponto que você marcou (toque no mapa para mudar).":"Partida: Key Lento (toque no mapa para mudar).";
 const P=route.map(r=>({...r,p:R.byId(r.id)})).filter(r=>r.p);let h=R.REG+`<style>.rl{font:700 22px Inter;fill:#ffffff55;text-anchor:middle}.nn{font:800 15px Inter;fill:#160612;text-anchor:middle;pointer-events:none}</style>`;
 if(P.length){const pts=[s,...P.map(r=>r.p)];h+=`<polyline points="${pts.map(q=>q.x+","+q.y).join(" ")}" fill="none" stroke="#ffd35a" stroke-width="4" stroke-dasharray="10 8"/>`;
  const seen={};P.forEach((r,i)=>{const k=r.p.x+","+r.p.y;if(seen[k])return;seen[k]=1;h+=`<circle cx="${r.p.x}" cy="${r.p.y}" r="16" fill="${R.isDone(r.p)?"#22e3cf":"#ff3d9a"}" stroke="#fff" stroke-width="2"/><text x="${r.p.x}" y="${r.p.y+5}" class="nn">${i+1}</text>`})}
 h+=`<circle cx="${s.x}" cy="${s.y}" r="10" fill="#fff" stroke="#ff3d9a" stroke-width="4"/>`;document.getElementById("hM").innerHTML=h;
 const done=P.filter(r=>R.isDone(r.p)).length;document.getElementById("hTit").textContent=P.length?`${P.length} paradas · ~${S.routeMin||0} min · ${done} feitas`:"Escolha o tempo e toque em Montar rota";
 document.getElementById("hL").innerHTML=P.map((r,i)=>`<div class="stop ${R.isDone(r.p)?"d":""}"><span class="n">${i+1}</span><span>${ic(r.p)}</span><div data-open="${r.p.id}" style="cursor:pointer"><b>${hx(r.p.nome)}</b><small>${hx(r.p.bairro||"")}${r.p.perdivel?" · ⚠ perdível":""}</small></div><span class="t">${r.tr?"🚗 "+r.tr+" + ":""}${r.c} min</span><input type="checkbox" data-hk="${r.p.id}" ${R.isDone(r.p)?"checked":""} aria-label="Coletado" style="width:20px;height:20px;accent-color:var(--tl)"></div>`).join("")}
document.getElementById("hM").addEventListener("click",e=>{const svg=e.currentTarget,pt=svg.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const q=pt.matrixTransform(svg.getScreenCTM().inverse());R.setMe(Math.round(q.x),Math.round(q.y));drawH()});
sec.addEventListener("click",e=>{const o=e.target.closest("[data-open]");if(o)R.ficha(R.byId(o.dataset.open))});
sec.addEventListener("change",e=>{const k=e.target.dataset.hk;if(k){R.setDone(R.byId(k),e.target.checked);drawH()}});
document.addEventListener("click",e=>{if(e.target.closest('[data-v="hoje"]'))setTimeout(drawH,0)});

/* ---------- 9. Descobrir ---------- */
S.saved=S.saved||[];S.skip=S.skip||[];
const PRI={te:6,tw:5,wt:4,go:3,ks:3,tc:3,md:3,uw:2};
const ds=document.createElement("section");ds.className="view";ds.id="descobrir";
ds.innerHTML=`<div class="card dcard" id="dC"></div><div class="card"><h3>❤️ Salvos <span id="dN" class="mut"></span></h3><div id="dL"></div><div class="fact"><button class="go" id="dR">Transformar em rota</button></div></div>`;
sec.after(ds);const nbD=document.createElement("button");nbD.dataset.v="descobrir";nbD.textContent="✨ Descobrir";nbH.after(nbD);
let curD=null;
function nextD(){const sk=new Set(S.skip),sv=new Set(S.saved);const pool=PTS.filter(p=>vis(p)&&!R.isDone(p)&&!sk.has(p.id)&&!sv.has(p.id));
 if(!pool.length){curD=null;return}let tot=0;const w=pool.map(p=>{const x=(PRI[p.cat]||1)+(p.perdivel?4:0)+((S.likes||[]).includes(p.cat)?5:0);tot+=x;return x});let r=Math.random()*tot;curD=pool[w.findIndex(x=>(r-=x)<0)]||pool[0]}
function drawD(){const c=document.getElementById("dC");
 if(!curD)nextD();if(!curD){c.innerHTML=`<div class="big">🏁</div><h2>Você viu tudo por aqui</h2><p class="mut">Mude o capítulo ou limpe os pulados.</p><div class="dact"><button class="ghost" id="dClr">Limpar pulados</button></div>`;}
 else{const p=curD;c.innerHTML=`<div class="big">${ic(p)}</div><div class="mut" style="font-size:12px">${hx((R.CATS[p.cat]||[])[1]||"")} · ${p.cap>=6?"depois da história":"Cap. "+p.cap}${p.perdivel?" · ⚠ perdível":""}</div><h2>${hx(p.nome)}</h2><p>📍 ${hx(p.bairro||"Região não identificada")}</p>
  <p class="mut" style="font-size:12px">📷 Sem foto ainda</p><div class="dact"><button class="ghost" data-dk="skip">Pular</button><button class="ghost" data-dk="ficha">Ver ficha</button><button class="go" data-dk="save">❤️ Salvar</button></div>`}
 const L=S.saved.map(R.byId).filter(Boolean);document.getElementById("dN").textContent=L.length?`(${L.length})`:"";
 document.getElementById("dL").innerHTML=L.map(p=>`<div class="prow ${R.isDone(p)?"d":""}"><span>${ic(p)}</span><div data-open="${p.id}" style="cursor:pointer"><b>${hx(p.nome)}</b><small>${hx(p.bairro||"")}</small></div><button class="ghost" data-un="${p.id}" style="margin-left:auto">Remover</button></div>`).join("")||'<p class="mut">Toque em ❤️ para guardar pontos aqui.</p>'}
ds.addEventListener("click",e=>{const k=e.target.closest("[data-dk]"),u=e.target.closest("[data-un]"),o=e.target.closest("[data-open]");
 if(k&&curD){if(k.dataset.dk==="ficha"){R.ficha(curD);return}if(k.dataset.dk==="save")S.saved.push(curD.id);else S.skip.push(curD.id);if(S.skip.length>400)S.skip=S.skip.slice(-400);save();curD=null;drawD()}
 if(u){S.saved=S.saved.filter(x=>x!==u.dataset.un);save();drawD()}if(o)R.ficha(R.byId(o.dataset.open));
 if(e.target.id==="dClr"){S.skip=[];save();drawD()}
 if(e.target.id==="dR"){goView("hoje");setTimeout(()=>document.getElementById("hSaved").click(),50)}});
document.addEventListener("click",e=>{if(e.target.closest('[data-v="descobrir"]'))setTimeout(drawD,0)});

/* ---------- 10. Guias ligados ao mapa ---------- */
const L_=(b,t)=>`<button class="plink" data-place="${b}">${t||b}</button>`;
const ART=[["💰 Dinheiro no começo",`<p>No Cap. 1, os receptadores pagam pouco: avance a história até o Donnie falar dos Kingfishers e o depósito do Brian abrir. Deposite tudo no BuckMe, porque o dinheiro do bolso some se você morrer ou for preso.</p>
<h3>Onde fazer grana no Cap. 1</h3><p>Acampamento dos Kingfishers em ${L_("Wetman Bay")} (cerca de US$ 2.000 em mercadoria). Recuperações de droga nas ${L_("Leonida Keys","Keys")}. Barcos explodindo e o avião caído perto de ${L_("Hamlet")}.</p>
<h3>Cap. 2 e 3</h3><p>Carros para o Moses em ${L_("Port Gellhorn")} (uns US$ 1.000 cada). Guarde US$ 15.000 para uma missão no fim do Cap. 2. No Cap. 3, joalherias e bancos de ${L_("Vice City")} rendem bem mais.</p>`],
["🔫 Armas lendárias grátis",`<p>Saem de graça e não aceitam upgrade.</p><p>Kingfisher W-22 nos barracos de ${L_("Wetman Bay")}. Pistola e escopeta nas ${L_("Permit Keys")}. Duas snipers perto de ${L_("Hamlet")}. Escopeta serrada em ${L_("Hamlet")}. SM-69 e revólver em ${L_("Pelican Valley")}. Gutterball no boliche de ${L_("Port Gellhorn")}.</p>`],
["🧩 Colecionáveis rumo aos 100%",`<p>Comece pelo que é perdível: as revistas da casa do Jason em ${L_("Key Lento")} e o Starlet Motel em ${L_("Port Gellhorn")} somem cedo.</p>
<h3>Bairros mais cheios</h3><p>${L_("Ocean Beach")} tem a maior concentração de cartas. ${L_("Belpoint")} tem 9 flamingos juntos. ${L_("Featherstone")} concentra flamingos e uma carta no navio naufragado.</p>
<p>Use a aba 🧭 Perto de mim em cada bairro para não deixar nada para trás.</p>`]];
const gs=document.createElement("section");gs.className="view";gs.id="guias";
gs.innerHTML=`<div class="card"><h2>Guias</h2><div class="mut">Toque num lugar sublinhado para ver tudo que tem perto dele.</div></div>`+ART.map(([t,b])=>`<details class="card art"><summary style="cursor:pointer"><b style="font-size:17px">${t}</b></summary>${b}</details>`).join("");
ds.after(gs);const nbG=document.createElement("button");nbG.dataset.v="guias";nbG.textContent="📰 Guias";nbD.after(nbG);
document.addEventListener("click",e=>{const b=e.target.closest(".plink[data-place]");if(!b)return;const c=R.B[b.dataset.place];if(!c)return;R.setMe(c[0],c[1]);goView("perto")});
}
