// Shared lightweight shell for hosted and standalone pages. Scientific models load separately on interactive routes.
function atlasMountShell(route,title,url){
  atlasNavInstall(url);
  document.querySelector(".brand")?.setAttribute("aria-label","ElectroChem Atlas home");
  document.title =
    (route===""?"Interactive Electrochemistry Encyclopedia":title || "Page unavailable") + " · ElectroChem Atlas";
  document.querySelector("#menu").onclick = (e) => {
    let open = document.body.classList.toggle("open");
    e.currentTarget.setAttribute("aria-expanded", open);
  };
  document.body.classList.remove("open");
  document.querySelector("#side")?.addEventListener("click",e=>{if(e.target.closest("a")){document.body.classList.remove("open");document.querySelector("#menu").setAttribute("aria-expanded","false");}});
  document.onkeydown=e=>{if(e.key==="Escape"&&document.body.classList.contains("open")){document.body.classList.remove("open");const m=document.querySelector("#menu");m.setAttribute("aria-expanded","false");m.focus();}};
  document.querySelector("#theme").onclick = () => {
    let dark =
      getComputedStyle(document.documentElement)
        .getPropertyValue("--mode")
        .trim() === "dark";
    document.documentElement.dataset.theme = dark ? "light" : "dark";
    try {
      localStorage.setItem("ec-theme", dark ? "light" : "dark");
    } catch {}
  };
  document.querySelectorAll("form.search").forEach((form) => {
    form.onsubmit = (e) => {
      e.preventDefault();
      let q = form.elements.q.value;
      const target=url("search")+"?q="+encodeURIComponent(q);
      atlasNavPrepare(new URL(target,location.href).href);
      location.href=target;
    };
  });
}
function atlasRestoreTheme(){try{const t=localStorage.getItem("ec-theme");if(t)document.documentElement.dataset.theme=t;}catch{}}

// Each native history entry owns an Atlas position. Session storage shares the
// current branch and reading positions across hosted documents in this tab.
// Standalone files also work when session storage is denied.
const atlasNavKey="ec-atlas-navigation-v1";
let atlasNavActive=null,atlasNavMemory=null,atlasNavInstalled=false;
function atlasNavRead(){
  try{const raw=sessionStorage.getItem(atlasNavKey);if(raw)return JSON.parse(raw);}catch{}
  return atlasNavMemory;
}
function atlasNavWrite(record){
  atlasNavMemory=record;
  try{sessionStorage.setItem(atlasNavKey,JSON.stringify(record));}catch{}
}
function atlasNavSetState(entry){
  try{history.replaceState({...history.state,atlasNavigation:entry},"");}catch{}
}
function atlasNavRemember(){
  if(!atlasNavActive)return;
  if(location.href===atlasNavActive.url)atlasNavActive.y=window.scrollY;
  const record=atlasNavRead();
  if(record?.id!==atlasNavActive.id)return;
  record.positions[atlasNavActive.index]=atlasNavActive.y;
  // Bound stored reading positions; native history still handles older entries.
  const indexes=Object.keys(record.positions).map(Number);
  if(indexes.length>200)delete record.positions[indexes[0]];
  atlasNavWrite(record);
}
function atlasNavPrepare(target){
  if(!atlasNavActive||target===location.href)return;
  atlasNavRemember();
  const record=atlasNavRead();
  if(record?.id!==atlasNavActive.id)return;
  record.pending={from:atlasNavActive.url,to:target,index:atlasNavActive.index,at:Date.now()};
  atlasNavWrite(record);
}
function atlasNavControls(){
  const back=document.getElementById("atlas-back"),forward=document.getElementById("atlas-forward");
  if(!back||!forward)return;
  const record=atlasNavRead(),valid=atlasNavActive&&record?.id===atlasNavActive.id;
  back.disabled=!valid||atlasNavActive.index===0;
  forward.disabled=!valid||atlasNavActive.index>=record.max;
  back.onclick=()=>{atlasNavRemember();history.back();};
  forward.onclick=()=>{atlasNavRemember();history.forward();};
  // Where supported, the Navigation API can additionally detect a boundary
  // caused by leaving Atlas or opening a new tab.
  if(window.navigation&&location.protocol!=="file:"){
    if(!window.navigation.canGoBack)back.disabled=true;
    if(!window.navigation.canGoForward)forward.disabled=true;
  }
}
function atlasNavEnter(){
  const href=location.href;
  if(atlasNavActive?.url===href)return null;
  const previous=atlasNavActive;
  if(previous)atlasNavRemember();
  let record=atlasNavRead(),entry=history.state?.atlasNavigation,restore=null;
  const known=entry&&entry.url===href&&record?.id===entry.id;
  if(known){
    restore=record.positions[entry.index]??null;
    record.pending=null;
  }else{
    const pending=record?.pending;
    const navType=performance.getEntriesByType("navigation")[0]?.type;
    const clicked=pending&&pending.to===href&&Date.now()-pending.at<30000&&navType!=="back_forward"&&document.referrer&&pending.from.split("#")[0]===document.referrer.split("#")[0];
    const sameDocument=previous&&record?.id===previous.id;
    if(clicked||sameDocument){
      const index=(sameDocument?previous.index:pending.index)+1;
      for(const key of Object.keys(record.positions))if(Number(key)>=index)delete record.positions[key];
      record.max=index;
      entry={id:record.id,index,url:href};
    }else{
      const id=Date.now().toString(36)+Math.random().toString(36).slice(2);
      record={id,max:0,positions:{},pending:null};
      entry={id,index:0,url:href};
    }
    record.pending=null;
  }
  atlasNavActive={...entry,y:restore??window.scrollY};
  atlasNavWrite(record);
  atlasNavSetState(entry);
  atlasNavControls();
  return restore;
}
function atlasNavRestore(y){
  if(y===null)return;
  const href=location.href;
  // Wait until the route is rendered, without overriding a subsequent navigation.
  requestAnimationFrame(()=>{if(location.href===href)window.scrollTo(0,y);});
}
function atlasNavReplaceURL(href){
  if(atlasNavActive){
    atlasNavActive.url=new URL(href,location.href).href;
    const {id,index,url}=atlasNavActive;
    try{history.replaceState({...history.state,atlasNavigation:{id,index,url}},"",href);}catch{}
  }else{try{history.replaceState(history.state,"",href);}catch{}}
}
function atlasNavInstall(url){
  if(!atlasNavInstalled){
    atlasNavInstalled=true;
    if(document.documentElement.hasAttribute("data-single"))try{history.scrollRestoration="manual";}catch{}
    window.addEventListener("scroll",()=>{
      if(atlasNavActive?.url===location.href)atlasNavActive.y=window.scrollY;
    },{passive:true});
    window.addEventListener("pagehide",atlasNavRemember);
    window.addEventListener("pageshow",event=>{
      if(event.persisted){atlasNavActive=null;atlasNavEnter();}
      atlasNavControls();
    });
    if(!document.documentElement.hasAttribute("data-single")&&["","rights"].includes(document.documentElement.dataset.route))window.addEventListener("hashchange",()=>{const y=atlasNavEnter();if(y!==null)atlasNavRestore(y);});
    document.addEventListener("click",event=>{
      const a=event.target.closest?.("a[href]");
      if(!a||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||a.hasAttribute("download")||(a.target&&a.target!=="_self"))return;
      const dest=new URL(a.href,location.href);
      const home=new URL(url(""),location.href);
      if(dest.origin===home.origin&&dest.pathname.startsWith(home.pathname))atlasNavPrepare(dest.href);
    },true);
  }
  atlasNavEnter();
  atlasNavControls();
}
