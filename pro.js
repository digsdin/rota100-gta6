/* Rota 100% Pro (só a página e a lista de espera, sem cobrança e sem paywall) + métricas mínimas.
   Grátis para sempre: offline, rota de hoje, avisos de perdível, Sua jornada.
   Métricas: 1 registro por dia com um número aleatório do aparelho trocado a cada 30 dias; não liga ao progresso,
   à sincronia nem ao e-mail; não envia nada com "não rastrear" ligado ou com "Não contar meu uso". */
(()=>{
const R=window.R100,main=document.querySelector("main"),nav=document.querySelector("#side nav");if(!R||!main||!nav||typeof S==="undefined")return;
const SB="https://mdtpkqlhkcneoojkjdac.supabase.co/rest/v1/rpc/",KEY="sb_publishable_YP2mxwU6-z2ZpTAK7qGXUQ_3mc1rFSN";
const rpc=(fn,b)=>fetch(SB+fn,{method:"POST",headers:{apikey:KEY,"Content-Type":"application/json"},body:JSON.stringify(b)});

/* ===== página Pro ===== */
const sec=document.createElement("section");sec.className="view";sec.id="pro";sec.setAttribute("aria-label","Rota 100% Pro");main.appendChild(sec);
sec.innerHTML=`<div class="card proTop"><h2>✨ Rota 100% Pro</h2><p class="sub">Uma camada opcional para quem quer mais. <b>O guia continua grátis para sempre</b>: rota na ordem da história, mapa (também offline), avisos de perdível, checklist, guias por missão e Sua jornada.</p></div>
<div class="card"><h3>O que vem no Pro <span class="mut" style="font-size:13px">(em breve)</span></h3><ul class="proL">
<li><b>🔄 Sincronia avançada</b><span>Histórico do progresso e mais de um perfil (um save do Jason, outro da Lucia, ou o da família).</span></li>
<li><b>🗺️ Planejador de rota avançado</b><span>Rota para o tempo que você tiver, já tirando o que pegou e priorizando os perdíveis. A rota de hoje de 30 min, 1 h e 2 h continua grátis.</span></li>
<li><b>📊 Estatísticas completas</b><span>Tempo por capítulo, gráficos da jornada e comparações. A tela Sua jornada continua grátis.</span></li>
<li><b>🔔 Notificação de perdível no celular</b><span>Aviso fora do app antes de um perdível sumir. O aviso dentro do app continua grátis.</span></li>
<li><b>🎨 Temas</b><span>Outras cores para o app, mantendo a leitura confortável.</span></li></ul>
<p class="mut">Preço: em estudo. Nada é cobrado agora e nada do que é grátis hoje vai virar pago.</p></div>
<div class="card"><h3>Lista de espera</h3><p>Deixe seu e-mail para saber quando o Pro sair.</p>
<label for="proE" class="proLb">Seu e-mail</label><input id="proE" class="dbq" type="email" inputmode="email" autocomplete="email" maxlength="200" placeholder="voce@exemplo.com">
<label class="ms tl proC"><input type="checkbox" id="proOk"><span><small>Quero ser avisado do lançamento do Rota 100% Pro. Este e-mail só será usado para isso, uma vez, e posso pedir para sair da lista a qualquer momento pelo “Reportar erro”.</small></span></label>
<div class="fact"><button type="button" class="go" id="proBtn">Entrar na lista</button></div><p class="mut" id="proMsg" role="status"></p>
<p class="mut"><button type="button" class="linkb" id="proTermos">Ver termos e privacidade</button></p></div>`;
const msg=t=>sec.querySelector("#proMsg").textContent=t;
sec.querySelector("#proBtn").onclick=async e=>{const em=sec.querySelector("#proE").value.trim();
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(em)){msg("Esse e-mail parece incompleto. Confere e tenta de novo.");sec.querySelector("#proE").focus();return}
 if(!sec.querySelector("#proOk").checked){msg("Marque a caixa de autorização para entrar na lista.");return}
 if(!navigator.onLine){msg("Sem internet agora. Tenta de novo quando a conexão voltar.");return}
 e.target.disabled=true;msg("Enviando…");
 try{const r=await rpc("entrar_lista",{p_email:em,p_consentimento:true});const j=r.ok?await r.json():null;
  if(j==="ok"){msg("Pronto! Você está na lista. Vamos avisar só quando o Pro sair.");S.proLista=1;save()}else{e.target.disabled=false;msg(j==="email_invalido"?"Esse e-mail parece incompleto.":"Não deu agora. Tenta de novo daqui a pouco.")}}
 catch(x){e.target.disabled=false;msg("Sem conexão: nada foi enviado. Confira a internet e tente de novo.")}};
sec.querySelector("#proTermos").onclick=()=>{const b=document.querySelector('#side nav button[data-v="termos"]');if(b)b.click()};
const nb=document.createElement("button");nb.dataset.v="pro";nb.textContent="✨ Rota 100% Pro";nav.appendChild(nb);
const abrePro=()=>nb.click();R.abrePro=abrePro;

/* links discretos: Hoje (rodapé) e Sua jornada */
const link=(id,txt)=>{const a=document.createElement("button");a.type="button";a.className="linkb proLink";a.id=id;a.textContent=txt;a.onclick=abrePro;return a};
const pend=()=>{const h=document.getElementById("home");if(h&&h.classList.contains("on")&&!h.querySelector("#hPro"))h.appendChild(link("hPro","✨ Conheça o Rota 100% Pro (opcional)"));
 const j=document.getElementById("jornada");if(j&&j.classList.contains("on")&&!j.querySelector("#jPro"))j.appendChild(link("jPro","✨ Estatísticas completas virão no Rota 100% Pro"))};
new MutationObserver(()=>{if(!pend.t)pend.t=setTimeout(()=>{pend.t=0;pend()},120)}).observe(main,{childList:true,subtree:true,attributes:true,attributeFilter:["class"]});

/* ===== métricas mínimas ===== */
const dnt=()=>navigator.doNotTrack==="1"||window.doNotTrack==="1"||navigator.globalPrivacyControl===true;
const hoje=()=>new Date().toISOString().slice(0,10);
function aid(){let a=null;try{a=JSON.parse(localStorage.getItem("r100aid")||"null")}catch(e){}
 if(!a||!/^[0-9a-f]{32}$/.test(a.id)||Date.now()-a.t>30*864e5){const b=new Uint8Array(16);crypto.getRandomValues(b);a={id:[...b].map(x=>x.toString(16).padStart(2,"0")).join(""),t:Date.now()};try{localStorage.setItem("r100aid",JSON.stringify(a))}catch(e){}}
 return a.id}
R.metricasLigadas=()=>!S.semMetricas&&!dnt();
function conta(){if(!R.metricasLigadas()||!navigator.onLine)return;let ult=null;try{ult=localStorage.getItem("r100uso")}catch(e){}if(ult===hoje())return;
 rpc("registrar_uso",{p_aid:aid(),p_versao:R.versao||""}).then(r=>{if(r.ok)try{localStorage.setItem("r100uso",hoje())}catch(e){}}).catch(()=>{})}
addEventListener("load",()=>setTimeout(conta,5000));
/* Configurações: "Não contar meu uso" */
addEventListener("load",()=>setTimeout(()=>{const cf=document.getElementById("cfTermos")||document.getElementById("cfFontes");if(!cf||document.getElementById("cfMet"))return;
 const l=document.createElement("label");l.className="ms tl";l.id="cfMet";l.innerHTML=`<input type="checkbox" ${S.semMetricas?"checked":""}><span><b>Não contar meu uso</b><small>${dnt()?"Seu navegador já pede para não rastrear: nada é contado.":"Desliga a contagem anônima de uso (veja Termos e privacidade)."}</small></span>`;
 l.querySelector("input").onchange=e=>{S.semMetricas=e.target.checked?1:0;save();if(S.semMetricas)try{localStorage.removeItem("r100aid")}catch(x){}};cf.before(l)},600));
})();
