
document.addEventListener("DOMContentLoaded", () => {

    // Select website sections and portfolio cards
    const animatedItems = document.querySelectorAll(
        "section, .skill-card, .project-card, .certificate-card, .contact-card, .card"
    );

    // Add animation classes
    animatedItems.forEach(item => {
        item.classList.add("reveal");
    });

    // Reveal animation while scrolling
    const revealObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);
            }
        });

    }, {
        threshold: 0.12
    });

    animatedItems.forEach(item => {
        revealObserver.observe(item);
    });

    // Active navigation highlighting
    const navLinks = document.querySelectorAll(".nav-links a");
    const sections = document.querySelectorAll("section[id]");

    const sectionObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {
            if (entry.isIntersecting) {

                const currentId = entry.target.id;

                navLinks.forEach(link => {
                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") === "#" + currentId
                    );
                });
            }
        });

    }, {
        rootMargin: "-25% 0px -60% 0px"
    });

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    console.log("Premium BHARATHRAJ Portfolio Loaded!");

});
