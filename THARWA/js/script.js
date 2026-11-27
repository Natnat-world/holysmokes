
/* =========================================
   THARWA TRADING OPC
   MAIN WEBSITE JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    document.addEventListener("error", function (event) {
        const image = event.target;
        if (!(image instanceof HTMLImageElement) || image.dataset.fallbackApplied) return;
        image.dataset.fallbackApplied = "true";
        const fallback = document.createElement("span");
        fallback.className = "image-placeholder";
        fallback.setAttribute("role", "img");
        fallback.setAttribute("aria-label", image.alt || "Image unavailable");
        fallback.textContent = image.alt ? `${image.alt} image unavailable` : "Image unavailable";
        image.hidden = true;
        image.insertAdjacentElement("afterend", fallback);
    }, true);

    const mainContent = document.querySelector("main") || document.querySelector("section");
    if (mainContent && !document.querySelector(".skip-link")) {
        if (!mainContent.id) mainContent.id = "main-content";
        const skipLink = document.createElement("a");
        skipLink.className = "skip-link";
        skipLink.href = `#${mainContent.id}`;
        skipLink.textContent = "Skip to main content";
        document.body.prepend(skipLink);
    }

    /* =====================================
       1. MOBILE NAVIGATION
    ===================================== */

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {
        menuToggle.setAttribute("aria-controls", "navLinks");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");

        menuToggle.addEventListener("click", function () {

            navLinks.classList.toggle("show");
            const menuIsOpen = navLinks.classList.contains("show");
            menuToggle.setAttribute("aria-expanded", String(menuIsOpen));
            menuToggle.setAttribute("aria-label", menuIsOpen ? "Close navigation menu" : "Open navigation menu");
            menuToggle.textContent = menuIsOpen ? "Close" : "Menu";

        });

        // Close menu after clicking a link
        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("show");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open navigation menu");
                menuToggle.textContent = "Menu";

            });

        });

        // Close menu when clicking outside
        document.addEventListener("click", function (event) {

            if (
                !menuToggle.contains(event.target) &&
                !navLinks.contains(event.target)
            ) {

                navLinks.classList.remove("show");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open navigation menu");
                menuToggle.textContent = "Menu";

            }

        });

    }


    /* =====================================
       2. AUTOMATIC COPYRIGHT YEAR
    ===================================== */

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    /* =====================================
       3. ACTIVE NAVIGATION LINK
    ===================================== */

    const currentPage = window.location.pathname
        .split("/")
        .pop() || "index.html";

    const activePage = currentPage === "product-details.html"
        ? "products.html"
        : currentPage;

    document.querySelectorAll(".nav-links a").forEach(function (link) {

        const linkPage = link.getAttribute("href");

        if (
            linkPage &&
            linkPage.split("?")[0] === activePage
        ) {

            link.classList.add("active");

        } else {

            link.classList.remove("active");

        }

    });


    /* =====================================
       4. BACK TO TOP BUTTON
    ===================================== */

    const backToTop = document.createElement("button");

    backToTop.textContent = "\u2191";

    backToTop.className = "back-to-top";

    backToTop.setAttribute("aria-label", "Back to top");

    document.body.appendChild(backToTop);

    // Initial styling
    Object.assign(backToTop.style, {
        position: "fixed",
        bottom: "90px",
        right: "25px",
        width: "45px",
        height: "45px",
        border: "none",
        borderRadius: "50%",
        background: "#F5B800",
        color: "#071B3A",
        fontSize: "17px",
        cursor: "pointer",
        zIndex: "998",
        display: "none",
        boxShadow: "0 5px 15px rgba(0,0,0,0.15)",
        transition: "all 0.3s ease"
    });

    window.addEventListener("scroll", function () {

        if (window.scrollY > 400) {

            backToTop.style.display = "flex";
            backToTop.style.alignItems = "center";
            backToTop.style.justifyContent = "center";

        } else {

            backToTop.style.display = "none";

        }

    });

    backToTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    /* =====================================
       5. SCROLL REVEAL ANIMATION
    ===================================== */

    const revealElements = document.querySelectorAll(
        ".section-heading, .about-content, .about-image, " +
        ".category-card, .why-card, .mission-card"
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            function (entries, observerInstance) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("revealed");

                        observerInstance.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(function (element) {

            element.classList.add("reveal");

            observer.observe(element);

        });

    }


    /* =====================================
       6. IMAGE ERROR HANDLING
    ===================================== */

    document.querySelectorAll("img").forEach(function (image) {

        image.addEventListener("error", function () {

            console.warn(
                "Image could not be loaded:",
                image.src
            );

            image.classList.add("image-error");

        });

    });


    /* =====================================
       7. SMOOTH INTERNAL SCROLLING
    ===================================== */

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetID = link.getAttribute("href");

            if (!targetID || targetID === "#") return;

            const target = document.querySelector(targetID);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    /* =====================================
       8. PRODUCT CATEGORY HOVER EFFECT
    ===================================== */

    document.querySelectorAll(".category-card").forEach(function (card) {

        card.addEventListener("mouseenter", function () {

            card.style.zIndex = "2";

        });

        card.addEventListener("mouseleave", function () {

            card.style.zIndex = "1";

        });

    });


    /* =====================================
       9. EXTERNAL LINKS
    ===================================== */

    document.querySelectorAll('a[target="_blank"]').forEach(function (link) {

        if (!link.hasAttribute("rel")) {

            link.setAttribute("rel", "noopener noreferrer");

        }

    });


    /* =====================================
       10. WEBSITE INITIALIZATION
    ===================================== */

    const heroSlides = document.querySelectorAll(".hero-slideshow img");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let activeSlide = 0;

    if (heroSlides.length > 1) {
        window.setInterval(function () {
            if (reducedMotion.matches || document.hidden) return;

            let nextSlide = (activeSlide + 1) % heroSlides.length;
            while (nextSlide !== activeSlide &&
                heroSlides[nextSlide].complete && !heroSlides[nextSlide].naturalWidth) {
                nextSlide = (nextSlide + 1) % heroSlides.length;
            }

            if (!heroSlides[nextSlide].naturalWidth) return;

            heroSlides[activeSlide].classList.remove("is-active");
            heroSlides[nextSlide].classList.add("is-active");
            activeSlide = nextSlide;
        }, 4000);
    }

    console.log(
        "%cTHARWA TRADING OPC",
        "color: #123B73; font-size: 22px; font-weight: bold;"
    );

    console.log(
        "%cQuality. Service. Trust.",
        "color: #F5B800; font-size: 14px; font-weight: bold;"
    );

});
