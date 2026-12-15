/* Retenção + compartilhável + polimento: motivo pra voltar sem spam.
   Tudo opcional e desligável em Configurações; cartão gerado no aparelho;
   nenhum dado sai do navegador. Não toca na importação de save. */
(()=>{
const R=window.R100;if(!R||typeof S==="undefined")return;
const hx=t=>String(t==null?"":t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const P=()=>window.PONTOS||[];
const cfg=()=>{S.ret=S.ret||{};return S.ret};
const ligado=k=>cfg()[k]!==0; /* destaques e avisos de marco: ligados, desligáveis */
const vibLigada=()=>cfg().vib===1; /* vibração: desligada por padrão, para não irritar */
const reduz=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
const pctN=()=>{const e=document.getElementById("pct");return e?parseFloat(e.dataset.v||String(e.textContent).replace(",","."))||0:0};
const pctTxt=()=>((document.getElementById("pct")||{}).textContent||"0%");
const itens=()=>{const pp=P().filter(p=>p.camada!==2);return[pp.filter(R.isDone).length,pp.length]};
function sequencia(){const D=new Set(S.dias||[]);let atual=0,d=new Date();const f=x=>x.getFullYear()+"-"+String(x.getMonth()+1).padStart(2,"0")+"-"+String(x.getDate()).padStart(2,"0");
 if(!D.has(f(d)))d.setDate(d.getDate()-1);while(D.has(f(d))){atual++;d.setDate(d.getDate()-1)}return atual}
function capitulos(){return(typeof CH!=="undefined"?CH:[]).map((c,i)=>{const ms=c.m.split("|");return{cap:i+1,d:ms.filter((_,j)=>S.m&&S.m[i+"-"+j]).length,t:ms.length}})}
function perdiveis(){const cap=+S.cap||1;return P().filter(p=>p.perdivel&&!R.isDone(p)&&p.prazo>=cap&&p.cap<=cap)}
function proximoAlvo(){const perd=perdiveis();if(perd.length)return perd[0];
 const cap=+S.cap||1;return P().filter(p=>p.camada!==2&&!R.isDone(p)&&(S.spAll||p.cap<=cap)).sort((a,b)=>(a.cap-b.cap))[0]||null}
const MARCOS=[25,50,75,90,100];
function marcoProximo(){const[d,t]=itens();if(!t)return null;const frac=d/t*100;
 for(const m of MARCOS){if(frac<m){const faltam=Math.ceil(m/100*t)-d;return{marco:m,faltam,frac}}}return null}
function conquistas(){const out=[],p=pctN(),seq=sequencia();
 MARCOS.forEach(m=>{if(p>=m)out.push({id:"pct"+m,titulo:m+"% do caminho",sub:"Alcancei "+m+"% do 100% de GTA VI sem spoiler"})});
 capitulos().forEach(c=>{if(c.t&&c.d===c.t&&perdiveis().length===0&&(S.spAll||c.cap<=(+S.cap||1)))
  out.push({id:"cap"+c.cap,titulo:"Capítulo "+c.cap+" completo",sub:"Fechei o Capítulo "+c.cap+" sem deixar perdível para trás"})});
 if(seq>=7)out.push({id:"seq7",titulo:seq+" dias seguidos",sub:"Uma semana de rota todo dia, sem spoiler"});
 return out}
const ultimaConquista=()=>{const c=conquistas();return c.length?c[c.length-1]:null};

/* ===== cartão de conquista (canvas no aparelho, Web Share com fallback baixar) ===== */
async function cartaoConquista(cons,msgEl){
 const[d,t]=itens(),seq=sequencia(),perd=P().filter(p=>p.perdivel),salvos=perd.filter(R.isDone).length;
 const c=document.createElement("canvas");c.width=1080;c.height=1350;const g=c.getContext("2d");
 g.fillStyle="#0d1021";g.fillRect(0,0,1080,1350);
 const gr=g.createLinearGradient(0,0,1080,1350);gr.addColorStop(0,"#ff2e8833");gr.addColorStop(1,"#ff8a3d11");g.fillStyle=gr;g.fillRect(0,0,1080,1350);
 try{const img=new Image();img.src="icons/icon-192.png";await img.decode();g.drawImage(img,80,80,120,120)}catch(e){}
 const grad=(x0,x1)=>{const q=g.createLinearGradient(x0,0,x1,0);q.addColorStop(0,"#ff2e88");q.addColorStop(1,"#ff8a3d");return q};
 g.font="800 64px Inter, system-ui, sans-serif";g.fillStyle="#fff";g.fillText("Rota",220,160);g.fillStyle=grad(380,620);g.fillText("100%",380,160);
 g.font="600 28px Inter, system-ui, sans-serif";g.fillStyle="#22d3ee";g.fillText("GUIA DE ROTA SEM SPOILER",222,200);
 g.font="700 34px Inter, system-ui, sans-serif";g.fillStyle="#ffd257";g.fillText("🏆 CONQUISTA",80,360);
 g.font="800 92px Inter, system-ui, sans-serif";g.fillStyle=grad(80,900);
 const titulo=cons?cons.titulo:pctTxt()+" do 100%";
 g.fillText(titulo,80,470,920);
 g.font="500 40px Inter, system-ui, sans-serif";g.fillStyle="#e8e6f0";
 const sub=cons?cons.sub:"Minha jornada até os 100%, sem spoiler";
 /* quebra simples em até 2 linhas */
 const palavras=sub.split(" ");let l1="",l2="";palavras.forEach(w=>{if((l1+" "+w).trim().length<=38)l1=(l1+" "+w).trim();else l2=(l2+" "+w).trim()});
 g.fillText(l1,80,545);if(l2)g.fillText(l2,80,600);
 const k=[[pctTxt(),"do 100%"],[fmtN(d)+"/"+fmtN(t),"itens marcados"],[seq+"",seq===1?"dia seguido":"dias seguidos"],[salvos+"/"+perd.length,"perdíveis salvos"]];
 k.forEach(([v,l],i)=>{const x=80+(i%2)*470,y=690+Math.floor(i/2)*230;g.fillStyle="#151a33";g.beginPath();g.roundRect(x,y,430,190,28);g.fill();g.strokeStyle="#2a3157";g.lineWidth=3;g.stroke();
  g.font="800 72px Inter, system-ui, sans-serif";g.fillStyle="#fff";g.fillText(v,x+34,y+100,362);g.font="500 34px Inter, system-ui, sans-serif";g.fillStyle="#c4b8d8";g.fillText(l,x+34,y+155)});
 g.font="500 26px Inter, system-ui, sans-serif";g.fillStyle="#c4b8d8";
 g.fillText("digsdin.github.io/rota100-gta6 · app de fã, não oficial",80,1270);
 const blob=await new Promise(r=>c.toBlob(r,"image/png"));const f=new File([blob],"rota100-conquista.png",{type:"image/png"});
 if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:"Minha conquista no Rota 100%",text:titulo+" — guia de rota sem spoiler pro GTA VI"});if(msgEl)msgEl.textContent="Pronto!";return}catch(e){if(e.name==="AbortError")return}}
 const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="rota100-conquista.png";a.click();
 if(msgEl)msgEl.textContent="Cartão baixado. É só postar."}

