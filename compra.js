/* Rota 100% — acesso de comprador (etapa 2 das vendas). Ainda DESLIGADO para o público: só abre por #comprador.
   Login por código no e-mail (Supabase Auth). Quem diz se a pessoa comprou é o servidor (comprador_status),
   a partir do e-mail verificado no login e do registro da Cakto; nada aqui no navegador libera acesso.
   Guardado no aparelho: a sessão do login (r100sess) e um id aleatório do aparelho (r100ap). O progresso não muda. */
(()=>{
const SB="https://mdtpkqlhkcneoojkjdac.supabase.co",KEY="sb_publishable_YP2mxwU6-z2ZpTAK7qGXUQ_3mc1rFSN";
const ls={g:k=>{try{return localStorage.getItem(k)}catch(e){return null}},s:(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}}};
const hdr=t=>({apikey:KEY,"Content-Type":"application/json",...(t?{Authorization:"Bearer "+t}:{})});
const post=(p,b,t)=>fetch(SB+p,{method:"POST",headers:hdr(t),body:JSON.stringify(b||{})});
const emailOk=e=>/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(e);

/* id do aparelho: aleatório, criado aqui; o servidor só vê o hash */
async function aparelho(){let a=ls.g("r100ap");if(!a||!/^[0-9a-f]{64}$/.test(a)){const b=new Uint8Array(32);crypto.getRandomValues(b);a=[...b].map(x=>x.toString(16).padStart(2,"0")).join("");ls.s("r100ap",a)}
 const h=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(a));return [...new Uint8Array(h)].map(x=>x.toString(16).padStart(2,"0")).join("")}

function lerSess(){try{const s=JSON.parse(ls.g("r100sess")||"null");return s&&s.access_token&&s.refresh_token?s:null}catch(e){return null}}
function gravar(j){if(!j||!j.access_token)return null;const s={access_token:j.access_token,refresh_token:j.refresh_token,expires_at:j.expires_at||Math.floor(Date.now()/1e3)+(j.expires_in||3600),email:j.user&&j.user.email||""};ls.s("r100sess",JSON.stringify(s));return s}
async function sessao(){let s=lerSess();if(!s)return null;
 if(s.expires_at-60>Date.now()/1e3)return s;
 const r=await post("/auth/v1/token?grant_type=refresh_token",{refresh_token:s.refresh_token});
 if(!r.ok){if(r.status>=400&&r.status<500)ls.s("r100sess",null);return null}
 return gravar(await r.json())}

/* status no servidor: ok | sem_compra | limite | sem_login | offline */
async function status(){if(!navigator.onLine)return "offline";const s=await sessao().catch(()=>null);if(!s)return "sem_login";
 try{const r=await post("/rest/v1/rpc/comprador_status",{p_aparelho:await aparelho()},s.access_token);if(r.status===401){ls.s("r100sess",null);return "sem_login"}
  if(!r.ok)return "offline";return await r.json()}catch(e){return "offline"}}
async function enviarCodigo(email){const r=await post("/auth/v1/otp",{email,create_user:true});return r.ok?"ok":r.status===429?"espera":"erro"}
async function verificar(email,token){const r=await post("/auth/v1/verify",{type:"email",email,token});if(!r.ok)return r.status===429?"espera":"codigo";gravar(await r.json());return "ok"}
async function sair(){const s=lerSess();ls.s("r100sess",null);if(s)post("/auth/v1/logout",{},s.access_token).catch(()=>{})}
async function liberar(){const s=await sessao();if(!s)return "sem_login";const r=await post("/rest/v1/rpc/comprador_liberar_aparelhos",{p_aparelho:await aparelho()},s.access_token);return r.ok?await r.json():"erro"}
window.R100Compra={status,sessao,sair};

/* ===== tela ===== */
const fi=document.getElementById("ficha");if(!fi)return;
let email="",fase="email",msg="";
const TXT={ok:"✅ Compra encontrada. Seu acesso está ativo neste aparelho.",
 sem_compra:"Não achamos uma compra ativa ligada a este e-mail. Use o mesmo e-mail da compra na Cakto. Se a compra foi reembolsada, o acesso foi encerrado.",
 limite:"Seu acesso já está em uso em 3 aparelhos. Se quiser usar aqui, toque em “Usar neste aparelho”: os outros precisarão entrar de novo.",
 offline:"Sem conexão agora. Tente de novo quando a internet voltar.",sem_login:""};
