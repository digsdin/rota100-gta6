/* Primeira vez: perguntas rápidas para personalizar o app. Dá para refazer em "⚙️ Personalizar". */
{
const R=window.R100;if(!R)throw new Error("p1.js precisa carregar antes");
const css=document.createElement("style");css.textContent=`
#onb{position:fixed;inset:0;z-index:95;background:radial-gradient(800px 500px at 80% 0,#3b0f3a,transparent),#0b0710f5;display:none;align-items:center;justify-content:center;padding:16px}#onb.on{display:flex}
#onb .ob{width:min(520px,100%);background:linear-gradient(180deg,#1f1530,#160f1f);border:1px solid var(--ln);border-radius:18px;padding:20px;max-height:92vh;overflow:auto}
#onb .st{display:flex;gap:4px;margin-bottom:14px}#onb .st i{flex:1;height:4px;border-radius:2px;background:#2a1d3d}#onb .st i.d{background:linear-gradient(90deg,var(--pk),var(--or))}
#onb h2{margin:0 0 4px;font-size:28px}#onb .q{display:grid;gap:8px;margin:14px 0}
#onb .op{display:flex;gap:10px;align-items:center;text-align:left;background:#2a1d3d;border:1px solid var(--ln);color:var(--tx);border-radius:12px;padding:12px;font:600 15px Inter;cursor:pointer}
#onb .op small{display:block;font-weight:400;color:var(--mut);font-size:12px;margin-top:2px}#onb .op.on{border-color:var(--pk);background:#3a1430;box-shadow:0 0 0 1px var(--pk)}
#onb .op .e{font-size:22px;flex:none}#onb .nav{display:flex;justify-content:space-between;gap:8px;margin-top:6px}`;document.head.appendChild(css);

const Q=[
{k:"cap",t:"Em que ponto você está no jogo?",d:"Para esconder spoilers do que ainda não chegou.",o:[["1","🌴","Capítulo 1","Começando agora"],["2","🏚️","Capítulo 2","Port Gellhorn"],["3","🌆","Capítulo 3","Cheguei em Vice City"],["4","✈️","Capítulo 4",""],["5","🏁","Capítulo 5",""],["6","🏆","Já zerei","Quero fechar o resto"]]},
{k:"goal",t:"Qual é o seu objetivo?",d:"O app destaca o que importa para isso.",o:[["100","💯","100% e platina","Quero tudo"],["money","💰","Ficar rico","Grana e assaltos"],["story","🎬","Curtir a história","Sem me perder em coleta"],["hunt","🧩","Colecionáveis","Cartas, flamingos, relógios"],["eggs","🥚","Segredos e easter eggs","Para gravar ou fazer live"]]},
{k:"spoil",t:"Como você lida com spoilers?",d:"Vale para as fichas e para o que aparece na tela.",o:[["0","🙈","Esconda tudo","Mostre só o destino"],["1","💡","Uma pista","Me dê uma dica"],["2","📖","Pode mostrar tudo","Resposta completa e itens de capítulos à frente"]]},
{k:"time",t:"Quanto tempo você costuma jogar por vez?",d:"Para montar a Rota de hoje.",o:[["20","⏱️","Uns 20 minutos",""],["40","🕐","Uns 40 minutos",""],["90","🕰️","Uma hora e meia ou mais",""]]},
{k:"style",t:"Como você joga?",d:"O melhor final depende disso (sem spoiler).",o:[["pro","🕶️","Mais tático","Prefiro nocautear a matar"],["chaos","💥","Caos total","Saio atirando"],["?","🤷","Ainda não sei",""]]}];
const A=Object.assign({},S.onb||{});let i=0;
const box=document.createElement("div");box.id="onb";box.setAttribute("role","dialog");box.setAttribute("aria-modal","true");box.setAttribute("aria-labelledby","onbT");document.body.appendChild(box);
function draw(){
 if(i>=Q.length){done();return}
 const q=Q[i];
 box.innerHTML=`<div class="ob"><div class="st">${Q.map((_,j)=>`<i class="${j<=i?"d":""}"></i>`).join("")}</div>
 ${i===0?`<div class="mut" style="font-size:13px;letter-spacing:2px;color:var(--tl)">BEM-VINDO AO ROTA 100%</div>`:""}
 <h2 id="onbT">${q.t}</h2><div class="mut">${q.d}</div>
 <div class="q">${q.o.map(([v,e,n,s])=>`<button class="op ${A[q.k]===v?"on":""}" data-v="${v}"><span class="e">${e}</span><span>${n}${s?`<small>${s}</small>`:""}</span></button>`).join("")}</div>
 <div class="nav"><button class="ghost" data-b="${i?"back":"skip"}">${i?"← Voltar":"Pular"}</button><span class="mut" style="align-self:center;font-size:12px">${i+1} de ${Q.length}</span></div></div>`;
 setTimeout(()=>{const f=box.querySelector(".op.on")||box.querySelector(".op");if(f)f.focus()},30)}
box.addEventListener("click",e=>{const o=e.target.closest(".op"),b=e.target.closest("[data-b]");
 if(o){A[Q[i].k]=o.dataset.v;o.classList.add("on");setTimeout(()=>{i++;draw()},180)}
 if(b){if(b.dataset.b==="back"){i--;draw()}else{S.onbDone=1;save();box.classList.remove("on")}}});
function done(){
 S.onb=A;S.onbDone=1;
 if(A.cap)S.cap=+A.cap;
 if(A.spoil!=null){S.spAll=A.spoil==="2"?1:0;S.fLvl=["destino","pista","resposta"][+A.spoil]}
 if(A.time)S.hT=+A.time;
 const RC={money:["go","bn","pd","wt"],hunt:["cd","tk","fl","wt","tm","bk"],eggs:["te","tw"],"100":[],story:[]};if(A.goal)S.rCats=RC[A.goal]||[];
 save();
 const tips={"100":"Comece por <b>⏱️ Tudo em ordem</b>: ele já põe os perdíveis primeiro. Acompanhe o total em <b>📂 Categorias</b>.",money:"Comece pelo <b>📰 Guia de dinheiro</b> e pelos cofres em <b>📚 Banco de dados → Códigos</b>.",story:"Siga o <b>🚀 Início perfeito</b>. O aviso vermelho no topo avisa só do que some para sempre.",hunt:"Use <b>🧭 Perto de mim</b> em cada bairro e a <b>⏱️ Rota de hoje</b> filtrada em colecionáveis.",eggs:"Abra <b>✨ Descobrir</b>: ele mostra mais easter eggs e armas. Tem também <b>📺 Modo live</b>."};
 const go={"100":"ordem",money:"guias",story:"inicio",hunt:"perto",eggs:"descobrir"}[A.goal]||"inicio";
 box.innerHTML=`<div class="ob" style="text-align:center"><div style="font-size:54px">✅</div><h2 id="onbT">Pronto, app ajustado</h2>
 <p class="mut">${A.cap==="6"?"Depois da história":"Capítulo "+(A.cap||1)} · ${S.spAll?"spoilers liberados":"sem spoilers"} · rotas de ${S.hT||40} min</p>
 <p>${tips[A.goal]||tips.story}</p>${A.style==="pro"?`<p class="mut" style="font-size:13px">🕶️ Jogar tático ajuda no melhor final. Veja a aba 🎬 Finais quando quiser (tem spoiler).</p>`:A.style==="chaos"?`<p class="mut" style="font-size:13px">💥 Antes de sair atirando, dê uma olhada na aba 🎬 Finais: o estilo de jogo conta para o melhor final (tem spoiler).</p>`:""}
 <div class="nav" style="justify-content:center"><button class="go" data-go="${go}">Começar</button></div>
 <p class="mut" style="font-size:12px">Dá para refazer em ⚙️ Personalizar.</p></div>`;
 box.querySelector("[data-go]").onclick=ev=>{box.classList.remove("on");location.reload()};
 S.onbGo=go;save();
}
window.R100.onboard=()=>{i=0;box.classList.add("on");draw()};
/* botão para refazer */
const bar=document.getElementById("capBar");const b=document.createElement("button");b.className="tool";b.type="button";b.textContent="⚙️";b.title="Personalizar";b.setAttribute("aria-label","Personalizar o app");b.onclick=window.R100.onboard;bar.appendChild(b);
/* depois do reload, abre a aba sugerida uma vez */
if(S.onbGo){const v=S.onbGo;delete S.onbGo;save();setTimeout(()=>{const x=document.querySelector(`#side nav button[data-v="${v}"]`);if(x)x.click()},50)}
/* primeira vez: só para quem nunca usou (sem progresso salvo) */
const used=Object.keys(S.c||{}).length||Object.keys(S.t||{}).length||Object.keys(S.m||{}).length;
if(!S.onbDone&&!S.onb){if(used){S.onbDone=1;save()}else setTimeout(window.R100.onboard,300)}
}