/* ===== aviso de marco: uma vez por marco, sem pop-up insistente ===== */
function avisoMarco(cons){
 if(document.getElementById("retMarco"))return;
 const el=document.createElement("div");el.id="retMarco";el.setAttribute("role","status");
 el.innerHTML=`<div><b>🏆 ${hx(cons.titulo)}</b><span>${hx(cons.sub)}. Quer mostrar pra galera?</span></div>
 <button type="button" class="go" id="retShare">Compartilhar conquista</button>
 <button type="button" class="ghost" id="retFechar" aria-label="Fechar aviso">✕</button>`;
 document.body.appendChild(el);
 el.querySelector("#retFechar").onclick=()=>el.remove();
 el.querySelector("#retShare").onclick=async e=>{e.target.disabled=true;await cartaoConquista(cons,null);el.remove()};
 setTimeout(()=>{if(el.isConnected)el.remove()},30000)}
function checarMarcos(inicial){
 const atuais=conquistas().map(c=>c.id);
 if(!Array.isArray(S.marcosVistos)){S.marcosVistos=inicial?atuais:[];save();if(inicial)return}
 const novas=conquistas().filter(c=>!S.marcosVistos.includes(c.id));
 if(!novas.length)return;
 S.marcosVistos=[...new Set([...S.marcosVistos,...atuais])].slice(-50);save();
 if(vibLigada()&&navigator.vibrate)try{navigator.vibrate([60,40,60])}catch(e){}
 if(ligado("avisos"))avisoMarco(novas[novas.length-1])}

