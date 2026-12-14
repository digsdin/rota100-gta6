/* Mapa dinâmico: zoom (roda, pinça, duplo toque, botões), arrastar, e blocos de imagem carregados só onde você está olhando.
   Base: YANIS v18 / GTADB.ORG (CC BY 4.0). Blocos em mapa/t/<nível>/<i>_<j>.webp; blocos só de mar não existem (usa a cor da água). */
(()=>{
let IDX=null;fetch("mapa/t/index.json").then(r=>r.ok?r.json():null).then(j=>{IDX=j;document.querySelectorAll("svg[data-mz]").forEach(s=>s._mz&&s._mz.tiles())}).catch(()=>{});
const ic=n=>window.icon?icon(n):"";
const NS="http://www.w3.org/2000/svg",MIN_W=60;
function attach(svg){
 if(svg._mz)return;svg.dataset.mz="1";
 const wrap=document.createElement("div");wrap.className="mzWrap";svg.parentNode.insertBefore(wrap,svg);wrap.appendChild(svg);
 const ui=document.createElement("div");ui.className="mzUi";
 ui.innerHTML=`<button type="button" data-z="in" aria-label="Aproximar">${ic("zoom-in")||"+"}</button><button type="button" data-z="out" aria-label="Afastar">${ic("zoom-out")||"−"}</button><button type="button" data-z="reset" aria-label="Ver o mapa todo">${ic("maximize-2")||"⟲"}</button>`;
 wrap.appendChild(ui);
 let v={x:0,y:0,w:1000};
 /* telas que não são quadradas (mapa em tela cheia): a altura do recorte acompanha a proporção da tela */
 const AR=()=>{const r=svg.getBoundingClientRect();return r.width&&r.height?r.height/r.width:1};
 const WMAX=()=>Math.max(1000,1000/AR());const H=w=>w*AR();
 const clamp=()=>{v.w=Math.max(MIN_W,Math.min(WMAX(),v.w));const h=H(v.w);
  /* data-pad-b: folga embaixo (unidades do mapa) para um pino na borda sul não ficar atrás de um card por cima do mapa */
  const pb=+(svg.dataset.padB||0);v.x=v.w>=1000?(1000-v.w)/2:Math.max(0,Math.min(1000-v.w,v.x));v.y=h>=1000+pb?(1000-h)/2:Math.max(0,Math.min(1000-h+pb,v.y))};
 const zoomed=()=>v.w<Math.min(1000,WMAX())-1||H(v.w)<999&&v.w<WMAX()-1;
 /* pinos e rótulos mantêm o tamanho na tela; só o círculo de raio (distância real) acompanha o zoom */
 const fit=()=>{const k=Math.max(v.w/1000,.22),kt=Math.sqrt(v.w/1000);
  svg.querySelectorAll("circle").forEach(c=>{if(c.closest("g.mzT,g.m2L,g.exP,g.uPins"))return;const f=(c.getAttribute("fill")||"").toLowerCase();if(f.endsWith("22")&&c.getAttribute("stroke-dasharray"))return;
   if(!c.dataset.r0)c.dataset.r0=c.getAttribute("r");c.setAttribute("r",(+c.dataset.r0*k).toFixed(2))});
  svg.querySelectorAll("text").forEach(t=>{if(t.closest("g.m2L"))return;if(!t.dataset.f0){const fs=parseFloat(getComputedStyle(t).fontSize)||14;t.dataset.f0=fs}t.style.fontSize=(+t.dataset.f0*kt)+"px"})};
 const apply=()=>{clamp();svg.setAttribute("viewBox",`${v.x.toFixed(2)} ${v.y.toFixed(2)} ${v.w.toFixed(2)} ${H(v.w).toFixed(2)}`);
  wrap.classList.toggle("zoomed",zoomed());svg.style.setProperty("--mzk",(1000/v.w).toFixed(3));fit();tiles()};
 const pt=(cx,cy)=>{const r=svg.getBoundingClientRect();return{x:v.x+(cx-r.left)/r.width*v.w,y:v.y+(cy-r.top)/r.height*H(v.w)}};
 const zoomAt=(cx,cy,f)=>{const p=pt(cx,cy),r=svg.getBoundingClientRect();const nw=Math.max(MIN_W,Math.min(WMAX(),v.w/f));
  v.x=p.x-(cx-r.left)/r.width*nw;v.y=p.y-(cy-r.top)/r.height*H(nw);v.w=nw;apply()};
 /* blocos: nível pelo zoom e pela densidade de pixels da tela; só os que cruzam a área visível */
 function tiles(){
  let g=svg.querySelector("g.mzT");
  if(!g){g=document.createElementNS(NS,"g");g.setAttribute("class","mzT");const base=svg.querySelector("image");if(base)base.after(g);else svg.prepend(g)}
  if(!IDX)return;
  const r=svg.getBoundingClientRect();if(!r.width)return;
  const need=r.width*(window.devicePixelRatio||1)*1000/v.w;  /* pixels de imagem por 1000 unidades */
  let L=0;IDX.niveis.forEach((s,i)=>{if(s<=need*1.25)L=i});
  if(L===0){g.innerHTML="";return}
  const s=IDX.niveis[L],n=s/IDX.bloco,u=1000/n,ok=new Set(IDX.existe[L]);
  const i0=Math.max(0,Math.floor(v.x/u)),i1=Math.min(n-1,Math.floor((v.x+v.w)/u)),j0=Math.max(0,Math.floor(v.y/u)),j1=Math.min(n-1,Math.floor((v.y+H(v.w))/u));
  const want=new Set();
  for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++)want.add(`${i}_${j}`);
  [...g.children].forEach(c=>{if(c.dataset.l!=L||!want.has(c.dataset.k))c.remove()});
  const have=new Set([...g.children].map(c=>c.dataset.k));
  want.forEach(k=>{if(have.has(k))return;const[i,j]=k.split("_").map(Number);
   if(!ok.has(k)){const rc=document.createElementNS(NS,"rect");rc.setAttribute("x",i*u);rc.setAttribute("y",j*u);rc.setAttribute("width",u+.5);rc.setAttribute("height",u+.5);rc.setAttribute("fill",IDX.agua);rc.dataset.k=k;rc.dataset.l=L;g.appendChild(rc);return}
   const im=document.createElementNS(NS,"image");im.setAttribute("href",`mapa/t/${L}/${k}.webp`);im.setAttribute("x",i*u);im.setAttribute("y",j*u);im.setAttribute("width",u+.4);im.setAttribute("height",u+.4);
   im.setAttribute("preserveAspectRatio","none");im.dataset.k=k;im.dataset.l=L;im.style.opacity=0;im.addEventListener("load",()=>{im.style.opacity=1},{once:true});g.appendChild(im)})}
 /* o desenho do mapa é refeito pelas telas: recoloca a camada de blocos */
 new MutationObserver(()=>{if(!svg.querySelector("g.mzT")){fit();tiles()}}).observe(svg,{childList:true});
 ui.addEventListener("click",e=>{const b=e.target.closest("[data-z]");if(!b)return;e.stopPropagation();const r=svg.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
  if(b.dataset.z==="in")zoomAt(cx,cy,1.8);if(b.dataset.z==="out")zoomAt(cx,cy,1/1.8);if(b.dataset.z==="reset"){v={x:0,y:0,w:WMAX()};apply()}});
 svg.addEventListener("wheel",e=>{if(!e.ctrlKey&&!zoomed()&&e.deltaY>0)return;e.preventDefault();zoomAt(e.clientX,e.clientY,e.deltaY<0?1.25:0.8)},{passive:false});
 /* arrastar e pinça */
 const ps=new Map();let start=null,moved=false,lastTap=0;
 svg.addEventListener("pointerdown",e=>{ps.set(e.pointerId,{x:e.clientX,y:e.clientY});moved=false;
  if(ps.size===1)start={x:e.clientX,y:e.clientY,v:{...v},z:zoomed()};
  if(ps.size===2){const [a,b]=[...ps.values()];start={d:Math.hypot(a.x-b.x,a.y-b.y),cx:(a.x+b.x)/2,cy:(a.y+b.y)/2,v:{...v}}}});
 svg.addEventListener("pointermove",e=>{if(!ps.has(e.pointerId)||!start)return;ps.set(e.pointerId,{x:e.clientX,y:e.clientY});
  const r=svg.getBoundingClientRect();
  if(ps.size===1&&start.v&&start.d===undefined){const dx=e.clientX-start.x,dy=e.clientY-start.y;if(Math.hypot(dx,dy)>6)moved=true;
   if(moved&&start.z){try{svg.setPointerCapture(e.pointerId)}catch(x){}v.x=start.v.x-dx/r.width*start.v.w;v.y=start.v.y-dy/r.height*H(start.v.w);apply()}
   else if(moved&&e.pointerType==="touch"){window.scrollBy(0,-(e.clientY-(start.ly??start.y)));}
   start.ly=e.clientY}
  if(ps.size===2&&start.d){moved=true;const [a,b]=[...ps.values()];const d=Math.hypot(a.x-b.x,a.y-b.y);const f=d/start.d;
   const nw=Math.max(MIN_W,Math.min(WMAX(),start.v.w/f));const px=start.v.x+(start.cx-r.left)/r.width*start.v.w,py=start.v.y+(start.cy-r.top)/r.height*H(start.v.w);
   const cx=(a.x+b.x)/2,cy=(a.y+b.y)/2;v.w=nw;v.x=px-(cx-r.left)/r.width*nw;v.y=py-(cy-r.top)/r.height*H(nw);apply()}});
 const end=e=>{ps.delete(e.pointerId);if(ps.size===0)start=null;else if(ps.size===1){const [a]=[...ps.values()];start={x:a.x,y:a.y,v:{...v},z:zoomed()}}};
 svg.addEventListener("pointerup",e=>{if(!moved&&e.pointerType!=="mouse"){const now=Date.now();if(now-lastTap<300){zoomAt(e.clientX,e.clientY,2);moved=true}lastTap=now}end(e)});
 svg.addEventListener("pointercancel",end);
 svg.addEventListener("touchmove",e=>{if(e.touches.length>1||zoomed())e.preventDefault()},{passive:false});
 ["gesturestart","gesturechange"].forEach(t=>svg.addEventListener(t,e=>e.preventDefault(),{passive:false}));
 svg.addEventListener("dblclick",e=>{e.preventDefault();zoomAt(e.clientX,e.clientY,2)});
 /* um arraste ou pinça não vira "toque no mapa" */
 svg.addEventListener("click",e=>{if(moved){e.stopImmediatePropagation();e.preventDefault();moved=false}},true);
 addEventListener("resize",()=>apply());
 svg._mz={tiles,reset:()=>{v={x:0,y:0,w:WMAX()};apply()},focus:(x,y,w)=>{v.w=w||260;v.x=x-v.w/2;v.y=y-H(v.w)/2;apply()},refit:()=>apply()};v.w=WMAX();apply();
}
const scan=()=>document.querySelectorAll("#pM,#hM,#calor svg,#m2svg,#ppM").forEach(s=>{if(s.getAttribute("viewBox")==="0 0 1000 1000"||s.dataset.mz)attach(s)});
window.mzAttach=attach;scan();new MutationObserver(()=>{if(!scan.t)scan.t=setTimeout(()=>{scan.t=0;scan()},200)}) /* limita a frequência sem nunca adiar para sempre */.observe(document.querySelector("main"),{childList:true,subtree:true});
/* escolher o bairro na lista centraliza o mapa nele */
document.addEventListener("change",e=>{if(e.target.id!=="o5bzSel")return;setTimeout(()=>{const m=document.getElementById("pM");if(m&&m._mz&&S.me)m._mz.focus(S.me.x,S.me.y,260)},60)});
/* ao abrir uma aba com mapa, carrega os blocos no tamanho certo */
document.addEventListener("click",e=>{if(e.target.closest("nav button[data-v],.g9,#subT button"))setTimeout(()=>document.querySelectorAll("svg[data-mz]").forEach(s=>s._mz&&s._mz.tiles()),120)});
const st=document.createElement("style");st.textContent=`
.mzWrap{position:relative}
.mzWrap svg{touch-action:none;cursor:grab;user-select:none;-webkit-user-select:none}
.mzWrap.zoomed svg{touch-action:none}
.mzWrap svg:active{cursor:grabbing}
.mzWrap svg g.mzT image{transition:opacity .2s}
.mzUi{position:absolute;right:10px;top:10px;display:flex;flex-direction:column;gap:6px;z-index:2}
.mzUi button{width:44px;height:44px;border-radius:12px;border:1px solid #ffffff2e;background:#0b0710d9;color:#fff;font-size:20px;display:grid;place-items:center;cursor:pointer;backdrop-filter:blur(6px)}
.mzUi button svg.ic{width:20px!important;height:20px!important}
/* com zoom, pinos e textos não crescem junto */
.mzWrap svg circle,.mzWrap svg text,.mzWrap svg line,.mzWrap svg path{vector-effect:non-scaling-stroke}
@media (prefers-reduced-motion:reduce){.mzWrap svg g.mzT image{transition:none}}
`;document.head.appendChild(st);
})();
