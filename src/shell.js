// Shared lightweight shell for hosted and standalone pages. Scientific models load separately on interactive routes.
function atlasMountShell(route,title,url){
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
      location.href = url("search") + "?q=" + encodeURIComponent(q);
    };
  });
}
function atlasRestoreTheme(){try{const t=localStorage.getItem("ec-theme");if(t)document.documentElement.dataset.theme=t;}catch{}}