/* ===== cartão "Sua rota de hoje" + sequência + marco + perdível no Hoje ===== */
function renderHoje(){
 const home=document.getElementById("home");if(!home)return;
 const old=document.getElementById("retHoje");
 if(!ligado("destaques")){if(old)old.remove();return}
 const[d,t]=itens(),seq=sequencia(),perd=perdiveis(),alvo=proximoAlvo(),mp=marcoProximo();
 const voltando=d>0||seq>0||!!S.last||(S.dias||[]).length>0;
 if(!voltando){if(old)old.remove();return}
 const tempo=S.hT?(S.hT>=120?"2 h":S.hT===60?"1 h":S.hT+" min"):"30 min";
 const cap=+S.cap||1;
 const html=`<div class="retK">📅 Sua rota de hoje · ${tempo} · Capítulo ${cap}</div>
 ${alvo?`<button type="button" class="retAlvo" id="retAlvo"><span>${(R.CATS[alvo.cat]||["📍"])[0]}</span><span><b>${hx(alvo.nome)}</b><small>${alvo.perdivel?"⚠ perdível — some no fim do capítulo "+alvo.prazo:hx(alvo.bairro||"próximo alvo da rota")}</small></span><span aria-hidden="true">→</span></button>`:""}
 <div class="retLinhas">
 ${seq>0?`<span>🔥 <b>${seq}</b> ${seq===1?"dia seguido":"dias seguidos"}${seq>=7?" — uma semana!":""}</span>`:`<span>🔥 Marque algo hoje e comece sua sequência</span>`}
 ${mp&&mp.faltam>0&&mp.faltam<=100?`<span>🎯 Faltam <b>${fmtN(mp.faltam)}</b> ${mp.faltam===1?"item":"itens"} para ${mp.marco}% dos itens do app</span>`:""}
 ${perd.length?`<button type="button" class="retPerd" id="retPerd">⚠ <b>${perd.length}</b> ${perd.length===1?"perdível ainda não pego":"perdíveis ainda não pegos"} neste capítulo — ver quais</button>`:""}
 </div>
 <div class="retBar" role="img" aria-label="${hx(pctTxt())} do 100%"><i style="width:${Math.min(100,pctN())}%"></i></div>
 <button type="button" class="go retGo" id="retGo">Montar minha rota de ${tempo}</button>`;
 if(old){if(old.dataset.html!==html){old.innerHTML=html;old.dataset.html=html;ligaHoje(old,alvo)}return}
 const el=document.createElement("div");el.id="retHoje";el.className="card";el.innerHTML=html;el.dataset.html=html;
 const hero=home.querySelector(".h6hero");
 if(hero&&hero.nextSibling)home.insertBefore(el,hero.nextSibling);else home.prepend(el);
 ligaHoje(el,alvo)}
function ligaHoje(el,alvo){
 const go=el.querySelector("#retGo");
 if(go)go.onclick=()=>{const b=document.querySelector('#side nav button[data-v="hoje"]');if(b)b.click();
  setTimeout(()=>{const m=S.hT||30;const t=document.querySelector(`#hT [data-t="${m}"]`);if(t)t.click();const g=document.getElementById("hGo");if(g)g.click()},150)};
 const a=el.querySelector("#retAlvo");
 if(a&&alvo)a.onclick=()=>R.ficha(alvo);
 const p=el.querySelector("#retPerd");
 if(p)p.onclick=()=>{const mb=document.getElementById("missBtn");if(mb)mb.click()}}

/* ===== botão de conquista na Jornada ===== */
function renderJornada(){
 const sec=document.getElementById("jornada");if(!sec||!sec.classList.contains("on"))return;
 if(sec.querySelector("#retJornada"))return;
 const cons=ultimaConquista(),mp=marcoProximo();
 const card=document.createElement("div");card.className="card";card.id="retJornada";
 card.innerHTML=`<h3>🏆 Conquistas</h3>
 <p class="sub">${cons?"Última conquista: <b>"+hx(cons.titulo)+"</b>.":"Sua primeira conquista vem nos 25% do caminho."}
 ${mp&&mp.faltam>0&&mp.faltam<=100?" Faltam <b>"+fmtN(mp.faltam)+"</b> itens para "+mp.marco+"% dos itens do app.":""}</p>
 <button type="button" class="go" id="retJCard">🖼️ Compartilhar ${cons?"conquista":"meu progresso"}</button>
 <p class="mut" id="retJMsg" role="status"></p>`;
 const first=sec.querySelector(".card");
 if(first&&first.nextSibling)sec.insertBefore(card,first.nextSibling);else sec.appendChild(card);
 card.querySelector("#retJCard").onclick=()=>cartaoConquista(cons,card.querySelector("#retJMsg"))}

