/* Sprint 3.1 · Etapa 2 — Mapa próprio como principal.
   Tela cheia no celular, base própria em blocos (mapa/leonida.webp + mapa/t/, via mapzoom.js),
   pinos de todos os pontos com agrupamento por zoom, filtros, busca, contador, "Esconder encontrados",
   perdíveis do capítulo em destaque e linha da rota ligando os próximos itens na ordem da história.
   Carrega ANTES de onda2.js (para o menu enxergar a tela nova) e desenha depois que tudo carregou. */
(()=>{
const R=window.R100,main=document.querySelector("main"),nav=document.querySelector("#side nav");
if(!R||!main||!nav)return;
const NS="http://www.w3.org/2000/svg";
const hx=t=>String(t==null?"":t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const ic=n=>window.icon?icon(n):"";
const nz=t=>String(t||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");
const COR={cd:"#ff8a3d",fl:"#ff2e88",wt:"#ffd35a",md:"#7ee787",bk:"#9ad0ff",uw:"#22d3ee",ks:"#e0b252",wk:"#d2a8ff",st:"#ff9ecf",go:"#ff5a5a",bn:"#5ad1a0",pd:"#a3e635",dr:"#93c5fd",sr:"#fca5a5"};
const cor=c=>COR[c]||"#c4b8d8";
const GC=c=>c; /* tk (bilhetes e cartas da história) é categoria própria, diferente das Cartas colecionáveis */

/* ===== tela e entrada no menu ===== */
const sec=document.createElement("section");sec.className="view";sec.id="mapa2";sec.setAttribute("aria-label","Mapa de Leonida");
sec.innerHTML=`
<div class="m2top">
 <div class="m2row"><label class="m2search"><span class="sr">Buscar no mapa</span><span data-ic="search"></span><input id="m2q" type="search" placeholder="Buscar no mapa" autocomplete="off"></label><button type="button" class="m2btn" id="m2qx" aria-label="Limpar busca do mapa" hidden>✕</button>
  <button type="button" class="m2btn" id="m2hf" aria-pressed="false"><span data-ic="eye-off"></span><span class="t">Ocultar achados</span></button></div>
 <div class="m2tools" role="group" aria-label="Ferramentas do mapa">
  <button type="button" class="m2btn" id="m2toque" aria-pressed="false">👆 Toque p/ marcar</button>
  <button type="button" class="m2btn" id="m2progBtn" aria-expanded="false" aria-controls="m2prog">📊 Progresso</button>
  <button type="button" class="m2btn" data-preset="perd">⚠ Só perdíveis</button>
  <button type="button" class="m2btn" data-preset="cole">🧩 Só colecionáveis</button>
  <button type="button" class="m2btn" data-preset="cacada">🎯 Caçada</button>
  <button type="button" class="m2btn" data-preset="tudo">Mostrar tudo</button>
  <button type="button" class="m2btn" data-preset="nada">Ocultar tudo</button>
 </div>
 <div class="m2chips" id="m2chips" role="group" aria-label="Categorias"></div>
 <div class="m2count" id="m2count" role="status" aria-live="polite"></div><small class="m2cr">Dados: Open GTA 6 Map (CC BY 4.0) · GTADB</small>
</div>
<div class="m2stage"><svg id="m2svg" viewBox="0 0 1000 1000" role="group" aria-label="Mapa de Leonida com os pontos" preserveAspectRatio="xMidYMid meet">${R.REG}</svg></div>
<div class="m2next" id="m2next"></div>
<div class="m2sheet" id="m2sheet" hidden role="dialog" aria-modal="false" aria-labelledby="m2shT"></div>
<div class="m2sheet m2prog" id="m2prog" hidden role="dialog" aria-modal="false" aria-labelledby="m2progT"></div>
<div class="m2toast" id="m2toast" hidden role="status"></div>
<button type="button" class="m2credBtn" id="m2credBtn" aria-expanded="false" aria-controls="m2credBox">ⓘ Créditos e mais</button>
<div class="m2credBox" id="m2credBox" hidden><p class="mut">Mapa: YANIS v18 · GTADB.ORG (CC BY 4.0), cores alteradas. Posições exatas: Open GTA 6 Map (fbritoferreira), CC BY 4.0, convertidas para este mapa.</p><p class="mut m2leg"><span class="lg ex"></span> posição exata · <span class="lg ap"></span> aproximada · <span class="lg rg"></span> região (centro do bairro, halo tracejado: posição incerta, pode cair perto da costa)</p><a href="https://github.com/fbritoferreira/gta6" target="_blank" rel="noopener">Open GTA 6 Map (dados de posição)</a><a href="https://map.gtadb.org" target="_blank" rel="noopener">Mapa da comunidade (GTADB.ORG)</a><a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">Licença CC BY 4.0</a><a href="https://mapgenie.io/grand-theft-auto-6/maps/leonida" target="_blank" rel="noopener">Abrir no Map Genie (site externo)</a><button type="button" id="m2old">Lista antiga e notas</button></div>`;
main.appendChild(sec);
const nb=document.createElement("button");nb.dataset.v="mapa2";nb.textContent="🗺️ Mapa";{const mgB=nav.querySelector('button[data-v="mgenie"]');if(mgB)mgB.parentNode.insertBefore(nb,mgB);else nav.appendChild(nb)}
/* o Map Genie embutido sai do menu (continua como link externo) */
const mg=nav.querySelector('button[data-v="mgenie"]');if(mg)mg.remove();
const bm=document.querySelector('.bbar [data-v="mgenie"]');if(bm)bm.dataset.v="mapa2";
/* a tela antiga do Map Genie sai da página (o mapa embutido some); a lista de achados e notas dela continua salva
   e abre pelo link "Lista antiga" no fim do mapa */
const mgv=document.getElementById("mgenie");let mgMark=null;
if(mgv){const em=mgv.querySelector(".mgm");if(em)em.remove();mgMark=document.createComment("mgenie");mgv.replaceWith(mgMark)}
function abrirListaAntiga(){if(!mgv)return;if(!mgv.isConnected)mgMark.replaceWith(mgv);
 document.querySelectorAll(".view.on").forEach(x=>x.classList.remove("on"));mgv.classList.add("on");scrollTo(0,0);
 const t=document.getElementById("tbSec");if(t)t.textContent="Lista antiga do Map Genie"}

/* ===== estado ===== */
S.m2=S.m2||{};const st=S.m2;st.off=st.off||{};
let q="",soPerd=!!st.soPerd,toque=false,progAba="cat";
const svg=sec.querySelector("#m2svg");
const P=()=>window.PONTOS||[];
const libera=p=>S.spAll||(+p.cap||1)<=(+S.cap||1);
const perdivelAgora=p=>p.perdivel&&(+p.prazo||0)===(+S.cap||1)&&!R.isDone(p);
function filtrados(){
 let ocultos=0;const out=[];
 P().forEach(p=>{if(p.x==null||!libera(p))return;if(st.off[GC(p.cat)])return;
  if(q&&!casa(q,p.nome+" "+(p.txt||"")+" "+(p.bairro||"")))return;
  if(soPerd&&!perdivelAgora(p))return;
  if(S.hideFound&&R.isDone(p)){ocultos++;return}
  out.push(p)});
 return{pts:out,ocultos}}

/* chips de categoria (liga/desliga) */
function chips(){const cs={};P().forEach(p=>{if(p.x!=null&&libera(p))cs[GC(p.cat)]=(cs[GC(p.cat)]||0)+1});
 const nPerd=P().filter(p=>p.x!=null&&libera(p)&&perdivelAgora(p)).length;
 const el=sec.querySelector("#m2chips");
 el.innerHTML=(nPerd?`<button type="button" class="m2chip perd" data-perd aria-pressed="${soPerd}">${ic("triangle-alert")} ${nPerd} perdíve${nPerd===1?"l":"is"}</button>`:"")+
  Object.entries(cs).sort((a,b)=>b[1]-a[1]).map(([c,n])=>{const k=R.CATS[c]||["•",c];const on=!st.off[c];
   return `<span class="m2chipW"><button type="button" class="m2chip" data-cat="${c}" aria-pressed="${on}" style="--c:${cor(c)}"><i aria-hidden="true">${k[0]}</i>${hx(k[1])} <small>${n}${["lt","ev","vh"].includes(c)?" · opcional":""}</small></button><button type="button" class="m2solo" data-solo="${c}" aria-label="Mostrar só ${hx(k[1])}">só</button></span>`}).join("")}
R.m2=()=>{chips();draw()};
sec.querySelector("#m2chips").addEventListener("click",e=>{
 const solo=e.target.closest("[data-solo]");
 if(solo){const c=solo.dataset.solo;st.off={};P().forEach(p=>{if(p.x!=null)st.off[GC(p.cat)]=1});delete st.off[c];soPerd=false;st.soPerd=0;save();chips();draw();toast(`Mostrando só ${(R.CATS[c]||["",c])[1]}`);return}
 const b=e.target.closest(".m2chip");if(!b)return;
 if(b.hasAttribute("data-perd")){soPerd=!soPerd;st.soPerd=soPerd?1:0}else{const c=b.dataset.cat;if(st.off[c])delete st.off[c];else st.off[c]=1}
 save();chips();draw()});
/* presets de filtro (categorias reais do app) */
const PRESETS={cole:new Set(["cd","fl","wt","md","bk","uw","ks","wk","st","go","bn","pd","dr","sr","tm","tc","tw","te","tk","mt","pk","sc","sj","sa","sf"]),
 cacada:new Set(["mt","pk","ks","uw","wk","sj","sa","sf"])};
function preset(nome){const cats=[...new Set(P().filter(p=>p.x!=null).map(p=>GC(p.cat)))];
 if(nome==="tudo"){st.off={};soPerd=false}
 else if(nome==="nada"){st.off={};cats.forEach(c=>st.off[c]=1);soPerd=false}
 else if(nome==="perd"){st.off={};soPerd=true}
 else{const keep=PRESETS[nome];st.off={};cats.forEach(c=>{if(!keep.has(c))st.off[c]=1});soPerd=false}
 st.soPerd=soPerd?1:0;save();chips();draw()}
sec.querySelector(".m2tools").addEventListener("click",e=>{const b=e.target.closest("[data-preset]");if(b)preset(b.dataset.preset)});
/* toast com desfazer */
let toastT=0;
function toast(msg,undo){const t=sec.querySelector("#m2toast");t.innerHTML=`<span>${hx(msg)}</span>`+(undo?`<button type="button" id="m2undo">Desfazer</button>`:"");
 t.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>{t.hidden=true},4500);
 const u=t.querySelector("#m2undo");if(u)u.onclick=()=>{undo();t.hidden=true;chips();draw()}}
/* modo toque-para-marcar */
const btnToque=sec.querySelector("#m2toque");
function setToque(v){toque=v;btnToque.setAttribute("aria-pressed",String(v));btnToque.textContent=v?"✕ Sair do toque p/ marcar":"👆 Toque p/ marcar";
 sec.classList.toggle("m2toqueOn",v);if(v)toast("Toque num pino para marcar/desmarcar. Agrupamentos não marcam em massa.")}
btnToque.addEventListener("click",()=>setToque(!toque));
const qx=()=>{const i=sec.querySelector("#m2q"),b=sec.querySelector("#m2qx");if(b)b.hidden=!i.value};
sec.addEventListener("click",e=>{if(e.target.closest("#m2qx")){const i=sec.querySelector("#m2q");i.value="";q="";qx();draw();i.focus()}});
let tq;sec.querySelector("#m2q").addEventListener("input",e=>{qx();clearTimeout(tq);tq=setTimeout(()=>{q=nz(e.target.value.trim());draw()},180)});
sec.querySelector("#m2hf").addEventListener("click",()=>{S.hideFound=S.hideFound?0:1;save();document.body.classList.toggle("hf",!!S.hideFound);draw()});

/* ===== desenho: agrupamento por zoom ===== */
let raf=0;const draw=()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;render()})};
function vb(){const v=(svg.getAttribute("viewBox")||"0 0 1000 1000").split(/\s+/).map(Number);return{x:v[0],y:v[1],w:v[2],h:v[3]||v[2]}}
let grupos=[];
function render(){
 if(!sec.classList.contains("on"))return;
 const {pts,ocultos}=filtrados();const v=vb(),r=svg.getBoundingClientRect();if(!r.width)return;
 const pxu=r.width/v.w;           /* pixels de tela por unidade do mapa */
 const cel=58/pxu;                /* célula de agrupamento: ~48 px na tela */
 const m=new Map();
 pts.forEach(p=>{if(p.x<v.x-cel||p.x>v.x+v.w+cel||p.y<v.y-cel||p.y>v.y+v.h+cel)return;
  const k=Math.floor(p.x/cel)+","+Math.floor(p.y/cel);let g=m.get(k);if(!g){g={pts:[],x:0,y:0};m.set(k,g)}g.pts.push(p);g.x+=p.x;g.y+=p.y});
 grupos=[...m.values()].map(g=>({...g,x:g.x/g.pts.length,y:g.y/g.pts.length})).sort((a,b)=>a.pts.length-b.pts.length); /* grupos por cima dos pinos soltos */
 let lay=svg.querySelector("g.m2L");if(lay)lay.remove();lay=document.createElementNS(NS,"g");lay.setAttribute("class","m2L");
 const u=1/pxu; /* 1 px de tela em unidades */
 /* linha da rota: próximos itens pendentes na ordem da história */
 const rota=P().filter(p=>p.src==="t"&&!R.isDone(p)&&libera(p)&&p.x!=null).sort((a,b)=>+a.id.slice(1)-+b.id.slice(1)).slice(0,6);
 if(rota.length>1&&pts.length&&!q){const pl=document.createElementNS(NS,"polyline");pl.setAttribute("points",rota.map(p=>p.x+","+p.y).join(" "));
  pl.setAttribute("class","m2route");pl.setAttribute("stroke-width",3*u);pl.setAttribute("stroke-dasharray",`${8*u} ${6*u}`);lay.appendChild(pl)}
 grupos.forEach((g,i)=>{
  const a=document.createElementNS(NS,"g");a.setAttribute("class","m2g");a.dataset.g=i;a.setAttribute("tabindex","0");a.setAttribute("role","button");
  if(g.pts.length===1){const p=g.pts[0],d=R.isDone(p),pr=perdivelAgora(p);
   a.setAttribute("aria-label",`${(R.CATS[p.cat]||["",""])[1]}: ${p.nome}${d?" (encontrado)":""}${pr?" — perdível":""}`);
   if(!p.pc||p.pc==="regiao"){const h=document.createElementNS(NS,"circle");h.setAttribute("cx",p.x);h.setAttribute("cy",p.y);h.setAttribute("r",15*u);h.setAttribute("class","m2regiao");h.setAttribute("stroke-width",2*u);h.setAttribute("stroke-dasharray",`${4*u} ${3*u}`);a.appendChild(h)} /* região: halo tracejado = incerteza, pode cair perto da costa/na água */
   if(pr){const h=document.createElementNS(NS,"circle");h.setAttribute("cx",p.x);h.setAttribute("cy",p.y);h.setAttribute("r",14*u);h.setAttribute("class","m2perd");h.setAttribute("stroke-width",3*u);a.appendChild(h)}
   const c=document.createElementNS(NS,"circle");c.setAttribute("cx",p.x);c.setAttribute("cy",p.y);c.setAttribute("r",(p.pc==="exata"?9:p.ex||p.aj?8:7)*u);
   /* selo no mapa: exata = contorno branco cheio; aproximada = contorno tracejado; região = sem contorno */
   c.setAttribute("fill",d?"#4b4766":cor(p.cat));c.setAttribute("stroke",p.pc==="exata"?"#ffffff":"#0d1021");c.setAttribute("stroke-width",(p.pc==="exata"?2.5:2)*u);if(p.pc==="aproximada")c.setAttribute("stroke-dasharray",`${3*u} ${2*u}`);c.setAttribute("class","m2pc-"+(p.pc||"regiao"));a.appendChild(c);
   a.setAttribute("aria-label",a.getAttribute("aria-label")+(p.pc==="exata"?" · posição exata":p.pc==="aproximada"?" · posição aproximada":" · região aproximada"));
   /* alvo de toque invisível de 44 px */
   const t=document.createElementNS(NS,"circle");t.setAttribute("cx",p.x);t.setAttribute("cy",p.y);t.setAttribute("r",26*u);t.setAttribute("fill","transparent");a.appendChild(t)}
  else{const n=g.pts.length,pend=g.pts.filter(p=>!R.isDone(p)).length,pr=g.pts.some(perdivelAgora);const rr=(n>99?17:n>9?15:13)*u;
   a.setAttribute("aria-label",`${n} pontos aqui${pr?", com perdível":""}. Abrir lista`);
   const c=document.createElementNS(NS,"circle");c.setAttribute("cx",g.x);c.setAttribute("cy",g.y);c.setAttribute("r",rr);
   c.setAttribute("class","m2cl"+(pend?"":" ok")+(pr?" pr":""));c.setAttribute("stroke-width",(pr?3:2)*u);a.appendChild(c);
   const hit=document.createElementNS(NS,"circle");hit.setAttribute("cx",g.x);hit.setAttribute("cy",g.y);hit.setAttribute("r",26*u);hit.setAttribute("fill","transparent");a.appendChild(hit);
   const tx=document.createElementNS(NS,"text");tx.setAttribute("x",g.x);tx.setAttribute("y",g.y);tx.setAttribute("class","m2n");tx.style.fontSize=(12*u)+"px";tx.textContent=n;a.appendChild(tx)}
  lay.appendChild(a)});
 /* próximo item em destaque */
 if(rota[0]){const p=rota[0];const h=document.createElementNS(NS,"circle");h.setAttribute("cx",p.x);h.setAttribute("cy",p.y);h.setAttribute("r",18*u);h.setAttribute("class","m2nextRing");h.setAttribute("stroke-width",3*u);lay.appendChild(h)}
 /* "onde estou" */
 if(S.me){const c=document.createElementNS(NS,"circle");c.setAttribute("cx",S.me.x);c.setAttribute("cy",S.me.y);c.setAttribute("r",8*u);c.setAttribute("class","m2me");c.setAttribute("stroke-width",3*u);lay.appendChild(c)}
 svg.appendChild(lay);
 const visiveis=grupos.reduce((a,g)=>a+g.pts.length,0);
 {let vz=sec.querySelector("#m2vazio");if(!vz){vz=document.createElement("div");vz.id="m2vazio";vz.className="m2vazio";vz.setAttribute("role","status");sec.querySelector(".m2stage").appendChild(vz)}
  vz.hidden=pts.length>0;if(!pts.length)vz.innerHTML=q?`<b>Nada no mapa com “${hx(q)}”.</b><span>Confere a grafia ou limpa a busca.</span>`:S.hideFound&&ocultos?`<b>Você já achou tudo deste filtro. 👏</b><span>Toque em “Mostrar achados” para ver de novo.</span>`:`<b>Nenhum ponto neste filtro.</b><span>Ligue alguma categoria nos chips acima.</span>`}
 const semPos=P().filter(p=>p.x==null&&libera(p)).length;
 sec.querySelector("#m2count").innerHTML=`<b>${fmtN(visiveis)}</b> ponto${visiveis===1?"":"s"} na tela · ${fmtN(pts.length)} no filtro${S.spAll?"":" (até o Cap. "+(S.cap||1)+")"}${semPos?` · ${fmtN(semPos)} ${semPos===1?"item":"itens"} sem posição no mapa (só nas listas)`:""}${S.hideFound?` · <span class="m2oc">${fmtN(ocultos)} encontrado${ocultos===1?"":"s"} oculto${ocultos===1?"":"s"}</span>`:""}`;
 const hf=sec.querySelector("#m2hf");hf.setAttribute("aria-pressed",String(!!S.hideFound));hf.querySelector("span.t").textContent=S.hideFound?"Mostrar achados":"Ocultar achados";hf.setAttribute("aria-label",S.hideFound?"Mostrar achados":"Ocultar achados");
 const nx=sec.querySelector("#m2next");
 nx.innerHTML=rota[0]?`<button type="button" data-open="${rota[0].id}">${ic("route")}<span><small>Próximo na rota</small><b>${hx(rota[0].nome)}</b></span></button><button type="button" class="m2go" data-focus="${rota[0].id}" aria-label="Centralizar no próximo item">${ic("locate-fixed")}</button>`:"";
}

