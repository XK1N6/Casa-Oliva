/* =========================================
   BOTÓN VOLVER ARRIBA
========================================= */

const topButton = document.getElementById("topButton");

window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
        topButton.classList.add("show");
    } else {
        topButton.classList.remove("show");
    }
});

topButton.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

/* =========================================
   ANIMACIÓN SUAVE EN SCROLL
========================================= */

const items = document.querySelectorAll(".item");

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
                observer.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.05 }
);

items.forEach((item) => {
    item.style.opacity = "0";
    item.style.transform = "translateY(12px)";
    item.style.transition = "opacity 0.4s ease, transform 0.4s ease";
    observer.observe(item);
});