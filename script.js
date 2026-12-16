const menuButton = document.querySelector(".menu-button");
const navigation = document.querySelector(".nav-links");

menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Menu openen" : "Menu sluiten");
  navigation?.classList.toggle("open", !isOpen);
  document.body.style.overflow = isOpen ? "" : "hidden";
});

navigation?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "Menu openen");
    navigation.classList.remove("open");
    document.body.style.overflow = "";
  });
});

const year = document.querySelector("#year");
if (year) {
  year.textContent = String(new Date().getFullYear());
}