/* ===== toque: pino abre a ficha; grupo abre a lista ===== */
const sheet=sec.querySelector("#m2sheet");
function lista(g){const ps=[...g.pts].sort((a,b)=>R.isDone(a)-R.isDone(b)||(perdivelAgora(b)-perdivelAgora(a)));
 sheet.innerHTML=`<div class="m2shH"><h3 id="m2shT">${fmtN(ps.length)} ponto${ps.length===1?"":"s"}${ps[0]&&ps.every(p=>p.bairro===ps[0].bairro)&&ps[0].bairro?" · "+hx(ps[0].bairro):""}</h3>
 <button type="button" class="m2btn" data-zoom aria-label="Aproximar aqui">${ic("zoom-in")}</button><button type="button" class="m2btn" data-cx aria-label="Fechar lista">${ic("x")}</button></div>
 <ul>${ps.map(p=>`<li><button type="button" data-open="${p.id}"><i style="--c:${cor(p.cat)}" aria-hidden="true">${(R.CATS[p.cat]||["•"])[0]}</i><span>${hx(p.nome)}${perdivelAgora(p)?` <em class="m2pt">perdível</em>`:""}</span>${R.isDone(p)?ic("check"):""}</button></li>`).join("")}</ul>`;
 sheet.hidden=false;sheet._g=g;setTimeout(()=>{const b=sheet.querySelector("[data-open]");if(b)b.focus({preventScroll:true})},30)}
