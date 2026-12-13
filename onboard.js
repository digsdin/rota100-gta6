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
@media (prefers-reduced-motion:reduce){#onb .ob,#onb .conf i{animation:none}#onb .conf{display:none}}`;document.head.appendChild(css);

const Q=[
{k:"name",t:"text",kick:"PRIMEIRO",h:"Como a gente te chama?",d:"Só para o app falar com você. Fica salvo neste aparelho."},
{k:"cap",t:"one",kick:"ANTISPOILER",h:"Onde você está na história?",d:"O app esconde tudo que aparece depois disso.",g2:1,o:[["1","🌴","Capítulo 1","Começando"],["2","🏚️","Capítulo 2","Port Gellhorn"],["3","🌆","Capítulo 3","Vice City"],["4","✈️","Capítulo 4",""],["5","🏁","Capítulo 5","Reta final"],["6","🏆","Já zerei","Fechar o resto"]]},
{k:"goal",t:"one",kick:"OBJETIVO",h:"O que você quer do jogo?",d:"Define o que o app mostra primeiro.",o:[["100","💯","100% e platina","Quero tudo, nada pode escapar"],["money","💰","Ficar rico","Cofres, bancos e grana fácil"],["hunt","🧩","Colecionar","Cartas, flamingos, relógios"],["eggs","🥚","Segredos","Easter eggs para gravar ou fazer live"],["story","🎬","Curtir a história","Sem me perder em coleta"]]},
{k:"like",t:"multi",kick:"INTERESSES",h:"Do que você mais curte?",d:"Escolha quantos quiser. Vira filtro da Rota de hoje e do Descobrir.",g2:1,o:[["cd,tk","🃏","Cartas"],["fl","🦩","Flamingos"],["wt","⌚","Relógios"],["tw","🔫","Armas"],["go,bn,pd","🦹","Assaltos"],["la","🐊","Caça"],["rc","🏎️","Carros raros"],["uw,ks","🌊","Mergulho"],["te","🥚","Easter eggs"],["wk","📸","WAiNK"]]},
{k:"exp",t:"one",kick:"EXPERIÊNCIA",h:"Você já jogou outros GTA?",d:"Ajusta o quanto o app explica.",o:[["new","🐣","É meu primeiro","Me explica o básico"],["mid","🎮","Joguei alguns",""],["vet","👑","Veterano","Vai direto ao ponto"]]},
{k:"spoil",t:"one",kick:"SPOILERS",h:"Quanto você quer saber de cada item?",d:"É o que a ficha mostra quando você abre.",o:[["0","🙈","Só o destino","Eu descubro o resto"],["1","💡","Uma pista","Um empurrãozinho"],["2","📖","Tudo","Resposta completa e itens futuros"]]},
{k:"time",t:"one",kick:"TEMPO",h:"Quanto tempo você joga por vez?",d:"Para a Rota de hoje caber na sua sessão.",o:[["20","⏱️","Uns 20 min","Partida rápida"],["40","🕐","Uns 40 min",""],["90","🕰️","1h30 ou mais","Maratona"]]},
{k:"style",t:"one",kick:"ESTILO",h:"Como você resolve as coisas?",d:"Conta para o final do jogo (sem spoiler).",o:[["pro","🕶️","Tático","Nocauteio, evito matar"],["chaos","💥","Caos","Saio atirando"],["?","🤷","Depende do dia",""]]}];
const PERF={"100":["💯","Caçador de 100%"],money:["💰","Magnata de Leonida"],hunt:["🧩","Colecionador"],eggs:["🥚","Caçador de segredos"],story:["🎬","Turista da história"]};
let A=Object.assign({},S.onb||{}),i=-1;
const box=document.createElement("div");box.id="onb";box.setAttribute("role","dialog");box.setAttribute("aria-modal","true");box.setAttribute("aria-labelledby","onbT");document.body.appendChild(box);
const deco=`<div class="sun"></div><div class="palm l">🌴</div><div class="palm r">🌴</div>`;
const nav=(back,next,nextLbl)=>`<div class="nav"><button class="ghost" data-b="${back}">${back==="skip"?"Pular tudo":"← Voltar"}</button><span class="mut" style="font-size:12px">${i+1} de ${Q.length}</span>${next?`<button class="go" data-b="next">${nextLbl||"Continuar →"}</button>`:"<span></span>"}</div>`;
const focus=()=>setTimeout(()=>{const f=box.querySelector(".op.on")||box.querySelector(".op")||box.querySelector("[data-b=next]");if(f)f.focus({preventScroll:true});box.scrollTo(0,0)},40);
function draw(){
 if(i<0){box.innerHTML=deco+`<div class="ob" style="text-align:center"><div class="kick">GTA VI · LEONIDA</div><div class="logo2" id="onbT">ROTA 100%</div>
  <p style="margin:12px 0 0">Seu guia para fazer tudo em Leonida, do seu jeito.</p>
  <div class="feat"><div><b>${PTS.length.toLocaleString("pt-BR")}</b>pontos com local</div><div><b>🙈</b>sem spoiler do que você não jogou</div><div><b>⚠</b>aviso do que some para sempre</div><div><b>☁️</b>progresso no celular e no PC</div></div>
  <p class="mut" style="font-size:13px">${Q.length} perguntas rápidas para montar o seu plano.</p>
  <div class="nav" style="justify-content:center;flex-direction:column"><button class="go" data-b="next" style="font-size:16px;padding:12px 28px">Montar meu plano</button><button class="ghost" data-b="skip">Agora não</button></div></div>`;focus();return}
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
 if(b){const a=b.dataset.b;if(a==="next")next();else if(a==="back"){i--;draw()}else if(a==="skip"){S.onbDone=1;save();box.classList.remove("on")}else if(a==="close"){box.classList.remove("on");location.reload()}}
 if(s){const[kind,val]=s.dataset.step.split(":");S.onbGo=kind==="v"?val:"";S.onbOpen=kind==="p"?val:"";save();location.reload()}});
