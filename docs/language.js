
function setupLanguage() {

  const path = window.location.pathname;

  // Compatible con GitHub Pages y Quarto preview
  const root = path.startsWith("/population-matters/")
    ? "/population-matters/"
    : "/";

  const relativePath = path.substring(root.length);
  const isSpanish = relativePath.startsWith("es/");

  const pagePath = isSpanish
    ? relativePath.substring(3)
    : relativePath;

  const languageRoot = root + (isSpanish ? "es/" : "");

  const pages = [
    { en: "Home", es: "Inicio", file: "index.html" },
    { en: "Blog", es: "Blog", file: "stories.html" },
    { en: "Projects", es: "Proyectos", file: "projects.html" },
    { en: "About", es: "Sobre mí", file: "about.html" }
  ];

  document.querySelectorAll(".navbar-nav .nav-link").forEach(link => {

    const label = link.textContent.trim();

    // Cambiar idioma conservando la página actual
    if (label === "EN" || label === "ES") {

      link.href = root
        + (label === "ES" ? "es/" : "")
        + pagePath;

      return;
    }

    // Navegación principal
    const page = pages.find(
      p => p.en === label || p.es === label
    );

    if (page) {
      link.textContent = isSpanish ? page.es : page.en;
      link.href = languageRoot + page.file;
    }

  });

  // Título y enlace de la web
  const brand = document.querySelector(".navbar-brand");

  if (brand) {
    brand.href = languageRoot;

    if (isSpanish) {
      brand.innerHTML =
        "Olivia Castellini-Pérez, PhD | Las poblaciones <em>importan</em>";
    }
  }

  document.documentElement.lang = isSpanish ? "es" : "en";

}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", setupLanguage);
} else {
  setupLanguage();
}
