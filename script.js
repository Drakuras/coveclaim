document.addEventListener("DOMContentLoaded", () => {
    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: "0px",
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                // Stop observing once it's visible if you only want it to animate once
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Get all fade-up elements
    const fadeElements = document.querySelectorAll('.js-fade-up');
    
    fadeElements.forEach(el => {
        observer.observe(el);
    });

    // Handle immediate animation for above-the-fold elements so they don't wait for scroll
    setTimeout(() => {
        const heroElements = document.querySelectorAll('.hero .js-fade-up');
        heroElements.forEach(el => {
            el.classList.add('is-visible');
        });
    }, 100);
});
