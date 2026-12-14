/* Sugestões e erros sem conta: salva no Supabase (tabela feedback, só inserção). */
{
const URL_="https://mdtpkqlhkcneoojkjdac.supabase.co/rest/v1/rpc/send_feedback",KEY="sb_publishable_YP2mxwU6-z2ZpTAK7qGXUQ_3mc1rFSN";
const hx=s=>String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const fi=document.getElementById("ficha");
function form(kind,p){fi.dataset.pid="";const erro=kind==="erro";
 fi.firstElementChild.innerHTML=`<div style="display:flex;justify-content:space-between;gap:8px"><h2 style="margin:0">${erro?"🚩 Reportar erro":"💡 Sugerir melhoria"}</h2><button class="ghost" data-fx>✕</button></div>
 ${erro&&p?`<p class="mut" style="margin:6px 0">Ponto: <b>${hx(p.nome)}</b>${p.bairro?" · "+hx(p.bairro):""}</p>`:""}<p class="mut" style="margin:4px 0;font-size:12px">Vai junto: ${erro&&p?"o item, ":""}a versão do app (${hx((window.R100&&R100.versao)||"")}) e o tipo de aparelho. Sem cadastro.</p>
 <label for="fbT" style="display:block;margin:10px 0 4px;font-weight:600">${erro?"O que está errado?":"O que você gostaria de ver no app?"}</label>
 <textarea id="fbT" class="sc" maxlength="2000" style="min-height:120px" placeholder="${erro?"Ex.: o cofre não abre com esse código, o local certo é…":"Ex.: queria um filtro de…"}"></textarea>
 <label for="fbC" style="display:block;margin:10px 0 4px;font-size:13px;color:var(--mut)">Contato (opcional, se quiser resposta)</label>
 <input id="fbC" class="dbq" style="margin:0" maxlength="120" placeholder="@seu_insta, e-mail ou deixe vazio" autocomplete="off">
 <div class="fact"><button class="go" id="fbS">Enviar</button></div><p id="fbM" class="mut" role="status"></p>`;
 fi.classList.add("on");setTimeout(()=>document.getElementById("fbT").focus(),40);
 document.getElementById("fbS").onclick=async()=>{const t=document.getElementById("fbT").value.trim(),m=document.getElementById("fbM"),b=document.getElementById("fbS");
  if(t.length<3){m.textContent="Escreva um pouco mais.";return}
  b.disabled=true;m.textContent="Enviando…";
  try{const r=await fetch(URL_,{method:"POST",headers:{apikey:KEY,"Content-Type":"application/json"},body:JSON.stringify({p_kind:kind,p_texto:t+"\n\n[app "+((window.R100&&R100.versao)||"?")+" · "+(navigator.userAgent.match(/iPhone|Android|Windows|Mac/)||["?"])[0]+"]",p_ponto_id:p?p.id:null,p_ponto_nome:p?p.nome:null,p_contato:document.getElementById("fbC").value.trim()||null})});
   if(!r.ok)throw new Error(r.status);
   fi.firstElementChild.innerHTML=`<div style="text-align:center;padding:10px"><div style="font-size:48px">💌</div><h2>Valeu!</h2><p class="mut">Recebido. ${erro?"Vou conferir e corrigir na próxima atualização.":"Sua ideia entrou na lista."}</p><button class="go" data-fx>Fechar</button></div>`}
  catch(e){b.disabled=false;m.textContent="Não deu para enviar agora. Confira a internet e tente de novo."}}}
window.R100.feedback=form;
/* troca os botões antigos (que abriam o GitHub) */
const sug=document.getElementById("nSug");if(sug){const n=sug.cloneNode(true);sug.replaceWith(n);n.onclick=()=>form("sugestao")}
document.addEventListener("click",e=>{const r=e.target.closest("[data-fr]");if(!r)return;e.preventDefault();e.stopImmediatePropagation();const p=window.R100.byId(fi.dataset.pid);form("erro",p)},true);
const nv=document.querySelector("#novidades .card:last-child .mut");if(nv)nv.textContent="Escreva direto aqui, sem precisar de conta. Para erro num ponto específico, use 🚩 na ficha do ponto.";
}
