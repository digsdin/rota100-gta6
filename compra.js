/* Rota 100% — acesso de comprador (etapa 2 das vendas). Ainda DESLIGADO para o público: só abre por #comprador.
   Login por LINK no e-mail (Supabase Auth, modelo padrão do e-mail: a pessoa clica e volta logada). Quem diz se a pessoa comprou é o servidor (comprador_status),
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
const VOLTA=location.origin+location.pathname;
async function enviarLink(email){const r=await post("/auth/v1/otp?redirect_to="+encodeURIComponent(VOLTA),{email,create_user:true});return r.ok?"ok":r.status===429?"espera":"erro"}
/* volta do link: o Supabase põe a sessão no fragmento (#access_token=...). Lê, guarda e limpa a URL na hora. */
let voltouDoLink=false;
(()=>{const h=location.hash.slice(1);if(!/(^|&)(access_token|error_description)=/.test(h))return;const q=new URLSearchParams(h);
 try{history.replaceState(null,"",location.pathname+location.search)}catch(e){}
 if(q.get("access_token")&&q.get("refresh_token")){gravar({access_token:q.get("access_token"),refresh_token:q.get("refresh_token"),expires_in:+q.get("expires_in")||3600,expires_at:+q.get("expires_at")||0,user:{email:""}});voltouDoLink=true}
 else voltouDoLink="erro"})();
async function email_(){const s=await sessao();if(!s)return "";if(s.email)return s.email;try{const r=await fetch(SB+"/auth/v1/user",{headers:hdr(s.access_token)});if(r.ok){const u=await r.json();s.email=u.email||"";ls.s("r100sess",JSON.stringify(s))}}catch(e){}return s.email||""}

/* cortesia: aparelho que já usava o app antes de fechar (registro no servidor, só o hash do id aleatório) */
const temProgresso=()=>{try{const v=JSON.parse(localStorage.getItem("gta6r2")||"{}");return Object.keys(v).some(k=>!["onbDone","onb","semMetricas","seenVer"].includes(k)&&v[k]&&(typeof v[k]!=="object"||Object.keys(v[k]).length))}catch(e){return false}};
async function cortesiaRegistrar(){if(!(window.R100_FLAGS&&window.R100_FLAGS.cortesia))return;if(!navigator.onLine||!temProgresso())return;let ult=ls.g("r100cort");if(ult===new Date().toISOString().slice(0,10))return;
 try{const r=await post("/rest/v1/rpc/cortesia_registrar",{p_aparelho:await aparelho()});if(r.ok){const j=await r.json();if(j==="ok")ls.s("r100cort",new Date().toISOString().slice(0,10))}}catch(e){}}
async function cortesia(){if(!navigator.onLine)return "offline";try{const r=await post("/rest/v1/rpc/cortesia_status",{p_aparelho:await aparelho()});return r.ok?await r.json():"offline"}catch(e){return "offline"}}
/* acesso: comprador com compra ativa OU aparelho com cortesia. Quem responde é sempre o servidor. */
async function acesso(){const c=await status();if(c==="ok"||c==="limite"||!(window.R100_FLAGS&&window.R100_FLAGS.cortesia))return c;const k=await cortesia();return k==="ok"?"cortesia":c==="offline"||k==="offline"?"offline":c}
addEventListener("load",()=>setTimeout(cortesiaRegistrar,4000));
async function sair(){const s=lerSess();ls.s("r100sess",null);if(s)post("/auth/v1/logout",{},s.access_token).catch(()=>{})}
async function liberar(){const s=await sessao();if(!s)return "sem_login";const r=await post("/rest/v1/rpc/comprador_liberar_aparelhos",{p_aparelho:await aparelho()},s.access_token);return r.ok?await r.json():"erro"}
window.R100Compra={status,sessao,sair,acesso,cortesia};

