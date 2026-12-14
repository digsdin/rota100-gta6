/* Sincronia do progresso entre aparelhos (Supabase). O código do aparelho é a chave: quem tem o código vê e altera o progresso. */
{
const URL_="https://mdtpkqlhkcneoojkjdac.supabase.co/rest/v1/rpc/",KEY="sb_publishable_YP2mxwU6-z2ZpTAK7qGXUQ_3mc1rFSN";
const KEYS=["gta6r2","gta6found","gta6custom"];
const ls={g:k=>{try{return localStorage.getItem(k)}catch(e){return null}},s:(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}}};
const rpc=(fn,body)=>fetch(URL_+fn,{method:"POST",headers:{apikey:KEY,"Content-Type":"application/json"},body:JSON.stringify(body)}).then(r=>{if(!r.ok)return r.text().then(t=>{throw new Error(r.status+" "+t.slice(0,120))});return r.json()});
const uuid=()=>crypto.randomUUID?crypto.randomUUID():"10000000-1000-4000-8000-100000000000".replace(/[018]/g,c=>(c^crypto.getRandomValues(new Uint8Array(1))[0]&15>>c/4).toString(16));
const isU=s=>/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(s);
let id=ls.g("gta6sync"),on=ls.g("gta6syncOn")==="1",last="",st="";
const snap=()=>JSON.stringify(Object.fromEntries(KEYS.map(k=>[k,ls.g(k)])));
const setSt=t=>{st=t;const e=document.getElementById("syS");if(e)e.textContent=t;const b=document.getElementById("syBtn");if(b)b.textContent=on?"☁️ "+(t.startsWith("✓")?"Sincronizado":t.startsWith("⚠")?"Sem conexão":"Sincronizando"):"☁️ Sincronizar"};
function apply(data){let ch=false;KEYS.forEach(k=>{const v=data[k]==null?null:data[k];if(ls.g(k)!==v){ls.s(k,v);ch=true}});return ch}
async function pull(reloadIfChanged){const r=await rpc("get_progress",{p_id:id});if(r&&r[0]&&r[0].data){const ch=apply(r[0].data);last=snap();if(ch&&reloadIfChanged){location.reload();return true}}return false}
/* mescla em 3 vias: o que mudou aqui desde a última sincronia entra por cima do que está na nuvem; o resto vem da nuvem.
   Assim dois aparelhos marcando coisas diferentes não apagam um ao outro (inclusive desmarcar). */
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const obj=v=>v&&typeof v==="object"&&!Array.isArray(v);
function m3(b,l,r){if(eq(l,b))return r;if(eq(r,b)||eq(l,r))return l;if(obj(l)&&obj(r)){const o={},B=obj(b)?b:{};new Set([...Object.keys(l),...Object.keys(r)]).forEach(k=>{const v=m3(B[k],l[k],r[k]);if(v!==undefined)o[k]=v});return o}return l}
const pj=t=>{try{return t==null?null:JSON.parse(t)}catch(e){return t}};
function mescla(base,loc,rem){const o={};KEYS.forEach(k=>{const v=m3(pj(base[k]),pj(loc[k]),pj(rem[k]));o[k]=v==null?null:(typeof v==="string"?v:JSON.stringify(v))});return o}
window.R100Sync={m3,mescla};
async function push(){const s=snap();if(s===last)return;let dados=JSON.parse(s);
 try{const r=await rpc("get_progress",{p_id:id});const rem=r&&r[0]&&r[0].data;
  if(rem&&JSON.stringify(rem)!==last){const m=mescla(last?JSON.parse(last):{},dados,rem);if(JSON.stringify(m)!==s){dados=m;apply(m)}}}catch(e){throw e}
 await rpc("put_progress",{p_id:id,p_data:dados});last=JSON.stringify(dados);if(last!==s){location.reload();return}setSt("✓ Salvo na nuvem "+new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}))}
