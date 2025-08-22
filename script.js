document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-menu a');

    // Toggle mobile navigation menu when hamburger is clicked
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu and smooth scroll when a navigation link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            // Prevent default anchor click behavior
            event.preventDefault();

            // Get the target section's ID from the href attribute
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            // Close the mobile menu if it's open
            if (navMenu.classList.contains('active')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }

            // Scroll to the target section smoothly
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Optional: Add a class to header on scroll for visual effects
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Add .scrolled class to header if needed (e.g., for background changes on scroll)
    // Add this CSS rule to style.css if you use the 'scrolled' class
    /*
    .header.scrolled {
        background-color: rgba(255, 255, 255, 0.98);
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
    }
    */
});
