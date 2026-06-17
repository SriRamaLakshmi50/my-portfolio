document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", e => {
    if(link.getAttribute("href").startsWith("mailto:")) return;

    e.preventDefault();
    document.querySelector(link.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });

    document.getElementById("navLinks").classList.remove("show");
  });
});

function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("show");
}