box.addEventListener("keydown",e=>{if(e.key==="Escape"){S.onbDone=1;save();box.classList.remove("on")}});

function done(){
 S.onb=A;S.onbDone=1;const cap=+(A.cap||1);S.cap=cap;
 if(A.spoil!=null){S.spAll=A.spoil==="2"?1:0;S.fLvl=["destino","pista","resposta"][+A.spoil]}
 if(A.time)S.hT=+A.time;
 const likes=(A.like||"").split("|").filter(Boolean).flatMap(x=>x.split(","));S.rCats=likes;S.likes=likes;S.exp=A.exp||"mid";save();
 const vis=p=>S.spAll||p.cap<=cap,open=PTS.filter(p=>vis(p)&&!R.isDone(p)),miss=open.filter(p=>p.perdivel&&p.prazo>=cap&&p.cap<=cap),mine=likes.length?open.filter(p=>likes.includes(p.cat)):open;
 const pf=PERF[A.goal]||PERF.story,nm=A.name?hx(A.name):"";
 const steps=[];
 if(miss.length)steps.push(["v:ordem","⚠",`Pegue os ${miss.length} perdíveis do seu capítulo`,"Somem para sempre quando o capítulo acaba"]);
 steps.push({"100":["v:ordem","⏱️","Siga o Tudo em ordem","Já vem na ordem certa da história"],money:["v:guias","💰","Leia o guia de dinheiro","Onde fazer grana em cada capítulo"],hunt:["v:hoje","🗺️",`Faça uma rota de ${S.hT||40} min de colecionáveis`,"Paradas numeradas no mapa"],eggs:["v:descobrir","✨","Abra o Descobrir","Easter eggs e armas aparecem mais"],story:["v:inicio","🚀","Siga o Início perfeito","Grana e armas boas sem atrapalhar a história"]}[A.goal]||["v:inicio","🚀","Siga o Início perfeito",""]);
 const first=mine.filter(p=>p.x!=null).sort((a,b)=>(b.perdivel-a.perdivel)||a.cap-b.cap)[0];if(first)steps.push(["p:"+first.id,(R.CATS[first.cat]||["📍"])[0],`Primeiro alvo: ${hx(first.nome)}`,`${hx(first.bairro||"")} · toque para ver a ficha`]);
 if(A.exp==="new")steps.push(["v:guias","🚓","Leia o guia de polícia","Como fugir e não perder dinheiro"]);
 steps.push(["v:novidades","☁️","Ligue a sincronia (☁️ no topo)","Para continuar do celular para o PC"]);
 const tip=A.style==="pro"?"🕶️ Jogar tático ajuda no melhor final. Os detalhes estão na aba 🎬 Finais (tem spoiler).":A.style==="chaos"?"💥 Antes de sair atirando, veja a aba 🎬 Finais: o estilo conta para o melhor final (tem spoiler).":"";
 const cols=["#ff3d9a","#ff8a3d","#ffd35a","#22e3cf","#8a5cff"];
 box.innerHTML=deco+`<div class="conf">${Array.from({length:36},(_,k)=>`<i style="left:${Math.random()*100}%;background:${cols[k%5]};animation-delay:${(Math.random()*.6).toFixed(2)}s"></i>`).join("")}</div>
 <div class="ob"><div class="kick">SEU PLANO</div><h2 id="onbT">${nm?nm+", tudo pronto":"Tudo pronto"}</h2><div class="badge">${pf[0]} ${pf[1]}</div>
 <div class="stats"><div><b>${open.length.toLocaleString("pt-BR")}</b><span>itens liberados</span></div><div><b style="color:${miss.length?"#ff8a8a":"var(--tl)"}">${miss.length}</b><span>perdíveis agora</span></div><div><b>${(likes.length?mine.length:open.length).toLocaleString("pt-BR")}</b><span>${likes.length?"do que você curte":"para coletar"}</span></div></div>
 <p class="mut" style="font-size:13px;margin:0 0 6px">${cap>=6?"Depois da história":"Capítulo "+cap} · ${S.spAll?"spoilers liberados":"sem spoilers"} · ficha mostra ${["só o destino","uma pista","tudo"][+(A.spoil||0)]} · rotas de ${S.hT||40} min</p>
 <div style="font:600 13px Inter;letter-spacing:2px;color:var(--tl);margin-top:12px">POR ONDE COMEÇAR</div>
 ${steps.slice(0,4).map((s,k)=>`<button class="step" data-step="${s[0]}"><span class="n">${k+1}</span><span>${s[1]} ${s[2]}<small>${s[3]}</small></span></button>`).join("")}
 ${tip?`<p class="mut" style="font-size:13px">${tip}</p>`:""}
 <div class="nav"><button class="ghost" data-b="back">← Revisar</button><button class="go" data-b="close">Ir para o app</button></div>
 <p class="mut" style="font-size:12px;text-align:center">Dá para refazer quando quiser no ⚙️.</p></div>`;
 setTimeout(()=>{const c=box.querySelector(".conf");if(c)c.remove()},2600);i=Q.length-1;box.scrollTo(0,0);const gb=box.querySelector('[data-b="close"]');if(gb)gb.focus({preventScroll:true});
}
window.R100.onboard=()=>{i=-1;A=Object.assign({},S.onb||{});box.classList.add("on");draw()};
const bar=document.getElementById("capBar");const b=document.createElement("button");b.className="tool";b.type="button";b.textContent="⚙️";b.title="Personalizar";b.setAttribute("aria-label","Personalizar o app");b.onclick=window.R100.onboard;bar.appendChild(b);
if(S.onb&&S.onb.name){const g=document.createElement("span");g.style.cssText="font-size:13px;color:var(--mut);width:100%";const h=new Date().getHours();g.textContent=(h<12?"Bom dia":h<18?"Boa tarde":"Boa noite")+", "+S.onb.name+" 👋";bar.prepend(g)}
if(S.onbGo||S.onbOpen){const v=S.onbGo,p=S.onbOpen;delete S.onbGo;delete S.onbOpen;save();setTimeout(()=>{if(v){const x=document.querySelector(`#side nav button[data-v="${v}"]`);if(x)x.click()}if(p){const pt=R.byId(p);if(pt)R.ficha(pt)}},60)}
const used=Object.keys(S.c||{}).length||Object.keys(S.t||{}).length;
if(!S.onbDone&&!S.onb){if(used){S.onbDone=1;save()}else setTimeout(window.R100.onboard,300)}
}
