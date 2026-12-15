{
const side=document.getElementById("side"),scrim=document.getElementById("scrim"),mBtn=document.getElementById("mBtn");
const mob=()=>matchMedia("(max-width:999px)").matches;
function openSide(o){side.classList.toggle("open",o);scrim.classList.toggle("on",o);mBtn.setAttribute("aria-expanded",o);if(o){const f=side.querySelector("nav button.on")||side.querySelector("nav button");if(f)f.focus()}}
const sbT=document.getElementById("sbT");const sb=v=>{document.body.classList.toggle("nosb",v);sbT.textContent=v?"☰":"⟨";try{localStorage.setItem("gta6nosb",v?1:0)}catch(e){}};sbT.onclick=()=>sb(!document.body.classList.contains("nosb"));try{if(localStorage.getItem("gta6nosb")==="1")sb(true)}catch(e){}
mBtn.onclick=()=>openSide(true);document.getElementById("bMore").onclick=()=>openSide(true);scrim.onclick=()=>openSide(false);
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&side.classList.contains("open")){openSide(false);mBtn.focus()}});
const lab=v=>{const b=side.querySelector(`nav button[data-v="${v}"]`);return b?b.textContent.replace(/^[^\p{L}\d]+/u,"").trim():""};
let viaHash=false;
function sync(v){document.querySelectorAll("nav button[data-v]").forEach(b=>b.classList.toggle("on",b.dataset.v===v));document.getElementById("tbSec").textContent=lab(v);const h="#"+({mapa:"rotamapa",mapa2:"mapa"}[v]||v);try{if(location.hash!==h){if(viaHash)history.replaceState(null,"",h);else history.pushState(null,"",h)}}catch(e){}}
document.addEventListener("click",e=>{const t=e.target.closest("nav button[data-v]");if(!t)return;sync(t.dataset.v);if(mob())openSide(false)});
document.getElementById("liveBtn").addEventListener("click",()=>{if(mob())openSide(false)});
const pct=document.getElementById("pct"),tp=document.getElementById("tbPct");const cp=()=>tp.textContent=pct.textContent;new MutationObserver(cp).observe(pct,{childList:true,characterData:true,subtree:true});cp();
const ALI={rotamapa:"mapa",trophies:"trofeus",mapa:"mapa2",hoje:"home",inicio:"home",colecoes:"db",garagem:"garagem"};const alvo=v=>{const b=side.querySelector(`nav button[data-v="${ALI[v]||v}"]`);return b};
addEventListener("load",()=>setTimeout(()=>{const h=location.hash.slice(1);const b=h&&alvo(h);if(b&&!b.classList.contains("on")){viaHash=true;b.click();viaHash=false}},30));
addEventListener("hashchange",()=>{const v=location.hash.slice(1);if(v.startsWith("item="))return;const b=alvo(v)||side.querySelector(`nav button[data-v="${v}"]`);if(b&&!b.classList.contains("on")){viaHash=true;b.click();viaHash=false}});
}
