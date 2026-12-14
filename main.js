// Page behavior: language and theme toggles, technology logos, active nav section, mobile drawer, smooth scrolling and GSAP animations.

// Spanish texts, keyed like the data-i18n attributes in index.html (English lives in the HTML)
const ES = {
  "nav.projects": "Proyectos",
  "nav.experience": "Experiencia",
  "nav.stack": "Stack",
  "hero.kicker": "Estudiante de ingeniería de software en Santiago, Chile",
  "hero.lead": "Estudiante de Ingeniería Civil en Ciencias de la Computación en la Universidad de los Andes, enfocado en desarrollo full-stack y machine learning.",
  "hero.langs": "Español (nativo) e inglés (avanzado, Cambridge B2 First)",
  "hero.cta": "Contáctame",
  "hero.status": "Buscando práctica profesional en ingeniería de software",
  "projects.title": "Proyectos principales /",
  "projects.more": "Más proyectos",
  "projects.soon": "Vienen más proyectos en camino.",
  "projects.github": "Síguelos en GitHub",
  "link.demo": "Demo",
  "link.code": "Código",
  "media.soon": "Demo en proceso",
  "drena.meta": "Hackathon Platanus Hack 26, equipo de 5",
  "drena.desc": "Ayuda a decidir qué sumideros limpiar antes y durante la lluvia. Una fórmula auditable define las prioridades y Claude interpreta fotos y reportes.",
  "cursus.meta": "Ramo de Ingeniería de Software, proyecto en equipo en desarrollo",
  "cursus.desc": "Plataforma de gestión académica compartida por varias universidades, con los datos de cada una aislados en PostgreSQL. Desplegada en AWS con ambientes de staging y producción.",
  "fork.meta": "Ramo de Aplicaciones Móviles, proyecto en equipo",
  "fork.desc": "Red social para amantes de la comida: descubre restaurantes, registra visitas con fotos de los platos, escribe reseñas y sigue a tus amigos. App web instalable con notificaciones push.",
  "echo.meta": "Ramo de Desarrollo de Videojuegos, equipo de 3",
  "echo.desc": "Juego 2D top-down hecho en Godot con C#: explora mazmorras, recolecta cristales, abre puertas y evita enemigos, con arte y efectos de sonido propios.",
  "retail.desc": "Pipeline que encuentra los productos en una imagen de caja de supermercado y clasifica cada uno, construido sobre DINOv2 y CLIP. Ramo de Inteligencia Artificial, equipo de 2.",
  "tasks.title": "Gestor de tareas Canvas + GitHub",
  "tasks.desc": "App web que sincroniza las fechas de entrega desde Canvas y conecta los repositorios grupales mediante la API de GitHub.",
  "fit.desc": "App en Rails donde los usuarios crean desafíos fitness, registran su progreso y ganan insignias.",
  "cp.desc": "Registro de problemas de UVa Online Judge resueltos en Python, desde grafos hasta programación dinámica.",
  "cp.tag": "Algoritmos",
  "experience.title": "Experiencia /",
  "exp.ta.date": "2026, primer semestre",
  "exp.ta.role": "Ayudante de Cátedra, Pensamiento Algorítmico Aplicado",
  "exp.ta.b1": "Guié a los alumnos en el desarrollo de los proyectos del ramo, resolviendo dudas técnicas y problemas de implementación en ayudantías.",
  "exp.ta.b2": "Complementé el material del equipo docente con contenido propio para las ayudantías.",
  "exp.tutor.role": "Profesor particular, Cálculo I y II",
  "exp.hack.role": "Participante, Platanus Hack 26",
  "exp.hack.date": "Noviembre 2026",
  "exp.hack.b1": "Construí Drena en un equipo de 5 durante la hackathon: una plataforma que prioriza qué sumideros limpiar antes y durante la lluvia.",
  "exp.hack.link": "Ver el proyecto",
  "exp.tutor.b1": "Realicé clases particulares de Cálculo I y II a alumnos de la Universidad de los Andes durante ambos semestres.",
  "stack.title": "Stack /",
  "stack.languages": "Lenguajes",
  "stack.data": "Datos y machine learning",
  "stack.tools": "Herramientas",
};

const root = document.documentElement;
let lenis = null;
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

// Open or close the side drawer
function setMenu(open) {
  root.classList.toggle("menu-open", open);
  document.getElementById("drawer").inert = !open;
  document.getElementById("menu-button").setAttribute("aria-expanded", open);
  if (lenis) open ? lenis.stop() : lenis.start();
}

