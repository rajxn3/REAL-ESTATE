document.addEventListener('DOMContentLoaded', () => {
    // Dark Mode Toggle Logic
    const themeToggle = document.getElementById('theme-toggle');
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const html = document.documentElement;

    // Check for saved theme or default to light
    if (localStorage.getItem('theme') === 'dark' || (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        html.classList.add('dark');
        updateDarkModeIcon(true);
    }

    themeToggle?.addEventListener('click', () => {
        const isDark = html.classList.toggle('dark');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        updateDarkModeIcon(isDark);
    });

    function updateDarkModeIcon(isDark) {
        const icon = themeToggle?.querySelector('.material-symbols-outlined');
        if (icon) {
            icon.textContent = isDark ? 'light_mode' : 'dark_mode';
        }
    }

    // Mobile Menu Toggle logic
    mobileMenuToggle?.addEventListener('click', () => {
        const nav = document.querySelector('nav');
        nav?.classList.toggle('hidden');
        nav?.classList.toggle('mobile-nav-active');
        
        // Mobile-specific styling that won't interfere with desktop
        if (nav?.classList.contains('mobile-nav-active')) {
            nav.className = "flex flex-col absolute top-16 left-0 w-full bg-white dark:bg-slate-900 p-6 shadow-xl z-[60] mobile-nav-active font-manrope antialiased text-sm font-medium";
        } else {
            nav.className = "hidden md:flex items-center space-x-6 font-manrope antialiased text-sm font-medium";
        }
        
        const icon = mobileMenuToggle.querySelector('.material-symbols-outlined');
        if (icon) {
            icon.textContent = nav?.classList.contains('mobile-nav-active') ? 'close' : 'menu';
        }
    });

    // Scroll Reveal Animation
    const revealElements = document.querySelectorAll('section, .property-card');
    const revealOnScroll = () => {
        revealElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            const elementVisible = 150;
            if (elementTop < window.innerHeight - elementVisible) {
                el.classList.add('active');
            }
        });
    };

    // Add reveal class to sections
    document.querySelectorAll('section').forEach(section => {
        section.classList.add('reveal');
    });

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Initial check

    // Smooth Scroll for Navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Hero Carousel Logic for Home Page
    const heroCarousel = document.getElementById('hero-carousel');
    if (heroCarousel) {
        let heroIndex = 0;
        const totalHeroSlides = 2;
        setInterval(() => {
            heroIndex = (heroIndex + 1) % totalHeroSlides;
            heroCarousel.style.transform = `translateX(-${heroIndex * (100 / totalHeroSlides)}%)`;
        }, 6000); // Change every 6 seconds
    }

    // Carousel Logic for Sign Up Page
    const carousel = document.getElementById('carousel');
    const indicators = document.querySelectorAll('.indicator');

    if (carousel) {
        let currentIndex = 0;
        const totalSlides = 3;
        const testimonials = [
            {
                text: "\"The best platform for finding a home. The experience is seamless and the properties are top-notch.\"",
                author: "Alexander Pierce",
                role: "Luxury Property Investor"
            },
            {
                text: "\"I found my dream villa in less than a week. The premium listings are truly exclusive and the interface is a joy to use.\"",
                author: "Elena Rodriguez",
                role: "Homeowner in Malibu"
            },
            {
                text: "\"As a developer, I appreciate the attention to detail. This is the gold standard for real estate platforms.\"",
                author: "Marcus Chen",
                role: "Architectural Designer"
            }
        ];

        const updateCarousel = () => {
            currentIndex = (currentIndex + 1) % totalSlides;
            carousel.style.transform = `translateX(-${currentIndex * (100 / totalSlides)}%)`;
            
            // Update indicators
            indicators.forEach((ind, i) => {
                ind.style.opacity = i === currentIndex ? '1' : '0.3';
            });
        };

        setInterval(updateCarousel, 5000); // Change every 5 seconds
    }
});
