// Анимация появления элементов при скролле
document.addEventListener("DOMContentLoaded", function () {
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("animate__fadeIn");
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(section => {
        section.classList.add("animate__animated");
        observer.observe(section);
    });
});