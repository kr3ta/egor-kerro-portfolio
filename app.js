const projects = [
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
  { title: "Iceman", artist: "Drake", image: "work-11.jpg", kind: "Cover artwork", filters: ["covers"] },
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
  const viewerImage = document.querySelector("#viewer-image");
  const viewerTitle = document.querySelector("#viewer-title");
  const viewerKind = document.querySelector("#viewer-kind");
  let visibleProjects = projects;
  let activeIndex = 0;

  function render(filter = "all") {
    visibleProjects = filter === "all" ? projects : projects.filter((project) => project.filters.includes(filter));
    grid.innerHTML = visibleProjects.map((project, index) => `
      <a class="project-card" href="assets/work/${project.image}" data-project-index="${index}" aria-label="View ${project.title} by ${project.artist}">
        <span class="project-image">
          <img src="assets/work/${project.image}" alt="${project.artist} — ${project.title} cover artwork" loading="${index < 6 ? "eager" : "lazy"}" />
          <span class="project-meta">
            <span><span class="project-title">${project.title}</span><span class="project-category">${project.artist}</span></span>
            <span class="project-index">${String(index + 1).padStart(2, "0")}</span>
          </span>
        </span>
      </a>
    `).join("");

    emptyState.hidden = visibleProjects.length > 0;
    grid.hidden = visibleProjects.length === 0;
  }

  function showProject(index) {
    if (!visibleProjects.length) return;
    activeIndex = (index + visibleProjects.length) % visibleProjects.length;
    const project = visibleProjects[activeIndex];
    viewerImage.src = `assets/work/${project.image}`;
    viewerImage.alt = `${project.artist} — ${project.title} cover artwork`;
    viewerTitle.textContent = `${project.artist} — ${project.title}`;
    viewerKind.textContent = project.kind;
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

  grid.addEventListener("click", (event) => {
    const card = event.target.closest("[data-project-index]");
    if (!card) return;
    event.preventDefault();
    showProject(Number(card.dataset.projectIndex));
    viewer.showModal();
  });

  document.querySelector(".viewer-close").addEventListener("click", () => viewer.close());
  document.querySelector(".viewer-prev").addEventListener("click", () => showProject(activeIndex - 1));
  document.querySelector(".viewer-next").addEventListener("click", () => showProject(activeIndex + 1));
  viewer.addEventListener("click", (event) => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") showProject(activeIndex - 1);
    if (event.key === "ArrowRight") showProject(activeIndex + 1);
  });

  render();
}