const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
async function draw(){const s=lerSess();fi.dataset.pid="";
 let h=`<div style="display:flex;justify-content:space-between;gap:8px"><h2 style="margin:0">🔑 Acesso de comprador</h2><button class="ghost" data-cx aria-label="Fechar">✕</button></div>`;
 if(s){const st=await status();
  h+=`<p>Entrou como <b>${esc(s.email)}</b>.</p><p role="status" id="cpMsg">${esc(TXT[st]||msg)}</p>
  <div class="fact">${st==="limite"?`<button class="go" data-cl>Usar neste aparelho</button>`:""}<button class="ghost" data-cs>Sair deste aparelho</button></div>`}
 else if(fase==="email"){h+=`<p class="mut">Já comprou? Entre com o <b>mesmo e-mail da compra</b>. Enviamos um código para você, sem senha.</p>
  <label for="cpE" class="proLb">Seu e-mail</label><input id="cpE" class="dbq" type="email" inputmode="email" autocomplete="email" maxlength="200" value="${esc(email)}">
  <div class="fact"><button class="go" data-ce>Enviar código</button></div><p role="status" class="mut" id="cpMsg">${esc(msg)}</p>`}
 else{h+=`<p class="mut">Se <b>${esc(email)}</b> estiver certo, o código chega em instantes. Confira também o spam.</p>
  <label for="cpT" class="proLb">Código do e-mail</label><input id="cpT" class="dbq" inputmode="numeric" autocomplete="one-time-code" maxlength="10">
  <div class="fact"><button class="go" data-cv>Entrar</button><button class="ghost" data-cb>Trocar e-mail</button></div><p role="status" class="mut" id="cpMsg">${esc(msg)}</p>`}
 fi.firstElementChild.innerHTML=h;fi.classList.add("on");const i=fi.querySelector("#cpE,#cpT");if(i)i.focus()}
const abrir=()=>{msg="";draw()};window.R100Compra.abrir=abrir;
fi.addEventListener("click",async e=>{const t=e.target;
 if(t.closest("[data-cx]")){fi.classList.remove("on");return}
 if(t.closest("[data-ce]")){email=(fi.querySelector("#cpE").value||"").trim().toLowerCase();
  if(!emailOk(email)){msg="Esse e-mail parece incompleto. Confere e tenta de novo.";return draw()}
  if(!navigator.onLine){msg=TXT.offline;return draw()}
  t.disabled=true;const r=await enviarCodigo(email).catch(()=>"erro");
  /* mesma mensagem para quem comprou e para quem não comprou: o código vai para qualquer e-mail válido */
  if(r==="ok"){fase="codigo";msg=""}else msg=r==="espera"?"Muitos pedidos seguidos. Espere um minuto e tente de novo.":"Não deu para enviar agora. Tente de novo daqui a pouco.";return draw()}
 if(t.closest("[data-cv]")){const c=(fi.querySelector("#cpT").value||"").replace(/\D/g,"");if(c.length<6){msg="O código tem 6 dígitos (ou mais). Confira no e-mail.";return draw()}
  t.disabled=true;const r=await verificar(email,c).catch(()=>"erro");
  if(r==="ok"){fase="email";msg=""}else msg=r==="espera"?"Muitas tentativas. Espere um minuto.":"Código errado ou vencido. Confira ou peça outro.";return draw()}
 if(t.closest("[data-cb]")){fase="email";msg="";return draw()}
 if(t.closest("[data-cs]")){await sair();fase="email";msg="Você saiu deste aparelho. Seu progresso continua salvo aqui.";return draw()}
 if(t.closest("[data-cl]")){t.disabled=true;await liberar().catch(()=>{});return draw()}
});
const viaHash=()=>{if(location.hash==="#comprador")abrir()};
addEventListener("hashchange",viaHash);addEventListener("load",()=>setTimeout(viaHash,60));
})();
