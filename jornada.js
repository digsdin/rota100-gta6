/* Bloco 3: Estatísticas da jornada (grátis, calculadas no aparelho) com cartão compartilhável,
   e Termos de uso + Privacidade. Nada daqui envia dado para servidor. */
(()=>{
const R=window.R100,main=document.querySelector("main"),nav=document.querySelector("#side nav");if(!R||!main||!nav||typeof S==="undefined")return;
const hx=t=>String(t==null?"":t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const P=()=>window.PONTOS||[];
const hoje=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};

/* ===== sequência de dias: o dia conta quando você marca algo (missão, item, troféu, passo) ===== */
const marcados=()=>{let n=0;["m","i","tr","ch","c","t","x","gar"].forEach(k=>{const o=S[k];if(o&&typeof o==="object")n+=Object.values(o).filter(Boolean).length});return n};
let ult=marcados();
setInterval(()=>{const n=marcados();if(n>ult){S.dias=S.dias||[];const d=hoje();if(!S.dias.includes(d)){S.dias.push(d);S.dias=S.dias.slice(-400);save()}}ult=n},4000);
function sequencia(){const D=new Set(S.dias||[]);let atual=0,d=new Date();const f=x=>x.getFullYear()+"-"+String(x.getMonth()+1).padStart(2,"0")+"-"+String(x.getDate()).padStart(2,"0");
 if(!D.has(f(d)))d.setDate(d.getDate()-1);while(D.has(f(d))){atual++;d.setDate(d.getDate()-1)}
 const L=[...D].sort();let mx=0,run=0,prev=null;L.forEach(s=>{const t=new Date(s+"T12:00:00");run=prev&&(t-prev)/864e5===1?run+1:1;mx=Math.max(mx,run);prev=t});return[atual,mx,D.size]}

/* ===== números (sempre com escopo dito na tela) ===== */
function numeros(){const CHS=(typeof CH!=="undefined"?CH:[]).map(c=>String(c.m||"").split("|"));
 const caps=CHS.map((L,ci)=>[ci+1,L.filter((_,i)=>S.m&&S.m[ci+"-"+i]).length,L.length]);
 const lib=p=>S.spAll||(+p.cap||1)<=(+S.cap||1);const vis=P().filter(p=>p.camada!==2&&lib(p)); /* opcionais fora dos contadores */
 const cat={};vis.forEach(p=>{const k=p.cat;cat[k]=cat[k]||[0,0];cat[k][1]++;if(R.isDone(p))cat[k][0]++});
 const perd=P().filter(p=>p.perdivel);const salvos=perd.filter(R.isDone).length;
 return{caps,cat,vis,perd:[salvos,perd.length],seq:sequencia(),trof:[Object.values(S.tr||{}).filter(Boolean).length,(R.trList||[]).length],pct:(document.getElementById("pct")||{}).textContent||"0%"}}


const css=document.createElement("style");css.textContent=`
#jornada .proPrev{position:relative;overflow:hidden}
#jornada .proPrev .soon{display:inline-block;border:1px solid #ff2e8866;color:#fda4af;border-radius:999px;padding:3px 10px;font:700 12px Inter;margin-left:8px;vertical-align:middle}
#jornada .proPrev .blur{filter:blur(5px);user-select:none;pointer-events:none}
#jornada .proPrev .veil{position:absolute;inset:auto 0 0 0;padding:44px 16px 16px;background:linear-gradient(180deg,transparent,#14102add 55%);text-align:left}
#jornada .proPrev .veil p{margin:0 0 10px;font-size:14px;line-height:1.45}
#jornada .proPrev .veil button{min-height:48px}
@media (prefers-reduced-motion:reduce){#jornada .proPrev .blur{filter:blur(5px)}}`;document.head.appendChild(css);
const sec=document.createElement("section");sec.className="view";sec.id="jornada";sec.setAttribute("aria-label","Sua jornada");main.appendChild(sec);
function draw(){const N=numeros();const capV=S.spAll?N.caps:N.caps.filter(c=>c[0]<=(S.cap||1));
 const cats=Object.entries(N.cat).sort((a,b)=>b[1][1]-a[1][1]);
 sec.innerHTML=`<div class="card"><h2>📊 Sua jornada</h2><p class="sub">Calculado aqui no aparelho, nada é enviado. ${S.spAll?"Todos os capítulos.":"Sem spoilers: só até o Cap. "+(S.cap||1)+"."}</p>
 <div class="jGrid"><div class="jK"><b>${hx(N.pct)}</b><span>do 100%</span></div><div class="jK"><b>${N.seq[0]}</b><span>dia${N.seq[0]===1?"":"s"} seguido${N.seq[0]===1?"":"s"} agora</span></div><div class="jK"><b>${N.seq[1]}</b><span>maior sequência</span></div><div class="jK"><b>${N.perd[0]}/${N.perd[1]}</b><span>perdíveis salvos</span></div><div class="jK"><b>${N.trof[0]}/${N.trof[1]}</b><span>troféus (com a Platina)</span></div><div class="jK"><b>${N.seq[2]}</b><span>dia${N.seq[2]===1?"":"s"} jogado${N.seq[2]===1?"":"s"} com o app</span></div></div>
 <button type="button" class="go" id="jCard">🖼️ Gerar cartão para compartilhar</button><p class="mut" id="jMsg" role="status"></p></div>
 <div class="card"><h3>Capítulos</h3>${capV.map(([c,f,t])=>`<div class="jRow"><span>Cap. ${c}</span><div class="jBar"><i style="width:${t?f/t*100:0}%"></i></div><b>${fmtN(f)}/${fmtN(t)}</b></div>`).join("")}${S.spAll?"":`<p class="mut">Capítulos à frente ficam escondidos com spoilers desligados.</p>`}</div>
 <div class="card"><h3>Itens por categoria</h3>${cats.map(([k,[f,t]])=>`<div class="jRow"><span>${(R.CATS[k]||["📍",k])[0]} ${hx((R.CATS[k]||["",k])[1])}</span><div class="jBar"><i style="width:${t?f/t*100:0}%"></i></div><b>${fmtN(f)}/${fmtN(t)}</b></div>`).join("")}</div>
 <div class="card proPrev"><h3>📊 Estatísticas completas<span class="soon">em breve · Pro</span></h3>
 <p class="sub">Prévia com os seus dados de verdade, borrada de propósito: é assim que o Pro vai mostrar sua jornada em detalhe.</p>
 <div class="blur" aria-hidden="true">${capV.map(([c,f,t])=>{const itens=N.vis.filter(p=>(+p.cap||1)===c),feitos=itens.filter(p=>R.isDone(p)).length;return `<div class="jRow"><span>Cap. ${c}</span><div class="jBar"><i style="width:${itens.length?feitos/itens.length*100:0}%"></i></div><b>${fmtN(feitos)}/${fmtN(itens.length)} itens</b></div>`}).join("")}
 <div class="jRow"><span>Sequência</span><div class="jBar"><i style="width:${Math.min(100,N.seq[0]/7*100)}%"></i></div><b>${N.seq[0]} de 7 dias</b></div>
 <div class="jRow"><span>Perdíveis salvos</span><div class="jBar"><i style="width:${N.perd[1]?N.perd[0]/N.perd[1]*100:0}%"></i></div><b>${N.perd[0]}/${N.perd[1]}</b></div></div>
 <div class="veil"><p><b>Tempo por capítulo, gráficos da jornada e comparações</b> virão no Rota 100% Pro. Preço em estudo — e nada do que é grátis hoje, incluindo esta tela, vai virar pago.</p>
 <button type="button" class="go" id="jProPrev">✨ Conhecer o Pro e entrar na lista</button></div></div>
 <p class="mut">A sequência conta os dias em que você marcou alguma coisa no app. Começou a contar nesta versão.</p>`;
 sec.querySelector("#jCard").onclick=cartao;const jp=sec.querySelector("#jProPrev");if(jp)jp.onclick=()=>{if(R.abrePro)R.abrePro();else{const b=document.querySelector('#side nav button[data-v="pro"]');if(b)b.click()}}}
new MutationObserver(()=>{if(sec.classList.contains("on"))draw()}).observe(sec,{attributes:true,attributeFilter:["class"]});
const nb=document.createElement("button");nb.dataset.v="jornada";nb.textContent="📊 Sua jornada";nav.appendChild(nb);

/* ===== cartão 1080x1350 na identidade (azul-noite, rosa → laranja, slogan), feito no canvas do aparelho ===== */
async function cartao(){const N=numeros(),m=sec.querySelector("#jMsg");m.textContent="Gerando…";
 const c=document.createElement("canvas");c.width=1080;c.height=1350;const g=c.getContext("2d");
 g.fillStyle="#0d1021";g.fillRect(0,0,1080,1350);
 const gr=g.createLinearGradient(0,0,1080,1350);gr.addColorStop(0,"#ff2e8833");gr.addColorStop(1,"#ff8a3d11");g.fillStyle=gr;g.fillRect(0,0,1080,1350);
 try{const img=new Image();img.src="icons/icon-192.png";await img.decode();g.drawImage(img,80,80,120,120)}catch(e){}
 const grad=(x0,x1)=>{const q=g.createLinearGradient(x0,0,x1,0);q.addColorStop(0,"#ff2e88");q.addColorStop(1,"#ff8a3d");return q};
 g.font="800 64px Inter, system-ui, sans-serif";g.fillStyle="#fff";g.fillText("Rota",220,160);g.fillStyle=grad(380,620);g.fillText("100%",380,160);
 g.font="600 28px Inter, system-ui, sans-serif";g.fillStyle="#22d3ee";g.fillText("GUIA DE ROTA SEM SPOILER",222,200);
 g.font="800 220px Inter, system-ui, sans-serif";g.fillStyle=grad(80,700);g.fillText(N.pct,80,520);
 g.font="600 40px Inter, system-ui, sans-serif";g.fillStyle="#e8e6f0";g.fillText("do 100% de GTA VI",86,585);
 const k=[[N.seq[0]+"",N.seq[0]===1?"dia seguido":"dias seguidos"],[N.perd[0]+"/"+N.perd[1],"perdíveis salvos"],[N.trof[0]+"/"+N.trof[1],"troféus (com a Platina)"],[(S.spAll?"Cap. ":"Cap. ")+(S.cap||1),"capítulo atual"]];
 k.forEach(([v,l],i)=>{const x=80+(i%2)*470,y=690+Math.floor(i/2)*230;g.fillStyle="#151a33";g.beginPath();g.roundRect(x,y,430,190,28);g.fill();g.strokeStyle="#2a3157";g.lineWidth=3;g.stroke();
  g.font="800 84px Inter, system-ui, sans-serif";g.fillStyle="#fff";g.fillText(v,x+34,y+105);g.font="500 34px Inter, system-ui, sans-serif";g.fillStyle="#c4b8d8";g.fillText(l,x+34,y+158)});
 g.font="500 26px Inter, system-ui, sans-serif";g.fillStyle="#c4b8d8";g.fillText("digsdin.github.io/rota100-gta6 · app de fã, não oficial",80,1270);
 const blob=await new Promise(r=>c.toBlob(r,"image/png"));const f=new File([blob],"rota100-jornada.png",{type:"image/png"});
 if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:"Minha jornada no Rota 100%"});m.textContent="Pronto!";return}catch(e){if(e.name==="AbortError"){m.textContent="";return}}}
 const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="rota100-jornada.png";a.click();m.textContent="Cartão baixado. É só postar."}

