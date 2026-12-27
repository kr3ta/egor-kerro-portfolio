const projects = [
  { title: "Medusa", artist: "Oneheart & Juno & Baby Jane", status: "alternative", image: "medusa.jpg", kind: "Cover artwork", filters: ["covers"] },
  { title: "ICEMAN", artist: "Drake", status: "alternative", image: "work-11.jpg", kind: "Cover artwork", filters: ["covers"] },
  { title: "Лужники 2026", artist: "Ваня Дмитриенко", slides: ["luzhniki-1","luzhniki-2","luzhniki-3","luzhniki-4"], kind: "Merch design", filters: ["merch"] },
  { title: "Лужники", artist: "Ваня Дмитриенко", slides: ["poster"], kind: "Poster", filters: ["posters"] },
  { title: "Take You", artist: "Ostaprod", slides: ["take-you"], kind: "Cover artwork", filters: ["covers"] },
  { title: "Unused", artist: "Yanix", slides: ["yanix-1","yanix-2","yanix-3"], kind: "Merch design", filters: ["merch"] },
  { title: "След", artist: "Ваня Дмитриенко", slides: ["sled"], kind: "Merch design", filters: ["merch"] },
  { title: "Arman Tsarukyan", status: "unofficial", slides: ["arman"], kind: "Merch design", filters: ["merch"] },
  { title: "Mr. Who", status: "unofficial", slides: ["unofficial"], kind: "Merch design", filters: ["merch"] },
  { title: "Lamanche Payments", slides: ["lamanche"], kind: "Merch design", filters: ["merch"] },
  { title: "Недоступна", artist: "Ваня Дмитриенко", image: "work-01.jpg", kind: "Cover artwork", filters: ["covers"] },
  { title: "DND", artist: "Lameek", image: "work-02.jpg", kind: "Cover artwork", filters: ["covers"] },
  { title: "Лето", artist: "Забей Лерочка", image: "work-03.jpg", kind: "Cover artwork", filters: ["covers"] },
  { title: "Переезжай ко мне", artist: "Забей Лерочка", image: "work-04.jpg", kind: "Cover artwork", filters: ["covers"] },
  { title: "След", artist: "Ваня Дмитриенко", image: "work-05.jpg", kind: "Cover artwork", filters: ["covers"] },
  { title: "В округе", artist: "Тима Белорусских", image: "work-06.jpg", kind: "Cover artwork", filters: ["covers"] },
  { title: "Rayman", artist: "Rayman", image: "work-07.jpg", kind: "Cover artwork", filters: ["covers"] },
  { title: "Need", artist: "Ostaprod", image: "work-08.jpg", kind: "Cover artwork", filters: ["covers"] },
  { title: "Дождь", artist: "Ваня Дмитриенко", image: "work-09.jpg", kind: "Cover artwork", filters: ["covers"] },
  { title: "Back Door", artist: "Heart Wave", image: "work-10.jpg", kind: "Cover artwork", filters: ["covers"] },
  { title: "Цветаева", artist: "Ваня Дмитриенко", image: "work-12.jpg", kind: "Cover artwork", filters: ["covers"] },
  { title: "Not My Thing", artist: "Ostaprod", image: "work-13.jpg", kind: "Cover artwork", filters: ["covers"] },
  { title: "Далеко", artist: "Молодой Бокал", image: "work-14.jpg", kind: "Cover artwork", filters: ["covers"] },
  { title: "Ртуть", artist: "Ваня Дмитриенко", image: "work-15.jpg", kind: "Cover artwork", filters: ["covers"] },
  { title: "Юность", artist: "Яна Ткачева", image: "work-16.jpg", kind: "Cover artwork", filters: ["covers"] },
];

const grid = document.querySelector("#project-grid");

