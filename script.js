/**
 * D-KONTEXT.RU - Premium Animated JavaScript
 */

document.addEventListener("DOMContentLoaded", function () {
    // 1. PRELOADER
    const preloader = document.getElementById("preloader");
    const progressBar = document.getElementById("progressBar");
    let progress = 0;
    const progressInterval = setInterval(() => {
        progress += Math.random() * 20;
        if (progress >= 100) {
            progress = 100;
            clearInterval(progressInterval);
            setTimeout(() => { preloader.classList.add("hidden"); document.body.style.cursor = "none"; }, 500);
        }
        progressBar.style.width = progress + "%";
    }, 200);

    // 2. LENIS SMOOTH SCROLL
    const lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), direction: "vertical", gestureDirection: "vertical", smooth: true, mouseMultiplier: 1, smoothTouch: false, touchMultiplier: 2 });
    function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
    gsap.registerPlugin(ScrollTrigger);

    // 3. CUSTOM CURSOR
    const cursor = document.getElementById("cursor");
    const cursorDot = document.getElementById("cursor-dot");
    let mouseX = 0, mouseY = 0, cursorX = 0, cursorY = 0;
    document.addEventListener("mousemove", (e) => { mouseX = e.clientX; mouseY = e.clientY; });
    function animateCursor() { cursorX += (mouseX - cursorX) * 0.1; cursorY += (mouseY - cursorY) * 0.1; cursor.style.left = cursorX + "px"; cursor.style.top = cursorY + "px"; cursorDot.style.left = mouseX + "px"; cursorDot.style.top = mouseY + "px"; requestAnimationFrame(animateCursor); }
    animateCursor();
    document.querySelectorAll("a, button, .service-card, .portfolio-item, .filter-btn").forEach(el => { el.addEventListener("mouseenter", () => cursor.classList.add("hovered")); el.addEventListener("mouseleave", () => cursor.classList.remove("hovered")); });

    // 4. SCROLL PROGRESS & NAVBAR
    const scrollProgress = document.getElementById("scroll-progress");
    window.addEventListener("scroll", () => { const scrollTop = window.scrollY; const docHeight = document.documentElement.scrollHeight - window.innerHeight; scrollProgress.style.width = (scrollTop / docHeight) * 100 + "%"; const navbar = document.getElementById("navbar"); navbar.classList.toggle("scrolled", scrollTop > 100); });

    // 5. MOBILE NAV
    const navToggle = document.querySelector(".nav-toggle");
    const navLinks = document.querySelector(".nav-links");
    navToggle.addEventListener("click", () => { navToggle.classList.toggle("active"); navLinks.classList.toggle("active"); });
    document.querySelectorAll(".nav-link").forEach(link => { link.addEventListener("click", () => { navToggle.classList.remove("active"); navLinks.classList.remove("active"); }); });

    // 6. HERO ANIMATIONS
    gsap.timeline().to(".title-line", { opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: "power3.out" }).to(".hero-subtitle", { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, "-=0.4").to(".hero-cta", { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, "-=0.6").to(".hero-stats", { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, "-=0.6");

    // 7. PARTICLES
    const canvas = document.getElementById("particles-canvas");
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth; canvas.height = window.innerHeight;
    const particlesArray = [];
    class Particle { constructor() { this.x = Math.random() * canvas.width; this.y = Math.random() * canvas.height; this.size = Math.random() * 2 + 0.5; this.speedX = Math.random() * 0.5 - 0.25; this.speedY = Math.random() * 0.5 - 0.25; this.opacity = Math.random() * 0.5 + 0.2; } update() { this.x += this.speedX; this.y += this.speedY; const dx = mouseX - this.x, dy = mouseY - this.y; const distance = Math.sqrt(dx * dx + dy * dy); if (distance < 100) { const angle = Math.atan2(dy, dx); this.x -= Math.cos(angle) * 0.5; this.y -= Math.sin(angle) * 0.5; } if (this.x > canvas.width || this.x < 0) this.speedX *= -1; if (this.y > canvas.height || this.y < 0) this.speedY *= -1; } draw() { ctx.fillStyle = `rgba(255, 77, 0, ${this.opacity})`; ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2); ctx.fill(); } }
    for (let i = 0; i < 80; i++) particlesArray.push(new Particle());
    function animateParticles() { ctx.clearRect(0, 0, canvas.width, canvas.height); particlesArray.forEach((p, i) => { p.update(); p.draw(); for (let j = i; j < particlesArray.length; j++) { const dx = p.x - particlesArray[j].x, dy = p.y - particlesArray[j].y; const distance = Math.sqrt(dx * dx + dy * dy); if (distance < 100) { ctx.strokeStyle = `rgba(255, 77, 0, ${0.1 - distance/1000})`; ctx.lineWidth = 0.5; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(particlesArray[j].x, particlesArray[j].y); ctx.stroke(); } } }); requestAnimationFrame(animateParticles); }
    animateParticles();
    window.addEventListener("resize", () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; });

    console.log("D-KONTEXT.RU loaded!");
});
