/* Boas-vindas: perguntas na primeira vez e um plano personalizado. Refaz em "⚙️". */
{
const R=window.R100,PTS=window.PONTOS;if(!R)throw new Error("p1.js precisa carregar antes");
const hx=s=>String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const css=document.createElement("style");css.textContent=`
#onb{position:fixed;inset:0;z-index:95;display:none;align-items:center;justify-content:center;padding:16px;overflow:hidden;
 background:radial-gradient(900px 600px at 85% -10%,#5a1046,transparent 60%),radial-gradient(800px 500px at -10% 110%,#0f3b4a,transparent 60%),#0b0710}
#onb.on{display:flex}
#onb .sun{position:absolute;width:520px;height:520px;border-radius:50%;left:50%;top:62%;transform:translateX(-50%);background:linear-gradient(180deg,#ffd35a,#ff8a3d 45%,#ff3d9a);opacity:.16;pointer-events:none;
 -webkit-mask:repeating-linear-gradient(180deg,#000 0 22px,transparent 22px 30px);mask:repeating-linear-gradient(180deg,#000 0 22px,transparent 22px 30px)}
#onb .palm{position:absolute;bottom:-10px;font-size:120px;opacity:.12;pointer-events:none}#onb .palm.l{left:-20px;transform:scaleX(-1)}#onb .palm.r{right:-20px}
#onb .ob{position:relative;width:min(540px,100%);background:linear-gradient(180deg,#1f1530ee,#160f1fee);backdrop-filter:blur(10px);border:1px solid #ff3d9a44;border-radius:20px;padding:22px;max-height:94vh;overflow:auto;
 box-shadow:0 0 0 1px #ffffff08,0 30px 80px #000a,0 0 60px #ff3d9a22;animation:obIn .35s cubic-bezier(.2,.8,.2,1)}
@keyframes obIn{from{opacity:0;transform:translateY(14px) scale(.98)}}
#onb .st{display:flex;gap:4px;margin-bottom:16px}#onb .st i{flex:1;height:4px;border-radius:2px;background:#2a1d3d;transition:.3s}#onb .st i.d{background:linear-gradient(90deg,var(--pk),var(--or));box-shadow:0 0 8px #ff3d9a88}
#onb .kick{font:600 12px Inter;letter-spacing:3px;color:var(--tl)}
#onb h2{margin:4px 0 6px;font:400 34px/1 'Bebas Neue',Impact,sans-serif;letter-spacing:.5px}
#onb .q{display:grid;gap:8px;margin:16px 0}#onb .q.g2{grid-template-columns:1fr 1fr}
#onb .op{display:flex;gap:12px;align-items:center;text-align:left;background:#2a1d3d;border:1px solid var(--ln);color:var(--tx);border-radius:14px;padding:13px;font:600 15px Inter;cursor:pointer;transition:transform .12s,border-color .2s,background .2s}
#onb .op:hover{transform:translateY(-1px);border-color:#ff3d9a88}#onb .op:active{transform:scale(.98)}
#onb .op small{display:block;font-weight:400;color:var(--mut);font-size:12px;margin-top:2px}
#onb .op.on{border-color:var(--pk);background:linear-gradient(135deg,#3a1430,#2a1d3d);box-shadow:0 0 0 1px var(--pk),0 0 18px #ff3d9a44}
#onb .op .e{font-size:24px;flex:none;width:36px;height:36px;display:grid;place-items:center;border-radius:10px;background:#0b071088}
#onb .op .ck{margin-left:auto;width:20px;height:20px;border-radius:6px;border:2px solid var(--ln);flex:none;display:grid;place-items:center;font-size:12px}#onb .op.on .ck{background:var(--pk);border-color:var(--pk);color:#160612}
#onb .nav{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:8px}
#onb input.nm{width:100%;background:#0b0710;border:1px solid var(--ln);color:var(--tx);border-radius:12px;padding:14px;font:600 18px Inter;margin:16px 0 4px}
#onb .logo2{font:400 64px/.9 'Bebas Neue',Impact;background:linear-gradient(90deg,var(--pk),var(--or) 55%,var(--gd));-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 0 18px #ff3d9a66)}
#onb .feat{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:16px 0}#onb .feat div{background:#0b071088;border:1px solid var(--ln);border-radius:12px;padding:10px;font-size:13px}#onb .feat b{display:block;font-size:20px}
#onb .stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:14px 0}#onb .stats div{background:#0b071088;border:1px solid var(--ln);border-radius:12px;padding:10px;text-align:center}#onb .stats b{display:block;font:400 30px 'Bebas Neue',Impact;color:var(--gd)}#onb .stats span{font-size:11px;color:var(--mut)}
#onb .badge{display:inline-flex;gap:8px;align-items:center;background:linear-gradient(90deg,#3a1430,#0f2f3b);border:1px solid var(--pk);border-radius:999px;padding:6px 14px;font:700 14px Inter;margin:8px 0}
#onb .step{display:flex;gap:12px;align-items:center;width:100%;text-align:left;background:#2a1d3d;border:1px solid var(--ln);color:var(--tx);border-radius:12px;padding:11px;margin:6px 0;font:600 14px Inter;cursor:pointer}#onb .step small{display:block;color:var(--mut);font-weight:400;font-size:12px}#onb .step .n{flex:none;width:28px;height:28px;border-radius:50%;background:linear-gradient(135deg,var(--pk),var(--or));color:#160612;display:grid;place-items:center;font-weight:800}
#onb .conf{position:fixed;inset:0;pointer-events:none;overflow:hidden}#onb .conf i{position:absolute;top:-10px;width:8px;height:14px;border-radius:2px;animation:fall 1.8s ease-in forwards}
@keyframes fall{to{transform:translateY(105vh) rotate(540deg);opacity:.2}}
#onb .land{text-align:left}#onb .land .brand{display:flex;align-items:center;gap:12px}#onb .land .brand img{width:52px;height:52px}
#onb .land .brand b{font:400 34px/1 'Bebas Neue',Impact,sans-serif;letter-spacing:.5px}#onb .land .brand small{display:block;font:600 11px Inter;letter-spacing:2.5px;color:var(--tl)}
#onb .land h1{font:400 42px/1.02 'Bebas Neue',Impact,sans-serif;margin:18px 0 8px;letter-spacing:.4px}
#onb .land h1 em{font-style:normal;background:linear-gradient(90deg,var(--pk),var(--or));-webkit-background-clip:text;background-clip:text;color:transparent}
#onb .land .sub{font-size:16px;line-height:1.45;color:#e8e2f2;margin:0 0 14px}
#onb .seals{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 16px}#onb .seals span{border:1px solid #22d3ee66;color:#a5f3fc;border-radius:999px;padding:7px 12px;font:600 13px Inter;background:#0d102188}
#onb .phone{border:1px solid #ffffff2a;border-radius:22px;padding:14px;background:linear-gradient(160deg,#141833,#0d1021 60%);margin:0 0 16px;box-shadow:inset 0 0 0 1px #ffffff10}
#onb .phone .pk{font:600 11px Inter;letter-spacing:2px;color:var(--tl)}#onb .phone .pt{font:400 26px/1.1 'Bebas Neue',Impact,sans-serif;margin:4px 0 10px}
#onb .phone .prow{display:flex;gap:10px;align-items:center;background:#ffffff0d;border:1px solid #ffffff14;border-radius:12px;padding:10px;margin:8px 0;font-size:14px}
#onb .phone .prow .n{flex:none;width:26px;height:26px;border-radius:50%;background:linear-gradient(135deg,var(--pk),var(--or));color:#160612;display:grid;place-items:center;font-weight:800}
#onb .phone .prow small{display:block;color:var(--mut);font-size:12px}
#onb .phone .bar{height:8px;border-radius:4px;background:#2a1d3d;overflow:hidden;margin:12px 0 6px}#onb .phone .bar i{display:block;height:100%;width:37%;background:linear-gradient(90deg,var(--pk),var(--or))}
#onb .bens{display:grid;gap:8px;margin:0 0 18px}#onb .bens div{background:#0b071088;border:1px solid var(--ln);border-radius:12px;padding:12px;font-size:14px;line-height:1.4}
#onb .bens b{display:block;font-size:15px;margin-bottom:2px}
#onb .cta{display:grid;gap:8px}#onb .cta button{min-height:52px;font-size:16px;border-radius:14px}
#onb button:focus-visible,#onb input:focus-visible{outline:3px solid var(--tl);outline-offset:2px}
#onb .fan{font-size:12px;color:var(--mut);text-align:center;margin:14px 0 0}
#onb .op{min-height:56px}
@media (prefers-reduced-motion:reduce){#onb .ob,#onb .conf i{animation:none}#onb .conf{display:none}}`;document.head.appendChild(css);

const Q=[
{k:"cap",t:"one",kick:"PASSO 1 DE 3 · ANTISPOILER",h:"Onde você está na história?",d:"O app esconde tudo que aparece depois disso. Sem spoiler.",g2:1,o:[["1","🌴","Começando agora","Capítulo 1"],["2","🏚️","Capítulo 2",""],["3","🌆","Capítulo 3",""],["4","✈️","Capítulo 4",""],["5","🏁","Capítulo 5","Reta final"],["6","🏆","Já zerei","Fechar o resto"]]},
{k:"time",t:"one",kick:"PASSO 2 DE 3 · TEMPO HOJE",h:"Quanto tempo você tem hoje?",d:"A rota de hoje é montada para caber na sua sessão.",g2:1,o:[["30","⏱️","30 min","Partida rápida"],["60","🕐","1 h",""],["120","🕰️","2 h",""],["0","♾️","Sem limite","Maratona"]]}];
const PERF={"100":["💯","Caçador de 100%"],money:["💰","Magnata de Leonida"],hunt:["🧩","Colecionador"],eggs:["🥚","Caçador de segredos"],story:["🎬","Turista da história"]};
let A=Object.assign({},S.onb||{}),i=-1;
const box=document.createElement("div");box.id="onb";box.setAttribute("role","dialog");box.setAttribute("aria-modal","true");box.setAttribute("aria-labelledby","onbT");document.body.appendChild(box);
const deco=`<div class="sun"></div><div class="palm l">🌴</div><div class="palm r">🌴</div>`;
const nav=(back,next,nextLbl)=>`<div class="nav"><button class="ghost" data-b="${back}">${back==="skip"?"Explorar por conta própria":"← Voltar"}</button><span class="mut" style="font-size:12px">passo ${i+1} de 3</span>${next?`<button class="go" data-b="next">${nextLbl||"Continuar →"}</button>`:"<span></span>"}</div>`;
const focus=()=>setTimeout(()=>{const f=box.querySelector(".op.on")||box.querySelector(".op")||box.querySelector("[data-b=next]");if(f)f.focus({preventScroll:true});box.scrollTo(0,0)},40);
function draw(){
 if(i<0){box.innerHTML=deco+`<div class="ob land"><div class="brand"><img src="logo.svg" alt=""><div><b>ROTA <span style="color:var(--pk)">100%</span></b><small>GUIA DE ROTA SEM SPOILER</small></div></div>
  <h1 id="onbT">Você não precisa de 8 mil pinos. Precisa saber <em>o que fazer agora</em>.</h1>
  <p class="sub">Guia de rota sem spoiler pro GTA VI, em português e grátis.</p>
  <div class="seals"><span>Grátis para sempre no essencial</span><span>Mapa offline</span><span>Sem cadastro</span></div>
  <div class="phone" aria-hidden="true"><div class="pk">HOJE · SEU CAPÍTULO</div><div class="pt">Seu próximo passo, sem spoiler</div>
  <div class="prow"><span class="n">1</span><span><b>Pegue o perdível antes de passar do ponto</b><small>O app avisa o que some no fim do capítulo</small></span></div>
  <div class="prow"><span class="n">2</span><span><b>Rota montada pro seu tempo</b><small>30 min, 1 h ou 2 h, do lado do console</small></span></div>
  <div class="bar"><i></i></div><small style="color:var(--mut)">Seu progresso até os 100%, sempre à vista</small></div>
  <div class="bens" id="onbBens"><div><b>🧭 Próximo passo no seu capítulo</b>Nada de mapa cheio de pino: a ordem certa do que fazer agora.</div>
  <div><b>⚠ Aviso de perdível</b>Você fica sabendo do que some para sempre antes de passar do ponto.</div>
  <div><b>💯 Progresso até 100%</b>Checklist, coleções e mapa contando juntos, sem cadastro.</div></div>
  <div class="cta"><button class="go" data-b="next">Começar grátis</button><button class="ghost" data-b="how">Ver como funciona</button><button class="ghost" data-b="skip">Explorar por conta própria</button></div>
  <p class="fan">App de fã, não oficial, sem vínculo com a Rockstar Games ou a Take-Two Interactive.</p></div>`;
  setTimeout(()=>{const f=box.querySelector('[data-b="next"]');if(f)f.focus({preventScroll:true});box.scrollTo(0,0)},40);return}
 if(i>=Q.length){done();return}
 const q=Q[i],nm=A.name?hx(A.name):"";
 const head=`<div class="ob"><div class="st">${Q.map((_,j)=>`<i class="${j<=i?"d":""}"></i>`).join("")}</div><div class="kick">${q.kick}</div><h2 id="onbT">${i===1&&nm?nm+", ":""}${q.h}</h2><div class="mut">${q.d}</div>`;
 if(q.t==="text"){box.innerHTML=deco+head+`<input class="nm" id="onbN" maxlength="24" placeholder="Seu nome ou apelido" value="${hx(A.name||"")}" autocomplete="nickname">${nav("skip",1)}</div>`;
  const inp=document.getElementById("onbN");setTimeout(()=>inp.focus(),40);inp.onkeydown=e=>{if(e.key==="Enter")next()};return}
 const sel=q.t==="multi"?new Set((A[q.k]||"").split("|").filter(Boolean)):null;
 box.innerHTML=deco+head+`<div class="q ${q.g2?"g2":""}">${q.o.map(([v,e,n,s])=>{const on=q.t==="multi"?sel.has(v):A[q.k]===v;return `<button class="op ${on?"on":""}" data-v="${v}" aria-pressed="${on}"><span class="e">${e}</span><span>${n}${s?`<small>${s}</small>`:""}</span>${q.t==="multi"?`<span class="ck">${on?"✓":""}</span>`:""}</button>`}).join("")}</div>${nav("back",q.t==="multi",q.t==="multi"?(sel.size?"Continuar →":"Pular →"):"")}</div>`;focus()}
function next(){const q=Q[i];if(q&&q.t==="text")A.name=(document.getElementById("onbN").value||"").trim().slice(0,24);i++;draw()}
box.addEventListener("click",e=>{const o=e.target.closest(".op"),b=e.target.closest("[data-b]"),s=e.target.closest("[data-step]");
 if(o){const q=Q[i];if(q.t==="multi"){const set=new Set((A[q.k]||"").split("|").filter(Boolean));set.has(o.dataset.v)?set.delete(o.dataset.v):set.add(o.dataset.v);A[q.k]=[...set].join("|");draw()}
  else{A[q.k]=o.dataset.v;box.querySelectorAll(".op").forEach(x=>x.classList.toggle("on",x===o));setTimeout(()=>{i++;draw()},200)}}
 if(b){const a=b.dataset.b;if(a==="next")next();else if(a==="back"){i--;draw()}else if(a==="how"){const t=document.getElementById("onbBens");if(t){t.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});t.setAttribute("tabindex","-1");t.focus({preventScroll:true})}}else if(a==="skip"){S.onbDone=1;save();box.classList.remove("on")}else if(a==="route"){S.onbGo="hoje";S.onbRoute=S.hT||60;save();location.reload()}else if(a==="close"){box.classList.remove("on");location.reload()}}
 if(s){const[kind,val]=s.dataset.step.split(":");S.onbGo=kind==="v"?val:"";S.onbOpen=kind==="p"?val:"";save();location.reload()}});