let abriu=null;const fecharLista=()=>{if(sheet.hidden)return;sheet.hidden=true;if(abriu&&abriu.isConnected)try{abriu.focus({preventScroll:true})}catch(x){}abriu=null};
svg.addEventListener("click",e=>{const a=e.target.closest("g.m2g");if(!a)return;e.stopPropagation();const g=grupos[+a.dataset.g];if(!g)return;
 if(toque){if(g.pts.length===1){const p=g.pts[0],antes=R.isDone(p);R.setDone(p,!antes);
   toast(`${antes?"Desmarcado":"Encontrado"}: ${p.nome}`,()=>R.setDone(p,antes));chips();draw()}
  else{abriu=a;lista(g);toast("Agrupamento: aproxime o zoom ou escolha na lista — nada foi marcado em massa.")}
  return}
 if(g.pts.length===1)R.ficha(g.pts[0]);else{abriu=a;lista(g)}});
svg.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.closest("g.m2g")){e.preventDefault();e.target.dispatchEvent(new MouseEvent("click",{bubbles:true}))}});
sec.addEventListener("click",e=>{
 if(e.target.closest("#m2old")){abrirListaAntiga();return}
 const cb=e.target.closest("#m2credBtn");if(cb){const bx=sec.querySelector("#m2credBox");bx.hidden=!bx.hidden;cb.setAttribute("aria-expanded",String(!bx.hidden));return}
 const o=e.target.closest("[data-open]");if(o&&!o.closest("svg")){R.ficha(R.byId(o.dataset.open));return}
 if(e.target.closest("[data-cx]")){fecharLista();return}
 if(e.target.closest("[data-zoom]")&&sheet._g){foco(sheet._g.x,sheet._g.y,Math.max(60,vb().w/3));fecharLista();return}
 const f=e.target.closest("[data-focus]");if(f){const p=R.byId(f.dataset.focus);if(p)foco(p.x,p.y,160)}});