/* ===== Termos de uso e privacidade ===== */
const t=document.createElement("section");t.className="view";t.id="termos";t.setAttribute("aria-label","Termos e privacidade");main.appendChild(t);
t.innerHTML=`<div class="card"><h2>📄 Termos de uso e privacidade</h2><p class="fanW">ℹ️ <b>App de fã, não oficial.</b> Sem vínculo com a Rockstar Games ou a Take-Two. Grand Theft Auto, nomes, marcas e imagens do jogo pertencem aos donos.</p>
<h3>Termos de uso</h3><ul>
<li>O Rota 100% é um guia gratuito. O núcleo do app (rota, mapa, checklist, guias) é e continua grátis.</li>
<li>As informações vêm de fontes abertas e da comunidade (veja “Fontes e licenças” nas Configurações). Podem ter erros: use “Reportar erro” na ficha do item.</li>
<li>Usar o app não muda nada no seu jogo. Cheats, troféus e salvamentos são assunto do jogo.</li>
<li>Ao enviar um print, você confirma que ele é seu e autoriza o Rota 100% a exibi-lo no app e nas páginas de compartilhamento, com o crédito “Comunidade Rota 100%”. Você pode pedir a remoção pelo “Reportar erro”.</li>
<li>Não use o app para enviar conteúdo ofensivo, dados pessoais de outras pessoas ou material que não seja seu.</li></ul>
<h3>Privacidade</h3><ul>
<li><b>No seu aparelho:</b> todo o progresso (missões, itens, notas, pinos, preferências) fica salvo no navegador do aparelho. Ninguém mais vê.</li>
<li><b>Sincronia (opcional):</b> se você ligar, uma cópia do progresso fica guardada num banco de dados (Supabase, servidor no Brasil) ligada a um código aleatório do aparelho. Não pedimos nome, e-mail nem conta. Quem tem o código vê o progresso: não compartilhe. Desligar a sincronia para o envio; para apagar a cópia, use “Reportar erro” pedindo a remoção.</li>
<li><b>Reportar erro e sugestões:</b> guardamos o texto, o item, a versão do app, o tipo de aparelho e o contato só se você escrever um.</li>
<li><b>Prints:</b> a imagem enviada vai para uma fila de moderação. As recusadas não aparecem para ninguém.</li>
<li><b>Estatísticas da jornada:</b> calculadas no aparelho; o cartão é gerado no aparelho. Nada é enviado.</li>
<li><b>Lista de espera do Pro (opcional):</b> guardamos só o e-mail e a data, para um único fim: avisar do lançamento do Rota 100% Pro. Ninguém de fora consegue ler a lista. Para sair, peça pelo “Reportar erro” e o e-mail é apagado.</li>
<li><b>Contagem de uso:</b> uma vez por dia o app envia um número aleatório do aparelho e a versão do app, para sabermos quantas pessoas usam e quantas voltam no dia seguinte. O número é trocado a cada 30 dias e não é ligado ao seu progresso, à sincronia nem ao e-mail. Nada é enviado se o navegador pedir “não rastrear” ou se você marcar “Não contar meu uso” nas Configurações.</li>
<li><b>Sem rastreamento de verdade:</b> sem anúncios, sem cookies de terceiros, sem identificar você, sem venda de dados.</li>
<li><b>Mudanças:</b> se esta página mudar, a novidade aparece em “O que mudou”.</li></ul>
<p class="mut">Atualizado em 14/12/2026.</p></div>`;
const nt=document.createElement("button");nt.dataset.v="termos";nt.textContent="📄 Termos e privacidade";nav.appendChild(nt);
/* link nas Configurações */
addEventListener("load",()=>setTimeout(()=>{const cf=document.getElementById("cfFontes");if(cf&&!document.getElementById("cfTermos")){const b=document.createElement("button");b.type="button";b.id="cfTermos";b.className="ghost";b.style.minHeight="44px";b.textContent="📄 Termos de uso e privacidade";b.onclick=()=>nt.click();cf.before(b)}},400));
})();