box.addEventListener("keydown",e=>{if(e.key==="Escape"){S.onbDone=1;save();box.classList.remove("on")}});

function done(){
 const prev=S.onb||{};A=Object.assign({},prev,A);S.onb=A;S.onbDone=1;
 const cap=+(A.cap||S.cap||1);S.cap=cap;
 const mins=A.time==="0"?120:(+A.time||60);S.hT=mins;
 if(A.spoil!=null){S.spAll=A.spoil==="2"?1:0;S.fLvl=["destino","pista","resposta"][+A.spoil]}
 else if(S.spAll==null)S.spAll=0;
 save();
 const vis=p=>S.spAll||p.cap<=cap,open=PTS.filter(p=>vis(p)&&!R.isDone(p));
 const miss=open.filter(p=>p.perdivel&&p.prazo>=cap&&p.cap<=cap);
 const first=(miss.length?miss:open).filter(p=>p.x!=null).sort((a,b)=>a.cap-b.cap)[0]||open[0];
 const tLbl=A.time==="0"?"sem limite":(mins===60?"1 h":mins===120?"2 h":mins+" min");
 box.innerHTML=deco+`<div class="ob"><div class="st"><i class="d"></i><i class="d"></i><i class="d"></i></div>
 <div class="kick">PASSO 3 DE 3 · SUA ROTA DE HOJE</div><h2 id="onbT">Rota pronta${cap>=6?" para fechar o resto":" para o Capítulo "+cap}</h2>
 <p class="mut" style="font-size:14px;line-height:1.5">Tempo de hoje: <b style="color:var(--tx)">${tLbl}</b> · ${S.spAll?"spoilers liberados":"sem spoilers do que você ainda não jogou"}.</p>
 <div class="stats"><div><b>${open.length.toLocaleString("pt-BR")}</b><span>itens liberados</span></div><div><b style="color:${miss.length?"#ff8a8a":"var(--tl)"}">${miss.length}</b><span>perdíveis agora</span></div><div><b>${tLbl}</b><span>de rota hoje</span></div></div>
 ${first?`<div style="font:600 13px Inter;letter-spacing:2px;color:var(--tl);margin-top:12px">COMECE POR AQUI</div>
 <button class="step" data-step="p:${first.id}"><span class="n">1</span><span>${(R.CATS[first.cat]||["📍"])[0]} ${hx(first.nome)}${first.perdivel?" · ⚠ perdível":""}<small>${hx(first.bairro||"")} · toque para ver a ficha</small></span></button>`:""}
 ${miss.length?`<p class="mut" style="font-size:13px">⚠ ${miss.length} ${miss.length===1?"item some":"itens somem"} no fim deste capítulo. A rota coloca ${miss.length===1?"ele":"eles"} na frente.</p>`:""}
 <div class="cta" style="margin-top:16px"><button class="go" data-b="route">Entrar e montar minha rota</button><button class="ghost" data-b="close">Entrar no app</button><button class="ghost" data-b="skip">Explorar por conta própria</button></div>
 <div class="nav"><button class="ghost" data-b="back">← Voltar</button><span class="mut" style="font-size:12px">Dá para refazer no ⚙️ quando quiser.</span><span></span></div></div>`;
 i=Q.length-1;box.scrollTo(0,0);setTimeout(()=>{const g=box.querySelector('[data-b="route"]');if(g)g.focus({preventScroll:true})},40);
}
window.R100.onboard=()=>{i=-1;A=Object.assign({},S.onb||{});box.classList.add("on");draw()};
const bar=document.getElementById("capBar");const b=document.createElement("button");b.className="tool";b.type="button";b.textContent="⚙️";b.title="Personalizar";b.setAttribute("aria-label","Personalizar o app");b.onclick=window.R100.onboard;bar.appendChild(b);
if(S.onb&&S.onb.name){const g=document.createElement("span");g.style.cssText="font-size:13px;color:var(--mut);width:100%";const h=new Date().getHours();g.textContent=(h<12?"Bom dia":h<18?"Boa tarde":"Boa noite")+", "+S.onb.name+" 👋";bar.prepend(g)}
if(S.onbGo||S.onbOpen||S.onbRoute){const v=S.onbGo,p=S.onbOpen,rt=S.onbRoute;delete S.onbGo;delete S.onbOpen;delete S.onbRoute;save();setTimeout(()=>{if(v){const x=document.querySelector(`#side nav button[data-v="${v}"]`);if(x)x.click()}if(rt){const t=document.querySelector(`#hT [data-t="${rt}"]`);if(t)t.click();const g=document.getElementById("hGo");if(g)g.click()}if(p){const pt=R.byId(p);if(pt)R.ficha(pt)}},80)}
const used=["c","t","m","r","ch","tr","done","saved","route","pins","notes"].some(k=>S[k]&&(Array.isArray(S[k])?S[k].length:Object.keys(S[k]).length))||S.cap>1||S.sync||S.me;
const deep=!!location.hash&&location.hash!=="#home"&&location.hash!=="#inicio"&&location.hash!=="#hoje";
if(!S.onbDone&&!S.onb){if(used){S.onbDone=1;save()}else if(!deep)setTimeout(window.R100.onboard,300)}
}