document.addEventListener("keydown",e=>{if(e.key!=="Escape")return;if(document.querySelector("#ficha.on")){e._fichaAberta=1;return}if(!sheet.hidden){fecharLista()}},true);
const foco=(x,y,w)=>{if(svg._mz)svg._mz.focus(x,y,w)};

/* abrir o mapa centralizado num ponto (usado pelo botão "ver no mapa" das listas) */
function abrirNoMapa(p){nb.click();setTimeout(()=>{if(p&&p.x!=null){foco(p.x,p.y,140);setTimeout(()=>{draw()},60)}},120)}
R.abrirNoMapa=abrirNoMapa;
/* buscar no mapa já enquadrando os resultados (usado pela Garagem) */
R.m2busca=nome=>{nb.click();setTimeout(()=>{const qi=sec.querySelector("#m2q");if(qi){qi.value=nome;qx()}q=nz(nome.trim());chips();draw();setTimeout(()=>{enquadrar();draw()},80)},150)};
/* os botões 📍 das listas abrem o nosso mapa no lugar do item (antes abriam a prévia do Map Genie) */
document.addEventListener("click",e=>{const b=e.target.closest(".mgpin");if(!b)return;e.stopImmediatePropagation();e.preventDefault();
 const row=b.closest(".crow,label,.pr,.egg,li")||b.parentElement;const inp=row&&row.querySelector("input[type=checkbox]");
 let p=inp&&P().find(x=>x.inp===inp);
 const nome=((row&&row.querySelector("b"))||{}).textContent||"";
 if(!p&&nome){const n=nz(nome).trim();p=P().find(x=>nz(x.nome).trim()===n)||P().find(x=>n.length>4&&nz(x.nome).includes(n))}
 if(p)abrirNoMapa(p);else{nb.click();const qi=sec.querySelector("#m2q");if(qi&&nome){qi.value=nome.trim();q=nz(nome.trim());setTimeout(draw,80)}}},true);


