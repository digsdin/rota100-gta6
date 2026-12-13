{
const side=document.getElementById("side"),scrim=document.getElementById("scrim"),mBtn=document.getElementById("mBtn");
const mob=()=>matchMedia("(max-width:999px)").matches;
function open(o){side.classList.toggle("open",o);scrim.classList.toggle("on",o);mBtn.setAttribute("aria-expanded",o);if(o){const f=side.querySelector("nav button.on")||side.querySelector("nav button");if(f)f.focus()}}
const sbT=document.getElementById("sbT");const sb=v=>{document.body.classList.toggle("nosb",v);sbT.textContent=v?"☰":"⟨";try{localStorage.setItem("gta6nosb",v?1:0)}catch(e){}};sbT.onclick=()=>sb(!document.body.classList.contains("nosb"));try{if(localStorage.getItem("gta6nosb")==="1")sb(true)}catch(e){}
mBtn.onclick=()=>open(true);document.getElementById("bMore").onclick=()=>open(true);scrim.onclick=()=>open(false);
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&side.classList.contains("open")){open(false);mBtn.focus()}});
const lab=v=>{const b=side.querySelector(`nav button[data-v="${v}"]`);return b?b.textContent.replace(/^[^\p{L}\d]+/u,"").trim():""};
function sync(v){document.querySelectorAll("nav button[data-v]").forEach(b=>b.classList.toggle("on",b.dataset.v===v));document.getElementById("tbSec").textContent=lab(v);try{history.replaceState(null,"","#"+v)}catch(e){}}
document.addEventListener("click",e=>{const t=e.target.closest("nav button[data-v]");if(!t)return;sync(t.dataset.v);if(mob())open(false)});
document.getElementById("liveBtn").addEventListener("click",()=>{if(mob())open(false)});
const pct=document.getElementById("pct"),tp=document.getElementById("tbPct");const cp=()=>tp.textContent=pct.textContent;new MutationObserver(cp).observe(pct,{childList:true,characterData:true,subtree:true});cp();
const h=location.hash.slice(1);if(h&&document.getElementById(h)&&side.querySelector(`nav button[data-v="${h}"]`))side.querySelector(`nav button[data-v="${h}"]`).click();
addEventListener("hashchange",()=>{const v=location.hash.slice(1);const b=side.querySelector(`nav button[data-v="${v}"]`);if(b&&!b.classList.contains("on"))b.click()});
}