async function start(){if(!on||!id)return;setSt("Sincronizando…");
 try{const r=await rpc("get_progress",{p_id:id});
  if(r&&r[0]&&r[0].data){if(ls.g("gta6syncDirty")!=="1"){const ch=apply(r[0].data);last=snap();if(ch){location.reload();return}}else{last="";await push()}}
  else{last="";await push()}
  ls.s("gta6syncDirty",null);setSt("✓ Sincronizado");}catch(e){setSt(navigator.onLine?"⚠ A nuvem não respondeu agora. Seu progresso está salvo aqui e eu tento de novo sozinho.":"⚠ Sem internet. Seu progresso está salvo aqui e sobe quando a conexão voltar.");console.error("sync",e)}
}
setInterval(async()=>{if(!on||!id)return;if(snap()!==last){ls.s("gta6syncDirty","1");try{await push();ls.s("gta6syncDirty",null)}catch(e){setSt(navigator.onLine?"⚠ A nuvem não respondeu. Tento de novo em instantes.":"⚠ Sem internet. Salvo aqui; sobe quando voltar.")}}},3000);
addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&on&&id&&ls.g("gta6syncDirty")!=="1")pull(true).catch(()=>{})});

/* UI */
const bar=document.getElementById("capBar");
const btn=document.createElement("button");btn.id="syBtn";btn.className="miss ok";btn.style.marginLeft="0";btn.type="button";
const mb=document.getElementById("missBtn");if(bar)(mb?mb.before(btn):bar.appendChild(btn));
const fi=document.getElementById("ficha");
function modal(){fi.dataset.pid="";fi.firstElementChild.innerHTML=`<div style="display:flex;justify-content:space-between;gap:8px"><h2 style="margin:0">☁️ Sincronizar</h2><button class="ghost" data-fx>✕</button></div>
<p class="mut">Seu progresso fica salvo na nuvem e aparece igual no celular e no PC. Não precisa de conta: o <b>código do aparelho</b> é a sua chave. Guarde-o e não compartilhe, porque quem tem o código pode ver e mudar o seu progresso.</p>
${on&&id?`<p>Status: <b id="syS">${st||"…"}</b></p>
<p style="margin:6px 0 2px">Seu código:</p><code id="syCode" style="display:block;background:#0f2f3b;color:var(--tl);padding:10px;border-radius:8px;font:700 14px ui-monospace,monospace;word-break:break-all">${id}</code>
<div class="fact"><button class="go" data-sc>Copiar código</button><button class="ghost" data-so>Desligar neste aparelho</button></div>
<p class="mut" style="margin-top:14px">No outro aparelho, abra o app, toque em ☁️ e escolha "Já tenho um código".</p>`
:`<div class="fact"><button class="go" data-sn>Ligar e criar meu código</button></div>
<p style="margin:14px 0 4px"><b>Já tenho um código</b> (vem do outro aparelho)</p><input id="syIn" class="dbq" placeholder="cole o código aqui" autocomplete="off">
<p class="mut" style="font-size:12px">O progresso salvo no código substitui o deste aparelho.</p><div class="fact"><button class="go" data-su>Usar este código</button></div><p id="syErr" class="mut"></p>`}`;fi.classList.add("on")}
btn.onclick=modal;
fi.addEventListener("click",async e=>{
 if(e.target.closest("[data-sn]")){id=uuid();on=true;ls.s("gta6sync",id);ls.s("gta6syncOn","1");last="";modal();await start();modal()}
 if(e.target.closest("[data-sc]")){try{await navigator.clipboard.writeText(id);e.target.textContent="Copiado ✓"}catch(err){const r=document.createRange();r.selectNode(document.getElementById("syCode"));getSelection().removeAllRanges();getSelection().addRange(r)}}
 if(e.target.closest("[data-so]")){on=false;ls.s("gta6syncOn",null);setSt("");modal()}
 if(e.target.closest("[data-su]")){const v=document.getElementById("syIn").value.trim(),er=document.getElementById("syErr");
  if(!isU(v)){er.textContent="Esse código não parece certo. Copie de novo do outro aparelho.";return}
  er.textContent="Buscando…";try{const r=await rpc("get_progress",{p_id:v});if(!r||!r[0]){er.textContent="Não achei progresso com esse código. Confira se o outro aparelho está com a sincronia ligada.";return}
   id=v;on=true;ls.s("gta6sync",id);ls.s("gta6syncOn","1");ls.s("gta6syncDirty",null);apply(r[0].data);location.reload()}catch(err){er.textContent="Sem conexão agora. Tente de novo."}}
});
setSt(st);start();
}