/* ===== progresso por categoria e por região ===== */
const progEl=sec.querySelector("#m2prog");
function progresso(aba){const base=P().filter(p=>p.x!=null&&libera(p));const m=new Map();
 base.forEach(p=>{const k=aba==="cat"?GC(p.cat):(p.bairro||"Sem bairro");let g=m.get(k);if(!g){g={k,total:0,feitos:0,faltam:[]};m.set(k,g)}
  g.total++;if(R.isDone(p))g.feitos++;else g.faltam.push(p)});
 return[...m.values()].sort((a,b)=>(b.total-b.feitos)-(a.total-a.feitos)||b.total-a.total)}
function abreProg(aba){progAba=aba||progAba;const linhas=progresso(progAba);
 const semPos=P().filter(p=>p.x==null&&libera(p)).length;
 progEl.innerHTML=`<div class="m2shH"><h3 id="m2progT">Progresso no mapa</h3><button type="button" class="m2btn" data-prog-cx aria-label="Fechar progresso">${ic("x")}</button></div>
 <div class="m2progTabs" role="group" aria-label="Agrupar progresso">
  <button type="button" data-prog-aba="cat" aria-pressed="${progAba==="cat"}">Por categoria</button>
  <button type="button" data-prog-aba="reg" aria-pressed="${progAba==="reg"}">Por região</button></div>
 <p class="m2progEscopo">Pontos com posição no mapa${S.spAll?"":" até o Cap. "+(S.cap||1)}${semPos?` · ${fmtN(semPos)} itens sem posição ficam só nas listas`:""}. Toque numa linha para ver o que falta; toque num item para voar até ele.</p>
 <ul>${linhas.map((g,i)=>{const pc=g.total?Math.round(g.feitos/g.total*100):0;
  const nome=progAba==="cat"?(R.CATS[g.k]||["•",g.k])[1]:g.k;
  return `<li><button type="button" class="m2progRow" data-prog-i="${i}" aria-expanded="false"><span class="m2progNome">${progAba==="cat"?`<i style="--c:${cor(g.k)}" aria-hidden="true">${(R.CATS[g.k]||["•"])[0]}</i>`:""}${hx(nome)}</span><span class="m2progBar"><i style="width:${pc}%"></i></span><b>${fmtN(g.feitos)}/${fmtN(g.total)} · ${pc}%</b></button>
  <div class="m2progFalta" hidden>${g.faltam.length?g.faltam.slice(0,30).map(p=>`<button type="button" data-voa="${p.id}">${hx(p.nome)}${p.bairro&&progAba==="cat"?" · "+hx(p.bairro):""}${perdivelAgora(p)?` <em class="m2pt">perdível</em>`:""}</button>`).join("")+(g.faltam.length>30?`<small>…e mais ${fmtN(g.faltam.length-30)} — use a busca do mapa.</small>`:""):`<small>Completo aqui. 👏</small>`}</div></li>`}).join("")}</ul>`;
 progEl.hidden=false;sec.querySelector("#m2progBtn").setAttribute("aria-expanded","true")}
