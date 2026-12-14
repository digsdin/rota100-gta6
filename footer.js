/* Rodapé do app: quem desenvolveu, créditos das fontes e links úteis.
   Componente único no fim do <main>, visível nas telas principais
   (Hoje, Jornada, Pro, Novidades, Configurações e Termos) e oculto no
   mapa em tela cheia e nas listas longas, para não atrapalhar. */
(()=>{
const main=document.querySelector("main");if(!main)return;
const ver=()=>((window.R100&&window.R100.versao)||"");
const f=document.createElement("footer");f.id="rodape";f.setAttribute("aria-label","Rodapé: créditos e informações do Rota 100%");
f.innerHTML=`
<div class="rdTop"><img src="logo.svg" alt="" width="40" height="40">
<div><b>Rota <span class="brand100">100%</span></b><small>Guia de rota sem spoiler</small></div></div>
<p class="rdDev">Desenvolvido por <b>Diego</b>, com o <b>Claude</b> e o <b>Muse</b>.</p>
<p>Núcleo grátis para sempre — rota, mapa (também offline), checklist e avisos de perdível. O <b>Rota 100% Pro</b> é uma camada opcional, para quem quiser mais.</p>
<p class="rdFan">App de fã, não oficial. Sem vínculo com a Rockstar Games ou a Take-Two Interactive. Nomes e marcas de GTA pertencem aos donos.</p>
<p class="rdCred">Dados de mapa e posições: <a href="https://github.com/fbritoferreira/gta6" target="_blank" rel="noopener">Open GTA 6 Map (fbritoferreira)</a>, CC BY 4.0 · <a href="https://map.gtadb.org" target="_blank" rel="noopener">GTADB / Map GTA contributors (YANIS v18)</a>, CC BY 4.0. Fotos dos locais com crédito na ficha de cada item; prints da comunidade com autorização e moderação.</p>
<nav class="rdLinks" aria-label="Links do rodapé">
<button type="button" data-go="termos">Termos e privacidade</button>
<button type="button" data-go="config" data-fontes="1">Fontes e licenças</button>
<button type="button" data-go="pro">Rota 100% Pro</button>
<button type="button" data-go="novidades">Novidades</button>
</nav>
<p class="rdVer">Rota 100% · versão <span id="rdVer"></span> · 2026</p>`;
main.appendChild(f);
const st=document.createElement("style");st.textContent=`
#rodape{margin:28px 0 4px;padding:20px 18px 14px;border:1px solid var(--ln,#ffffff1f);border-radius:18px;background:linear-gradient(180deg,#141033,#0d1021);color:var(--mut,#aab);font-size:13.5px;line-height:1.55}
#rodape p{margin:8px 0}
#rodape a{color:#22d3ee}
.rdTop{display:flex;align-items:center;gap:12px}
.rdTop b{font-size:20px;color:#fff;letter-spacing:.02em}
.rdTop small{display:block;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#ff8a3d;margin-top:2px}
.rdDev{color:#e8eaf6}
.rdFan{border-left:3px solid #ff2e88;padding-left:10px}
.rdCred{font-size:12.5px}
.rdLinks{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 4px}
.rdLinks button{min-height:44px;padding:10px 14px;border-radius:12px;border:1px solid var(--ln,#ffffff2a);background:#ffffff0d;color:#e8eaf6;font:600 13.5px Inter,system-ui,sans-serif;cursor:pointer}
.rdLinks button:hover{border-color:#ff2e88}
.rdLinks button:focus-visible,#rodape a:focus-visible{outline:2px solid #22d3ee;outline-offset:2px}
.rdVer{text-align:center;font-size:12px;opacity:.85;margin-top:12px}
@media(max-width:480px){#rodape{padding:16px 14px 10px}.rdLinks button{flex:1 1 42%}}`;
document.head.appendChild(st);
const setVer=()=>{const s=f.querySelector("#rdVer");if(s)s.textContent=ver()};
setVer();setTimeout(setVer,600);
f.addEventListener("click",e=>{
 const b=e.target.closest("[data-go]");if(!b)return;
 const nb=document.querySelector(`#side nav button[data-v="${b.dataset.go}"]`);
 if(nb)nb.click();
 if(b.dataset.fontes)setTimeout(()=>{const d=document.getElementById("cfFontes");if(d){d.open=true;d.scrollIntoView({block:"start",behavior:"smooth"})}},180);
 else window.scrollTo({top:0,behavior:"smooth"});
});
const SHOW=new Set(["home","jornada","pro","novidades","config","termos"]);
const sync=()=>{const on=main.querySelector(".view.on");f.hidden=!(on&&SHOW.has(on.id));if(!f.hidden)setVer()};
new MutationObserver(sync).observe(main,{attributes:true,attributeFilter:["class"],subtree:true});
document.addEventListener("click",()=>setTimeout(sync,60));
sync();setTimeout(sync,800);
})();
