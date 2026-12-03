const menuButton = document.querySelector(".menu-button");
const navigation = document.querySelector(".site-nav");
const mobileViewport = window.matchMedia("(max-width: 640px)");

function closeMenu() {
  navigation.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}

document.querySelector(".header").classList.add("responsive-nav");
menuButton.hidden = false;
menuButton.addEventListener("click", () => {
  const expanded = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(expanded));
});
navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || !navigation.classList.contains("open")) return;
  closeMenu();
  menuButton.focus();
});
mobileViewport.addEventListener("change", closeMenu);

if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("in-view");
      observer.unobserve(entry.target);
    }
  }, { rootMargin: "0px 0px -32px 0px", threshold: .08 });

  document.documentElement.classList.add("reveal-enabled");
  document.querySelectorAll("[data-reveal]").forEach(element => observer.observe(element));
}
