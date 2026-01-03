// Navbar scroll effect
window.addEventListener("scroll", () => {
  document.querySelector(".glass-nav")
    .classList.toggle("shadow", window.scrollY > 50);
});