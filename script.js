// Mobile menu toggle
const nav = document.getElementById("main-nav");
const menuButton = document.querySelector(".menu-button");

function setMenu(open) {
  nav.classList.toggle("nav-open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

menuButton.addEventListener("click", () => setMenu(!nav.classList.contains("nav-open")));

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});
