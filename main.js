// Page behavior: project filters, light/dark theme, English/Spanish toggle and scroll reveal.

// Spanish texts, keyed like the data-i18n attributes in index.html (English lives in the HTML)
const ES = {
  "nav.projects": "Proyectos",
  "nav.experience": "Experiencia",
  "nav.stack": "Stack",
  "intro.languages": "Español (nativo) · Inglés (avanzado, Cambridge B2 First)",
  "intro.status": "Disponible para práctica",
  "intro.lead": "Estudiante de Ingeniería Civil en Ciencias de la Computación, enfocado en desarrollo full-stack y machine learning.",
  "intro.sub": "5.º año en la Universidad de los Andes, Santiago, Chile.",
  "projects.title": "Proyectos",
  "filter.all": "Todos",
  "filter.ml": "IA / ML",
  "filter.algorithms": "Algoritmos",
  "link.demo": "Demo",
  "link.code": "Código",
  "drena.media": "Priorización de sumideros, con demo en línea",
  "drena.meta": "Hackathon · equipo de 5",
  "drena.desc": "Ayuda a decidir qué sumideros limpiar antes y durante la lluvia. Una fórmula auditable define las prioridades y Claude interpreta fotos y reportes.",
  "cursus.media": "Una plataforma, datos aislados por universidad",
  "cursus.meta": "Ramo de Ingeniería de Software · equipo · en desarrollo",
  "cursus.desc": "Plataforma de gestión académica compartida por varias universidades, con los datos de cada una aislados en PostgreSQL. Desplegada en AWS con ambientes de staging y producción.",
  "retail.media": "Accuracy de clasificación en validación",
  "retail.meta": "Ramo de Inteligencia Artificial · equipo de 2",
  "retail.desc": "Pipeline que encuentra los productos en una imagen de caja de supermercado y clasifica cada uno, construido sobre DINOv2 y CLIP.",
  "tasks.title": "Gestor de tareas Canvas + GitHub",
  "tasks.desc": "App web que sincroniza las fechas de entrega desde Canvas y conecta los repositorios grupales mediante la API de GitHub.",
  "fit.desc": "App en Rails donde los usuarios crean desafíos fitness, registran su progreso y ganan insignias.",
  "cp.desc": "Registro de problemas de UVa Online Judge resueltos en Python, desde grafos hasta programación dinámica.",
  "cp.tag": "Algoritmos",
  "experience.title": "Experiencia",
  "exp.ta.date": "2026, primer semestre",
  "exp.ta.role": "Ayudante de Cátedra, Pensamiento Algorítmico Aplicado",
  "exp.ta.b1": "Guié a los alumnos en el desarrollo de los proyectos del ramo, resolviendo dudas técnicas y problemas de implementación en ayudantías.",
  "exp.ta.b2": "Complementé el material del equipo docente con contenido propio para las ayudantías.",
  "exp.tutor.role": "Profesor particular, Cálculo I y II",
  "exp.tutor.b1": "Realicé clases particulares de Cálculo I y II a alumnos de la Universidad de los Andes durante ambos semestres.",
  "stack.title": "Stack",
  "stack.languages": "Lenguajes",
  "stack.databases": "Bases de datos",
  "stack.tools": "Herramientas",
};

const root = document.documentElement;
const i18nNodes = document.querySelectorAll("[data-i18n]");
const EN = Object.fromEntries([...i18nNodes].map((el) => [el.dataset.i18n, el.textContent]));

// Swap every translatable text and remember the choice
function setLanguage(lang) {
  const texts = lang === "es" ? ES : EN;
  i18nNodes.forEach((el) => { el.textContent = texts[el.dataset.i18n]; });
  root.lang = lang;
  document.getElementById("lang-toggle").textContent = lang === "es" ? "EN" : "ES";
  localStorage.setItem("lang", lang);
}

// Apply a theme and remember the choice
function setTheme(theme) {
  root.dataset.theme = theme;
  localStorage.setItem("theme", theme);
}

// Show only projects tagged with the chosen filter
function filterProjects(filter) {
  document.querySelectorAll(".filter").forEach((btn) => {
    btn.setAttribute("aria-pressed", btn.dataset.filter === filter);
  });
  document.querySelectorAll(".project").forEach((item) => {
    item.hidden = filter !== "all" && !item.dataset.tags.split(" ").includes(filter);
  });
}

document.getElementById("lang-toggle").addEventListener("click", () => setLanguage(root.lang === "es" ? "en" : "es"));
document.getElementById("theme-toggle").addEventListener("click", () => setTheme(root.dataset.theme === "dark" ? "light" : "dark"));
document.querySelectorAll(".filter").forEach((btn) => btn.addEventListener("click", () => filterProjects(btn.dataset.filter)));

// Fade sections and projects in the first time they scroll into view
root.classList.add("js");
const revealer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("is-visible");
    revealer.unobserve(entry.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach((el) => revealer.observe(el));

setTheme(localStorage.getItem("theme") || "dark");
setLanguage(localStorage.getItem("lang") || "en");
