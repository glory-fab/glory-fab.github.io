// =========================================================
// 1. CAMBIO DE MODO CLARO / OSCURO (NARANJA, VERDE Y BLANCO)
// =========================================================

const rootElement = document.documentElement;
const themeBtn = document.getElementById("themeBtn");
const themeText = document.getElementById("themeText");
const themeIcon = document.getElementById("themeIcon");

const MOON_SVG = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>';
const SUN_SVG = '<circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>';

function applyTheme(theme) {
  rootElement.setAttribute("data-theme", theme);
  localStorage.setItem("portfolio-theme", theme);

  if (theme === "dark") {
    themeText.textContent = "Modo claro";
    themeIcon.innerHTML = SUN_SVG;
  } else {
    themeText.textContent = "Modo oscuro";
    themeIcon.innerHTML = MOON_SVG;
  }
}

// Cargar preferencia guardada o detectar tema del sistema
const savedTheme = localStorage.getItem("portfolio-theme");
const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

themeBtn.addEventListener("click", () => {
  const currentTheme = rootElement.getAttribute("data-theme");
  applyTheme(currentTheme === "dark" ? "light" : "dark");
});

// =========================================================
// 2. MENÚ DESPLEGABLE EN MÓVIL
// =========================================================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

// =========================================================
// 3. COPIAR CORREO AL PORTAPAPELES
// =========================================================

const copyEmailBtn = document.getElementById("copyEmailBtn");

copyEmailBtn.addEventListener("click", async () => {
  const email = "igloryfaborode@gmail.com";
  try {
    await navigator.clipboard.writeText(email);
    copyEmailBtn.textContent = "Correo copiado";
    setTimeout(() => {
      copyEmailBtn.textContent = "Copiar correo";
    }, 2000);
  } catch (err) {
    copyEmailBtn.textContent = email;
  }
});