function fechaProg(){progEl.hidden=true;sec.querySelector("#m2progBtn").setAttribute("aria-expanded","false")}
sec.querySelector("#m2progBtn").addEventListener("click",()=>progEl.hidden?abreProg():fechaProg());
progEl.addEventListener("click",e=>{
 if(e.target.closest("[data-prog-cx]")){fechaProg();return}
 const aba=e.target.closest("[data-prog-aba]");if(aba){abreProg(aba.dataset.progAba);return}
 const voa=e.target.closest("[data-voa]");if(voa){const p=R.byId(voa.dataset.voa);if(p){delete st.off[GC(p.cat)];save();fechaProg();chips();foco(p.x,p.y,140);draw();toast(p.nome)}return}
 const row=e.target.closest("[data-prog-i]");if(row){const f=row.parentElement.querySelector(".m2progFalta");const abrir=f.hidden;
  progEl.querySelectorAll(".m2progFalta").forEach(x=>x.hidden=true);
  progEl.querySelectorAll("[data-prog-i]").forEach(x=>x.setAttribute("aria-expanded","false"));
  f.hidden=!abrir;row.setAttribute("aria-expanded",String(abrir))}});

/* ===== redesenhar quando algo muda ===== */
new MutationObserver(()=>draw()).observe(svg,{attributes:true,attributeFilter:["viewBox"]});
new MutationObserver(()=>{if(!svg.querySelector("g.m2L"))draw()}).observe(svg,{childList:true});
document.addEventListener("change",e=>{if(e.target.matches("input[type=checkbox],#capSel,#spAll"))setTimeout(()=>{chips();draw()},60)});
document.addEventListener("click",e=>{if(e.target.closest("#ficha [data-fd],#nextFab,#hfBtn,#hfShow"))setTimeout(()=>{chips();draw()},80)});
addEventListener("resize",()=>{medir();if(sec.classList.contains("on")&&svg._mz)svg._mz.refit();draw()});

/* tela cheia no celular: o mapa ocupa o espaço entre a barra do topo e a barra de baixo */
function medir(){const tb=document.querySelector(".topbar"),bb=document.querySelector(".bbar");
 const t=tb&&getComputedStyle(tb).display!=="none"?tb.getBoundingClientRect().bottom:0,b=bb&&getComputedStyle(bb).display!=="none"?bb.getBoundingClientRect().height:0;
 document.documentElement.style.setProperty("--m2top",t+"px");const y=sec.getBoundingClientRect().top+scrollY;if(y>0)document.documentElement.style.setProperty("--m2y",y+"px");document.documentElement.style.setProperty("--m2bot",b+"px")}
const ao=()=>{if(!sec.classList.contains("on"))return;medir();chips();document.body.classList.add("m2on");setTimeout(()=>{if(svg._mz){svg._mz.refit();if(!ajustado){ajustado=1;enquadrar()}svg._mz.tiles()}draw()},60)};
let ajustado=0;
/* abre enquadrando os pontos do filtro (antes ficava a ilha inteira e os pinos do capítulo caíam fora da tela) */
function enquadrar(){const {pts}=filtrados();if(!pts.length||!svg._mz)return;const r=svg.getBoundingClientRect();if(!r.width)return;
 const xs=pts.map(p=>p.x).sort((a,b)=>a-b),ys=pts.map(p=>p.y).sort((a,b)=>a-b),q=a=>[a[Math.floor(a.length*.03)],a[Math.ceil(a.length*.97)-1]];
 const [x0,x1]=q(xs),[y0,y1]=q(ys),ar=r.height/r.width;let w=Math.max(x1-x0,(y1-y0)/ar)*1.25+60;w=Math.min(Math.max(w,220),1000/Math.min(1,ar));
 svg._mz.focus((x0+x1)/2,(y0+y1)/2,w)}
