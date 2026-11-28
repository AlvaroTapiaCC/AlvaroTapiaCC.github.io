// Page behavior: project filters, light/dark theme and English/Spanish language toggle.

// Spanish texts, keyed like the data-i18n attributes in index.html (English lives in the HTML)
const ES = {
  "nav.projects": "Proyectos",
  "nav.experience": "Experiencia",
  "nav.stack": "Stack",
  "intro.lead": "Estudiante de Ingeniería Civil en Ciencias de la Computación, enfocado en desarrollo full-stack y machine learning.",
  "intro.sub": "5.º año en la Universidad de los Andes, Santiago, Chile. Actualmente busco una práctica profesional en ingeniería de software.",
  "intro.languages": "Español (nativo) · Inglés (avanzado, Cambridge B2 First)",
  "projects.title": "Proyectos",
  "filter.all": "Todos",
  "filter.ml": "IA / ML",
  "filter.algorithms": "Algoritmos",
  "link.demo": "Demo",
  "link.code": "Código",
  "drena.meta": "Platanus Hack 26 · equipo de 5",
  "drena.summary": "Prioriza qué sumideros limpiar antes y durante la lluvia.",
  "drena.body": "Una fórmula de puntaje auditable decide qué sumideros priorizar, y Claude interpreta fotos y reportes para alimentarla.",
  "cursus.meta": "Ramo de Ingeniería de Software · equipo · en desarrollo",
  "cursus.summary": "Plataforma de gestión académica compartida por varias universidades.",
  "cursus.b1": "Los datos de cada universidad quedan aislados con Row-Level Security en PostgreSQL.",
  "cursus.b2": "CI corre lint, tests y build en cada pull request; CD despliega a staging y producción en AWS.",
  "cursus.b3": "Monorepo con tipos compartidos entre frontend y backend, y Conventional Commits validados con commitlint.",
  "tasks.title": "Gestor de tareas Canvas + GitHub",
  "tasks.meta": "Proyecto en equipo",
  "tasks.summary": "App web que reúne las fechas de entrega de los ramos y los repositorios grupales.",
  "tasks.b1": "Sincroniza las fechas de entrega desde Canvas.",
  "tasks.b2": "Inicio de sesión con Google OAuth.",
  "tasks.b3": "Se integra con la API de GitHub para trabajar con los repositorios grupales.",
  "retail.meta": "Ramo de Inteligencia Artificial · equipo de 2",
  "retail.summary": "Detecta y clasifica productos de supermercado en imágenes de caja.",
  "retail.b1": "Clasificador (CLIP + MLP): 98,4% de accuracy en validación.",
  "retail.b2": "Detector (DINOv2 + cabeza estilo DETR): error medio de conteo de 0,23 productos por imagen.",
  "retail.b3": "La evaluación completa muestra que la localización es el principal cuello de botella, analizado en el repositorio.",
  "fit.meta": "Ramo de Tecnologías Web · individual",
  "fit.summary": "Los usuarios crean desafíos fitness, registran su progreso y ganan insignias.",
  "fit.b1": "Autenticación con Devise y autorización por roles con CanCanCan.",
  "fit.b2": "Desafíos, participantes, registros de progreso, insignias y notificaciones.",
  "cp.meta": "Ramo de Programación Competitiva · individual",
  "cp.summary": "Registro de problemas de UVa Online Judge resueltos en Python.",
  "cp.body": "Organizado por tema: teoría de números, geometría computacional, backtracking, búsqueda binaria, grafos (BFS/DFS, caminos mínimos, árboles de cobertura mínima, flujos) y programación dinámica.",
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

setTheme(localStorage.getItem("theme") || "dark");
setLanguage(localStorage.getItem("lang") || "en");