if (grid) {
  const filterButtons = [...document.querySelectorAll("[data-filter]")];
  const emptyState = document.querySelector("#empty-state");
  const viewer = document.querySelector("#project-viewer");
  const gallery = document.querySelector("#viewer-gallery");
  const viewerTitle = document.querySelector("#viewer-title");
  const viewerSubtitle = document.querySelector("#viewer-subtitle");
  let visibleProjects = projects;
  let activeIndex = 0;

  let opener;
  const positions = new Map();
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");

  function projectTitle(project) {
    return project.status ? `${project.title} (${project.status})` : project.title;
  }

  function mount(host, project, index, modal = false) {
    const files = project.slides?.map(name => name + ".jpg") || [project.image];
    const title = projectTitle(project);
    const subtitle = project.artist || project.kind;
    const label = title + " · " + subtitle;
    const multi = files.length > 1;
    host.innerHTML = `
      <div class="strip">
        ${files.map((file,i) => `
          <a href="assets/work/${file}" aria-label="View ${label}, ${i+1} of ${files.length}">
            <img src="assets/work/${file}" alt="${label} — ${project.kind}, ${i+1}" loading="${modal || index < 6 ? "eager" : "lazy"}" draggable="false">
          </a>`).join("")}
      </div>
      ${modal ? "" : `<div class="project-meta">
        <span><span class="project-title">${title}</span><span class="project-category">${subtitle}</span></span>
        <span class="project-index">${String(index+1).padStart(2,"0")}</span>
      </div>`}
      ${multi ? `<button class="step back" aria-label="Previous slide"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l8 7-8 7"/></svg></button>
        <button class="step forward" aria-label="Next slide"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l8 7-8 7"/></svg></button>
        <div class="dots">${files.map((_,i)=>`<button aria-label="Slide ${i+1}"></button>`).join("")}</div>` : ""}`;
    host.classList.toggle("multi",multi);
    const strip = host.querySelector(".strip");
    if (modal) {
      for (const slide of strip.children) slide.removeAttribute("href");
    }
    const dots = [...host.querySelectorAll(".dots button")];
    let current = positions.get(project) || 0;
    function mark(i) {
      current = i;
      positions.set(project,i);
      dots.forEach((dot,j)=>dot.setAttribute("aria-pressed",String(j===i)));
      [...strip.children].forEach((a,j)=>a.tabIndex = i===j && !modal ? 0 : -1);
    }
    function go(i, instant=false) {
      mark((i+files.length)%files.length);
      strip.scrollTo({left:current*strip.clientWidth,behavior:instant || reduced.matches ? "instant" : "smooth"});
    }
    go(current,true);
    if (multi) {
      strip.onscroll = () => {
        if (strip.clientWidth) mark(Math.max(0,Math.min(files.length-1,Math.round(strip.scrollLeft/strip.clientWidth))));
      };
      dots.forEach((dot,i)=>dot.onclick=()=>go(i));
      host.querySelector(".back").onclick=()=>go(current-1);
      host.querySelector(".forward").onclick=()=>go(current+1);
    }
    host.onkeydown = e => {
      if (!multi || !["ArrowLeft","ArrowRight"].includes(e.key)) return;
      e.preventDefault();
      e.stopPropagation();
      go(current+(e.key==="ArrowLeft"?-1:1));
      if (e.target.closest("a")) strip.children[current].focus({preventScroll:true});
    };
    if (!modal) {
      host.onclick = e => {
        const link=e.target.closest("a");
        if (!link || e.metaKey || e.ctrlKey) return;
        e.preventDefault();
        opener=host;
        viewer.showModal();
        showProject(index);
        viewer.classList.add("shown");
      };
      host.sync = () => go(positions.get(project),true);
    }
  }

  function render(filter = "all") {
    visibleProjects = filter === "all" ? projects : projects.filter(p => p.filters.includes(filter));
    grid.replaceChildren();
    grid.hidden = !visibleProjects.length;
    emptyState.hidden = !!visibleProjects.length;
    visibleProjects.forEach((project,index)=>{
      const card=document.createElement("article");
      card.className="project-card project-image";
      grid.append(card);
      mount(card,project,index);
    });
  }

  function showProject(index) {
    activeIndex=(index+visibleProjects.length)%visibleProjects.length;
    const project=visibleProjects[activeIndex];
    mount(gallery,project,activeIndex,true);
    viewerTitle.textContent = projectTitle(project);
    viewerSubtitle.textContent = project.artist || project.kind;
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      render(button.dataset.filter);
    });
  });

  async function closeViewer() {
    if (!viewer.classList.contains("shown")) return;
    viewer.classList.remove("shown");
    await Promise.allSettled(viewer.getAnimations({subtree:true}).map(a=>a.finished));
    viewer.close();
    for (const card of grid.children) card.sync();
    opener.querySelector('a[tabindex="0"]').focus({preventScroll:true});
  }
  viewer.oncancel = e => { e.preventDefault(); closeViewer(); };
  viewer.onclick = e => { if (e.target===viewer) closeViewer(); };
  viewer.querySelector(".viewer-close").onclick=closeViewer;
  viewer.querySelector(".viewer-prev").onclick=()=>showProject(activeIndex-1);
  viewer.querySelector(".viewer-next").onclick=()=>showProject(activeIndex+1);
  viewer.onkeydown = e => {
    if (!["ArrowLeft","ArrowRight"].includes(e.key)) return;
    if (gallery.classList.contains("multi") && !e.target.closest(".viewer-arrow")) gallery.onkeydown(e);
    else showProject(activeIndex+(e.key==="ArrowLeft"?-1:1));
  };
  render();
}