/* ===== tela ===== */
const fi=document.getElementById("ficha");if(!fi)return;
let email="",fase="email",msg=voltouDoLink==="erro"?"Esse link venceu ou já foi usado. Peça outro.":"";
const TXT={ok:"✅ Compra encontrada. Seu acesso está ativo neste aparelho.",
 sem_compra:"Não achamos uma compra ativa ligada a este e-mail. Use o mesmo e-mail da compra na Cakto. Se a compra foi reembolsada, o acesso foi encerrado.",
 limite:"Seu acesso já está em uso em 3 aparelhos. Se quiser usar aqui, toque em “Usar neste aparelho”: os outros precisarão entrar de novo.",
 offline:"Sem conexão agora. Tente de novo quando a internet voltar.",sem_login:""};
const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
async function draw(){const s=lerSess();fi.dataset.pid="";
 let h=`<div style="display:flex;justify-content:space-between;gap:8px"><h2 style="margin:0">🔑 Acesso de comprador</h2><button class="ghost" data-cx aria-label="Fechar">✕</button></div>`;
 if(s){const st=await status();
  const em=await email_();h+=`<p>Entrou como <b>${esc(em)}</b>.</p><p role="status" id="cpMsg">${esc(TXT[st]||msg)}</p>
  <div class="fact">${st==="limite"?`<button class="go" data-cl>Usar neste aparelho</button>`:""}<button class="ghost" data-cs>Sair deste aparelho</button></div>`}
 else if(fase==="email"){h+=`<p class="mut">Já comprou? Entre com o <b>mesmo e-mail da compra</b>. Enviamos um link de acesso, sem senha.</p>
  <label for="cpE" class="proLb">Seu e-mail</label><input id="cpE" class="dbq" type="email" inputmode="email" autocomplete="email" maxlength="200" value="${esc(email)}">
  <div class="fact"><button class="go" data-ce>Enviar link de acesso</button></div><p role="status" class="mut" id="cpMsg">${esc(msg)}</p>`}
 else{h+=`<p>Se <b>${esc(email)}</b> estiver certo, o link chega em instantes. Abra o e-mail <b>neste aparelho</b> e toque no link (o assunto pode vir em inglês). Confira também o spam.</p>
  <div class="fact"><button class="ghost" data-cb>Trocar e-mail</button></div><p role="status" class="mut" id="cpMsg">${esc(msg)}</p>`}
 fi.firstElementChild.innerHTML=h;fi.classList.add("on");const i=fi.querySelector("#cpE,#cpT");if(i)i.focus()}
const abrir=()=>{msg="";draw()};window.R100Compra.abrir=abrir;
fi.addEventListener("click",async e=>{const t=e.target;
 if(t.closest("[data-cx]")){fi.classList.remove("on");return}
 if(t.closest("[data-ce]")){email=(fi.querySelector("#cpE").value||"").trim().toLowerCase();
  if(!emailOk(email)){msg="Esse e-mail parece incompleto. Confere e tenta de novo.";return draw()}
  if(!navigator.onLine){msg=TXT.offline;return draw()}
  t.disabled=true;const r=await enviarLink(email).catch(()=>"erro");
  /* mesma mensagem para quem comprou e para quem não comprou: o link vai para qualquer e-mail válido */
  if(r==="ok"){fase="codigo";msg=""}else msg=r==="espera"?"Muitos pedidos seguidos. Espere um minuto e tente de novo.":"Não deu para enviar agora. Tente de novo daqui a pouco.";return draw()}
 if(t.closest("[data-cb]")){fase="email";msg="";return draw()}
 if(t.closest("[data-cs]")){await sair();fase="email";msg="Você saiu deste aparelho. Seu progresso continua salvo aqui.";return draw()}
 if(t.closest("[data-cl]")){t.disabled=true;await liberar().catch(()=>{});return draw()}
});
const viaHash=()=>{if(location.hash==="#comprador")abrir()};if(voltouDoLink)addEventListener("load",()=>setTimeout(abrir,80));
addEventListener("hashchange",viaHash);addEventListener("load",()=>setTimeout(viaHash,60));
})();