new MutationObserver(()=>{if(sec.classList.contains("on"))ao();else{document.body.classList.remove("m2on");fecharLista();/* busca esquecida não fica filtrando na próxima visita */const i=sec.querySelector("#m2q");if(i&&i.value){i.value="";q="";const b=sec.querySelector("#m2qx");if(b)b.hidden=true}}}).observe(sec,{attributes:true,attributeFilter:["class"]});
addEventListener("load",()=>{sec.querySelectorAll("[data-ic]").forEach(e=>{e.outerHTML=ic(e.dataset.ic)});medir();chips();if(sec.classList.contains("on"))ao()});

const css=document.createElement("style");css.textContent=`
#mgPop{display:none!important}
#mapa2.on{display:block;position:relative;height:calc(100dvh - var(--m2y,160px) - 16px);min-height:420px}
#mapa2 .m2stage{position:absolute;inset:0;border-radius:16px;overflow:hidden;border:1px solid var(--ln);background:#0b1526}
#mapa2 .m2stage .mzWrap{position:absolute;inset:0}
#m2svg{display:block;width:100%;height:100%}
#mapa2 .m2top{position:absolute;left:8px;right:8px;top:8px;z-index:4;display:flex;flex-direction:column;gap:6px;pointer-events:none}
#mapa2 .m2top>*{pointer-events:auto}
.m2row{display:flex;gap:8px}
.m2search{flex:1;display:flex;align-items:center;gap:8px;min-height:44px;padding:0 12px;border-radius:12px;border:1px solid var(--ln);background:#0d1021e6;backdrop-filter:blur(6px)}
.m2search input{flex:1;min-width:0;min-height:42px;border:0;background:none;color:var(--tx);font:inherit;font-size:16px;outline:none}
.m2search:focus-within{border-color:var(--pk,#ff2e88)}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.m2btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-width:44px;min-height:44px;padding:0 12px;border-radius:12px;border:1px solid var(--ln);background:#161a33e6;color:var(--tx);font:inherit;font-size:14px;cursor:pointer;white-space:nowrap;backdrop-filter:blur(6px)}
@media (max-width:480px){#m2hf .t{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}}
.m2btn[aria-pressed="true"]{border-color:#22d3ee;color:#22d3ee;background:#0d2a33e6}
.m2chips{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding-bottom:2px}
.m2chips::-webkit-scrollbar{display:none}
.m2chip{flex:none;display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 12px;border-radius:999px;border:1px solid var(--c,#ffffff33);background:#161a33e6;color:var(--tx);font:inherit;font-size:13.5px;cursor:pointer;backdrop-filter:blur(6px)}
.m2chip i{font-style:normal}.m2chip small{opacity:.8;font-size:12.5px}
.m2chip:not(.perd)[aria-pressed="false"]{opacity:.55;border-color:#ffffff22;text-decoration:line-through}
.m2chip.perd{border-color:#ff5a7a;color:#ffc2cd}.m2chip.perd[aria-pressed="true"]{background:#5a1a2ae6}
.m2count{align-self:flex-start;font-size:13px;color:var(--mut2,#c4b8d8);background:#0d1021cc;border-radius:10px;padding:4px 10px}.m2count b{color:var(--tx)}.m2oc{color:#22d3ee}
.m2route{fill:none;stroke:#22d3ee;stroke-linecap:round;stroke-linejoin:round;opacity:.9;pointer-events:none}
.m2cl{fill:#ff2e88;stroke:#0d1021}.m2cl.ok{fill:#4b4766}.m2cl.pr{stroke:#ff5a7a}
.m2n{fill:#fff;font-family:Inter,sans-serif;font-weight:800;text-anchor:middle;dominant-baseline:central;pointer-events:none}
.m2perd{fill:none;stroke:#ff5a7a}
.m2regiao{fill:none;stroke:#ffd35a;opacity:.85;pointer-events:none}
.m2nextRing{fill:none;stroke:#22d3ee;pointer-events:none;animation:m2pulse 1.6s ease-in-out infinite}
.m2me{fill:#fff;stroke:#22d3ee}
@keyframes m2pulse{50%{opacity:.35}}
g.m2g{cursor:pointer;outline:none}g.m2g:focus-visible circle{stroke:#fff}
#mapa2 .m2next{position:absolute;left:8px;right:64px;bottom:8px;z-index:4;display:flex;gap:8px}.m2next:empty{display:none}
.m2next button:first-child{flex:1;display:flex;align-items:center;gap:10px;min-height:52px;padding:6px 14px;border-radius:14px;border:1px solid #22d3ee66;background:#0d2230ee;color:var(--tx);font:inherit;text-align:left;cursor:pointer;min-width:0;backdrop-filter:blur(6px)}
.m2next button:first-child span{display:flex;flex-direction:column;min-width:0}.m2next small{font-size:12.5px;color:#22d3ee}
.m2next b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.m2go{min-width:52px;min-height:52px;border-radius:14px;border:1px solid var(--ln);background:#161a33ee;color:var(--tx);cursor:pointer}
#mapa2 .mzUi{top:auto;bottom:70px;right:8px}
.m2credBtn{position:absolute;right:8px;bottom:8px;z-index:4;min-width:48px;min-height:52px;padding:0 10px;border-radius:14px;border:1px solid var(--ln);background:#161a33ee;color:var(--mut2,#c4b8d8);font:inherit;font-size:0;cursor:pointer}
.m2credBtn::first-letter{font-size:20px}
.m2credBox{position:absolute;right:8px;bottom:68px;z-index:6;width:min(320px,calc(100% - 16px));display:flex;flex-direction:column;gap:2px;padding:10px;border-radius:14px;border:1px solid var(--ln);background:#11152bf5}
.m2credBox[hidden]{display:none}
.m2credBox p{margin:0 0 6px;font-size:13px}
.m2credBox a,.m2credBox button{display:flex;align-items:center;min-height:44px;padding:0 8px;border:0;border-radius:10px;background:none;color:#22d3ee;font:inherit;font-size:14px;text-align:left;text-decoration:underline;cursor:pointer}
.m2sheet{position:absolute;left:8px;right:8px;bottom:8px;max-height:60%;display:flex;flex-direction:column;border-radius:16px;border:1px solid var(--ln);background:linear-gradient(180deg,#1a1f3d,#11152b);box-shadow:0 -10px 40px #0009;z-index:7;overflow:hidden}
.m2sheet[hidden]{display:none}
.m2shH{display:flex;align-items:center;gap:8px;padding:8px 8px 8px 14px;border-bottom:1px solid #ffffff12}.m2shH h3{flex:1;margin:0;font-size:16px}
.m2sheet ul{list-style:none;margin:0;padding:4px;overflow:auto}
.m2sheet li button{display:flex;align-items:center;gap:10px;width:100%;min-height:44px;padding:6px 10px;border:0;border-radius:10px;background:none;color:var(--tx);font:inherit;font-size:14.5px;text-align:left;cursor:pointer}
.m2sheet li button:hover,.m2sheet li button:focus-visible{background:#ffffff0d}
.m2sheet li i{font-style:normal;width:28px;height:28px;display:grid;place-items:center;border-radius:8px;background:color-mix(in srgb,var(--c) 22%,transparent)}
.m2sheet li span{flex:1}.m2pt{font-style:normal;font-size:12px;color:#ffc2cd;border:1px solid #ff5a7a88;border-radius:6px;padding:0 5px}

.m2tools{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding-bottom:2px}
.m2tools::-webkit-scrollbar{display:none}
.m2tools .m2btn{flex:none;font-size:13.5px}
#m2toque[aria-pressed="true"]{border-color:#ff2e88;color:#ffb3d1;background:#3d0f2ae6}
#mapa2.m2toqueOn .m2stage{outline:2px solid #ff2e8888;outline-offset:-2px}
.m2chipW{display:inline-flex;flex:none;gap:0}
.m2chipW .m2chip{border-radius:999px 0 0 999px}
.m2solo{min-width:44px;min-height:44px;padding:0 8px;border-radius:0 999px 999px 0;border:1px solid #ffffff33;border-left:0;background:#161a33e6;color:#22d3ee;font:inherit;font-size:13px;cursor:pointer}
.m2toast{position:absolute;left:8px;right:8px;bottom:72px;z-index:9;display:flex;align-items:center;gap:10px;padding:8px 8px 8px 14px;border-radius:14px;border:1px solid #22d3ee66;background:#0d2230f2;color:var(--tx);font-size:14px;box-shadow:0 10px 30px #0009}
.m2toast[hidden]{display:none}
.m2toast span{flex:1;min-width:0}
.m2toast button{min-height:44px;padding:0 14px;border-radius:10px;border:1px solid #22d3ee;color:#22d3ee;background:none;font:inherit;cursor:pointer}
.m2prog{max-height:72%}
.m2progTabs{display:flex;gap:6px;padding:8px 10px 0}
.m2progTabs button{flex:1;min-height:44px;border-radius:10px;border:1px solid var(--ln);background:#ffffff08;color:var(--tx);font:inherit;cursor:pointer}
.m2progTabs button[aria-pressed="true"]{border-color:#ff2e88;color:#ffb3d1}
.m2progEscopo{margin:8px 14px 4px;font-size:13px;color:var(--mut2,#c4b8d8)}
.m2progRow{gap:10px!important}
.m2progNome{display:flex;align-items:center;gap:8px;flex:1;min-width:0;text-align:left}
.m2progBar{flex:1;min-width:40px;height:8px;border-radius:99px;background:#ffffff14;overflow:hidden}
.m2progBar i{display:block;height:100%;background:linear-gradient(90deg,#ff2e88,#ff8a3d)}
.m2progFalta{display:flex;flex-direction:column;gap:2px;padding:2px 10px 10px 46px}
.m2progFalta[hidden]{display:none}
.m2progFalta button{display:flex;align-items:center;gap:6px;min-height:44px;padding:6px 10px;border:0;border-radius:10px;background:#ffffff06;color:var(--tx);font:inherit;font-size:14px;text-align:left;cursor:pointer}
.m2progFalta small{font-size:13px;color:var(--mut2,#c4b8d8);padding:4px 10px}
@media (max-width:999px){
 body.m2on #mapa2.on{position:fixed;left:0;right:0;top:var(--m2top,56px);bottom:var(--m2bot,64px);height:auto;min-height:0;z-index:20;background:#0d1021}
 body.m2on #mapa2 .m2stage{border-radius:0;border:0}
 body.m2on #capBar,body.m2on #subT,body.m2on #hfChip,body.m2on #nextFab{display:none!important}
}
@media (prefers-reduced-motion:reduce){.m2nextRing{animation:none}}
`;document.head.appendChild(css);
})();
