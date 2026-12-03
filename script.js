
/* =========================================
   SAMISTHA SINHA — PORTFOLIO JAVASCRIPT
========================================= */


/* 1. SELECT HTML ELEMENTS */

const header = document.getElementById("header");

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

const navItems = document.querySelectorAll(".nav-link");

const scrollProgress = document.getElementById("scrollProgress");

const backToTop = document.getElementById("backToTop");

const currentYear = document.getElementById("currentYear");


/* 2. FOOTER CURRENT YEAR */

currentYear.textContent = new Date().getFullYear();


/* 3. MOBILE NAVIGATION */

function closeMenu() {
    menuToggle.classList.remove("open");
    navLinks.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");

    document.body.classList.remove("menu-open");
}

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    document.body.classList.toggle("menu-open", isOpen);

});


/* Close menu when a navigation link is clicked */

navItems.forEach((link) => {

    link.addEventListener("click", () => {
        closeMenu();
    });

});


/* 4. HEADER SCROLL EFFECT */

function handleHeader() {

    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }

}

window.addEventListener("scroll", handleHeader, {
    passive: true
});

handleHeader();


/* 5. SCROLL PROGRESS BAR */

function updateScrollProgress() {

    const scrollTop = window.scrollY;

    const documentHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress =
        documentHeight > 0
            ? (scrollTop / documentHeight) * 100
            : 0;

    scrollProgress.style.width = `${progress}%`;

}

window.addEventListener("scroll", updateScrollProgress, {
    passive: true
});

updateScrollProgress();


/* 6. BACK TO TOP BUTTON */

function handleBackToTop() {

    if (window.scrollY > 500) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }

}

window.addEventListener("scroll", handleBackToTop, {
    passive: true
});

backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* 7. SCROLL REVEAL ANIMATION */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(

    (entries, observer) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.12,
        rootMargin: "0px 0px -30px 0px"
    }

);


revealElements.forEach((element) => {

    revealObserver.observe(element);

});


/* 8. ANIMATED ACHIEVEMENT COUNTERS */

const counters = document.querySelectorAll(".achievement-count");

const counterObserver = new IntersectionObserver(

    (entries, observer) => {

        entries.forEach((entry) => {

            if (!entry.isIntersecting) {
                return;
            }

            const counter = entry.target;

            const target = Number(counter.dataset.count);

            const duration = 1200;

            const startTime = performance.now();

            function updateCounter(currentTime) {

                const elapsed = currentTime - startTime;

                const progress = Math.min(elapsed / duration, 1);

                // Smooth ease-out animation
                const easedProgress =
                    1 - Math.pow(1 - progress, 3);

                const currentValue =
                    Math.floor(target * easedProgress);

                counter.textContent = currentValue;

                if (progress < 1) {

                    requestAnimationFrame(updateCounter);

                } else {

                    counter.textContent = target;

                }

            }

            requestAnimationFrame(updateCounter);

            observer.unobserve(counter);

        });

    },

    {
        threshold: 0.6
    }

);


counters.forEach((counter) => {

    counterObserver.observe(counter);

});


/* 9. ACTIVE NAVIGATION ON SCROLL */

const sections = document.querySelectorAll("main section[id]");

const sectionObserver = new IntersectionObserver(

    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                const currentId = entry.target.id;

                navItems.forEach((link) => {

                    link.classList.remove("active");

                    if (
                        link.getAttribute("href") === `#${currentId}`
                    ) {

                        link.classList.add("active");

                    }

                });

            }

        });

    },

    {
        rootMargin: "-35% 0px -55% 0px"
    }

);


sections.forEach((section) => {

    sectionObserver.observe(section);

});


/* 10. RESPONSIVE MENU SAFETY */

window.addEventListener("resize", () => {

    if (window.innerWidth > 760) {
        closeMenu();
    }

});


/* 11. PAGE LOAD */

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

    console.log(
        "%cWelcome to Samistha Ranjan's Portfolio!",
        "color: #b58b78; font-size: 18px; font-weight: bold;"
    );

    console.log(
        "Designed with creativity, ambition and purpose."
    );

});
