const projects = {
  docurag: {
    title: "DOCURAG",
    summary: "A retrieval-augmented document Q&A application that answers questions with numbered source excerpts.",
    highlights: [
      "Ingests PDF, DOCX, TXT, and Markdown documents and generates local embeddings with FastEmbed.",
      "Combines pgvector cosine similarity with PostgreSQL full-text search using reciprocal-rank fusion.",
      "Provides FastAPI endpoints for document management, reindexing, and chat."
    ],
    tags: ["Python", "FastAPI", "PostgreSQL", "pgvector", "SQLAlchemy", "Alembic"],
    repo: "https://github.com/Keshavnsut/DOCURAG"
  },
  survey: {
    title: "Survey Hub",
    summary: "A survey creation and response analytics application with shareable public survey links.",
    highlights: [
      "Supports four question types and a draft, published, and closed survey lifecycle.",
      "Locks questions after publishing and collects responses without requiring respondent accounts.",
      "Displays server-calculated response statistics with Chart.js."
    ],
    tags: ["Node.js", "Express", "MongoDB", "EJS", "Chart.js"],
    repo: "https://github.com/kunal5556/Survey-Hub"
  },
  urban: {
    title: "Urban Nest",
    summary: "A full-stack property portal where owners manage listings and buyers explore available homes.",
    highlights: [
      "Built listing search, filters, sorting, and server-side pagination.",
      "Created an owner dashboard and saved-listing flows for buyers.",
      "Integrated Cloudinary and Multer for property image uploads."
    ],
    tags: ["React", "Node.js", "Express", "MongoDB", "Cloudinary"],
    repo: "https://github.com/kunal5556/Urban-Nest"
  },
  algorithm: {
    title: "Algorithm Visualizer",
    summary: "An interactive full-stack learning application for exploring algorithms through animation and guided explanations.",
    highlights: [
      "Visualizes sorting with controls for speed, input size, reset, and comparison and swap counts.",
      "Provides an editable weighted graph workspace with animated pathfinding states.",
      "Includes dynamic programming state views, dry runs, and C++ reference implementations."
    ],
    tags: ["TypeScript", "React", "Vite", "Express", "SQLite"],
    repo: "https://github.com/Keshavnsut/algorithm-visualizer"
  }
};

const filters = [...document.querySelectorAll("[data-filter]")];
const cards = [...document.querySelectorAll(".project-card")];
const status = document.querySelector(".filter-status");
filters.forEach((button) => {
  button.addEventListener("click", () => {
    const category = button.dataset.filter;
    filters.forEach((item) => {
      const selected = item === button;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    let visible = 0;
    cards.forEach((card) => {
      const show = category === "all" || card.dataset.category === category;
      card.hidden = !show;
      if (show) visible++;
    });
    status.textContent = `${visible} project${visible === 1 ? "" : "s"} shown.`;
  });
});

const dialog = document.querySelector("#case-dialog");
let lastProjectButton;
document.querySelectorAll("[data-project]").forEach((button) => {
  button.addEventListener("click", () => {
    const project = projects[button.dataset.project];
    if (!project) return;
    lastProjectButton = button;
    document.querySelector("#dialog-title").textContent = project.title;
    document.querySelector("#dialog-summary").textContent = project.summary;
    const highlights = document.querySelector("#dialog-highlights");
    highlights.replaceChildren(...project.highlights.map((text) => {
      const item = document.createElement("li");
      item.textContent = text;
      return item;
    }));
    const tags = document.querySelector("#dialog-tags");
    tags.replaceChildren(...project.tags.map((text) => {
      const item = document.createElement("span");
      item.textContent = text;
      return item;
    }));
    document.querySelector("#dialog-repo").href = project.repo;
    dialog.showModal();
  });
});
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) {
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  }
});
dialog.addEventListener("close", () => lastProjectButton?.focus());

const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector("#site-nav");
function setMenu(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  menu.querySelector("use").setAttribute("href", open ? "#i-close" : "#i-menu");
}
menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    setMenu(false);
    menu.focus();
  }
});
window.matchMedia("(min-width: 741px)").addEventListener("change", (event) => {
  if (event.matches) setMenu(false);
});