// Point each logo at its Simple Icons SVG, used as a CSS mask
document.querySelectorAll("[data-icon]").forEach((el) => {
  el.style.setProperty("--logo", `url("https://cdn.simpleicons.org/${el.dataset.icon}")`);
});

// Mark the nav link of the section in the middle of the screen
const navLinks = document.querySelectorAll(".nav a");
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((a) => a.setAttribute("aria-current", a.hash === `#${entry.target.id}`));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll(".view").forEach((s) => sectionObserver.observe(s));

// Solid top bar once the page leaves the very top
const topbar = document.getElementById("topbar");
const updateTopbar = () => topbar.classList.toggle("is-scrolled", window.scrollY > 40);
window.addEventListener("scroll", updateTopbar, { passive: true });
updateTopbar();

document.getElementById("lang-toggle").addEventListener("click", () => setLanguage(root.lang === "es" ? "en" : "es"));
document.getElementById("theme-toggle").addEventListener("click", () => setTheme(root.dataset.theme === "dark" ? "light" : "dark"));
document.getElementById("menu-button").addEventListener("click", () => setMenu(!root.classList.contains("menu-open")));
document.getElementById("drawer-backdrop").addEventListener("click", () => setMenu(false));
document.querySelectorAll(".drawer a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

setTheme(root.dataset.theme);
setLanguage(localStorage.getItem("lang") || "en");

// Smooth scrolling and GSAP animations, started once the display font is ready so text splits measure correctly.
// If GSAP fails to load, everything is shown as static content.
if (!window.gsap) {
  root.classList.remove("js");
} else {
  gsap.registerPlugin(ScrollTrigger, SplitText);
  document.fonts.ready.then(() => {
    followFeaturedIndex();
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      startSmoothScroll();
      animateHero();
      animateTitles();
      animateReveals();
      playVideosInView();
    });
  });
}

// Lenis eases the native scroll and drives ScrollTrigger from the same clock; anchors scroll smoothly too
function startSmoothScroll() {
  if (!window.Lenis) return;
  lenis = new Lenis({ anchors: true, lerp: 0.09 });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

// Hero: name rises letter by letter and the rest fades in; on scroll its parts drift up at different speeds and fade
function animateHero() {
  const name = SplitText.create(".hero-name", { type: "chars,lines", mask: "lines" });
  gsap.set(".hero-name", { visibility: "visible" });
  gsap.timeline({ defaults: { ease: "expo.out" } })
    .from(name.chars, { yPercent: 110, duration: 1.4, stagger: 0.025 })
    .fromTo(".hero-fade", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1, stagger: 0.12 }, "-=0.9");

  gsap.timeline({ scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } })
    .to(".hero-head", { y: -40, opacity: 0, ease: "none" }, 0)
    .to(".hero-name", { y: -120, opacity: 0, ease: "none" }, 0)
    .to(".hero-details", { y: -200, opacity: 0, ease: "none" }, 0);
}

// Section titles: words rise from a mask when they enter the screen
function animateTitles() {
  document.querySelectorAll(".split").forEach((title) => {
    const split = SplitText.create(title, { type: "words", mask: "words" });
    gsap.from(split.words, {
      yPercent: 110,
      duration: 1.1,
      ease: "expo.out",
      stagger: 0.08,
      scrollTrigger: { trigger: title, start: "top 85%", once: true },
    });
  });
}

// Cards and blocks fade up in small groups as they appear
function animateReveals() {
  gsap.set(".reveal", { opacity: 0, y: 48 });
  ScrollTrigger.batch(".reveal", {
    start: "top 90%",
    once: true,
    onEnter: (items) => gsap.to(items, { opacity: 1, y: 0, duration: 1, ease: "expo.out", stagger: 0.1 }),
  });
}

// Large index next to the featured projects follows the one in view
function followFeaturedIndex() {
  const num = document.getElementById("featured-num");
  document.querySelectorAll(".feature").forEach((feature, i) => {
    ScrollTrigger.create({
      trigger: feature,
      start: "top center",
      end: "bottom center",
      onToggle: (self) => {
        if (!self.isActive || num.textContent === `${i + 1}`) return;
        num.textContent = `${i + 1}`;
        gsap.fromTo(num, { yPercent: 100 }, { yPercent: 0, duration: 0.7, ease: "expo.out" });
      },
    });
  });
}

// Demo videos play only while they are on screen; with reduced motion they stay on their poster
function playVideosInView() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => (isIntersecting ? target.play().catch(() => {}) : target.pause()));
  }, { threshold: 0.5 });
  document.querySelectorAll(".media video").forEach((video) => observer.observe(video));
}