/* ===== preferências em Configurações ===== */
function renderConfig(){
 const sec=document.getElementById("config");if(!sec||sec.querySelector("#retCfg"))return;
 const card=document.createElement("div");card.className="card cfg";card.id="retCfg";
 const linha=(k,titulo,desc,padrao)=>`<label class="retCfgL"><input type="checkbox" data-ret="${k}" ${(padrao?ligado(k):cfg()[k]===1)?"checked":""}>
 <span><b>${titulo}</b><small>${desc}</small></span></label>`;
 card.innerHTML=`<h3>🔥 Motivo pra voltar</h3>
 ${linha("destaques","Destaques no Hoje","Sua rota de hoje, sequência de dias, marco perto e perdível vencendo.",1)}
 ${linha("avisos","Aviso de conquista","Um aviso discreto, uma vez por marco (25/50/75/90/100%, capítulo completo, 7 dias seguidos).",1)}
 ${linha("vib","Vibração ao conquistar","Um toque curto do aparelho ao fechar capítulo ou marco. Desligado por padrão.",0)}
 <p class="mut">Sem notificação push por enquanto: nada chega fora do app.</p>`;
 const danger=sec.querySelector(".card.danger");
 if(danger)sec.insertBefore(card,danger);else sec.appendChild(card);
 card.addEventListener("change",e=>{const i=e.target.closest("[data-ret]");if(!i)return;
  cfg()[i.dataset.ret]=i.checked?1:0;save();renderHoje();
  if(i.dataset.ret==="vib"&&i.checked&&navigator.vibrate)try{navigator.vibrate(40)}catch(x){}})}

/* ===== polimento: pop ao marcar + barra animada (respeita reduced-motion) ===== */
document.addEventListener("change",e=>{
 const i=e.target;
 if(i&&i.type==="checkbox"&&i.checked&&!reduz()){
  const alvo=i.closest("label,.card,.prow")||i;
  alvo.classList.remove("retPop");void alvo.offsetWidth;alvo.classList.add("retPop");
  setTimeout(()=>alvo.classList.remove("retPop"),450)}
 setTimeout(()=>{renderHoje();checarMarcos(false)},250)});

const st=document.createElement("style");st.textContent=`
#retHoje{display:flex;flex-direction:column;gap:10px;border:1px solid rgba(255,46,136,.45)!important}
.retK{font-size:12.5px;letter-spacing:.06em;text-transform:uppercase;color:#22e3cf;font-weight:700}
.retAlvo{display:flex;align-items:center;gap:12px;width:100%;min-height:56px;padding:10px 14px;border-radius:14px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);color:inherit;font:inherit;text-align:left;cursor:pointer}
.retAlvo b{display:block;font-size:16px;line-height:1.25}.retAlvo small{opacity:.75;font-size:13px}
.retAlvo>span:last-child{margin-left:auto;font-size:20px;color:#ff8a3d}
.retLinhas{display:flex;flex-direction:column;gap:6px;font-size:14.5px}
.retPerd{align-self:flex-start;min-height:44px;padding:8px 12px;border-radius:12px;border:1px solid #ff5a7a;background:rgba(255,60,90,.14);color:#ffc2cd;font:inherit;font-size:14px;text-align:left;cursor:pointer}
.retBar{height:10px;border-radius:9px;background:rgba(255,255,255,.08);overflow:hidden}
.retBar i{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,#ff2e88,#ff8a3d);transition:width .9s ease}
.retGo{min-height:52px;font-size:16px}
#retMarco{position:fixed;left:12px;right:12px;bottom:calc(76px + env(safe-area-inset-bottom));z-index:90;display:flex;flex-wrap:wrap;gap:10px;align-items:center;padding:14px;border-radius:16px;border:1px solid rgba(255,210,87,.55);background:linear-gradient(160deg,#241a10,#160f1f);box-shadow:0 12px 40px rgba(0,0,0,.55)}
#retMarco>div{flex:1 1 200px;display:flex;flex-direction:column;gap:2px}#retMarco span{opacity:.85;font-size:14px}
#retMarco button{min-height:44px}
.retCfgL{display:flex;gap:12px;align-items:flex-start;min-height:44px;padding:8px 0;cursor:pointer}
.retCfgL input{width:22px;height:22px;flex:none;margin-top:2px}
.retCfgL small{display:block;opacity:.75;font-size:13px;margin-top:2px}
@keyframes retPop{0%{transform:scale(1)}35%{transform:scale(1.025)}100%{transform:scale(1)}}
.retPop{animation:retPop .45s ease}
@media (prefers-reduced-motion:reduce){.retPop{animation:none}.retBar i{transition:none}}
`;document.head.appendChild(st);

let tm;const upd=()=>{clearTimeout(tm);tm=setTimeout(()=>{renderHoje();renderJornada();renderConfig()},200)};
new MutationObserver(upd).observe(document.querySelector("main"),{childList:true,subtree:true,attributes:true,attributeFilter:["class"]});
setInterval(()=>{renderHoje();renderJornada();renderConfig()},1000);
addEventListener("load",()=>setTimeout(()=>{renderHoje();renderConfig();checarMarcos(true)},600));
upd();
})();
