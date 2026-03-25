/* =============================================
   PORTFOLIO — JavaScript
   Cursor glow, Reveal-on-scroll, Navbar, Menu
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

    // ——— Navbar scroll ———
    const navbar = document.getElementById('navbar');

    const onScroll = () => {
        navbar.classList.toggle('scrolled', window.scrollY > 30);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // ——— Mobile menu ———
    const menuBtn = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');

    menuBtn.addEventListener('click', () => {
        menuBtn.classList.toggle('open');
        navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            menuBtn.classList.remove('open');
            navLinks.classList.remove('open');
        });
    });

    // ——— Reveal on scroll ———
    const revealEls = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry, i) => {
                if (entry.isIntersecting) {
                    // Stagger siblings slightly
                    setTimeout(() => {
                        entry.target.classList.add('visible');
                    }, i * 80);
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.15,
            rootMargin: '0px 0px -40px 0px',
        }
    );

    revealEls.forEach(el => revealObserver.observe(el));

    // ——— Smooth scroll for nav links ———
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // ——— Typing effect on code block ———
    const codeBlock = document.querySelector('.code-block code');
    if (codeBlock) {
        const fullHTML = codeBlock.innerHTML;
        codeBlock.innerHTML = '';
        codeBlock.style.visibility = 'visible';

        let charIndex = 0;
        const tempDiv = document.createElement('div');

        function typeCode() {
            if (charIndex <= fullHTML.length) {
                codeBlock.innerHTML = fullHTML.slice(0, charIndex);
                charIndex += 2; // type 2 chars at a time for speed
                requestAnimationFrame(() => setTimeout(typeCode, 18));
            }
        }

        // Start typing when the hero visual becomes visible
        const heroVisual = document.querySelector('.hero-visual');
        const typingObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        setTimeout(typeCode, 600);
                        typingObserver.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.3 }
        );

        if (heroVisual) {
            typingObserver.observe(heroVisual);
        }
    }

});
