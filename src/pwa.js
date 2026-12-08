// Browser installation and offline status; no account or external service.
(()=>{
 const root=document.documentElement;
 const base=new URL(root.dataset.base||"./",location.href);
 if(root.hasAttribute("data-single")||!/^https?:$/.test(location.protocol))return;
 const button=document.getElementById("install-atlas"),status=document.getElementById("install-status"),offline=document.getElementById("offline-status");
 let promptEvent=null;
 const standalone=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
 function refresh(){
  if(button)button.hidden=standalone();
  if(status)status.textContent=standalone()?"Installed · use the Atlas icon to return home.":promptEvent?"Ready to install from this page.":"Android / desktop: browser menu → Install app. iPhone / iPad: Share → Add to Home Screen (Open as Web App where offered).";
 }
 window.addEventListener("beforeinstallprompt",event=>{event.preventDefault();promptEvent=event;refresh();});
 window.addEventListener("appinstalled",()=>{promptEvent=null;refresh();if(status)status.textContent="Atlas installed. Open it from your home screen or app launcher.";});
 if(button)button.addEventListener("click",async()=>{
  if(!promptEvent){refresh();return;}
  const p=promptEvent;promptEvent=null;
  try{await p.prompt();await p.userChoice;}catch{}refresh();
 });
 refresh();
 if(!("serviceWorker" in navigator)||!window.isSecureContext){if(offline)offline.textContent="Offline installation requires a supported browser and HTTPS.";return;}
 if(offline)offline.textContent="Preparing offline library…";
 const prepare=()=>navigator.serviceWorker.register(new URL("sw.js",base),{scope:base.href}).then(async registration=>{
  if(offline)offline.textContent=registration.active?"Offline library available on this device.":"Preparing the full library for offline use…";
  const update=()=>{
   if(offline)offline.textContent=registration.waiting?"New version downloaded. Close all Atlas tabs, then reopen to update.":"Offline library available on this device.";
  };
  navigator.serviceWorker.ready.then(update);
  registration.addEventListener("updatefound",()=>{
   const worker=registration.installing;if(!worker)return;
   worker.addEventListener("statechange",()=>{
    if(worker.state==="installed")update();
    if(worker.state==="redundant"&&offline)offline.textContent="Offline preparation did not finish. Reopen online to retry.";
   });
  });
  navigator.serviceWorker.addEventListener("controllerchange",update);
 }).catch(()=>{if(offline)offline.textContent="Offline preparation unavailable; use the downloadable offline edition instead.";});
 const schedule=()=>{if("requestIdleCallback" in window)requestIdleCallback(prepare,{timeout:1500});else setTimeout(prepare,0);};if(document.readyState==="complete")schedule();else window.addEventListener("load",schedule,{once:true});
})();
