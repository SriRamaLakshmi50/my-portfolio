document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", e => {
    // ignore mail links (href starts with mailto)
    if(link.getAttribute("href").startsWith("mailto:")) return;

    e.preventDefault();
    document.querySelector(link.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  });
});
