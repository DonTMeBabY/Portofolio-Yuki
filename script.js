// script.js - Updated dengan Slider Dots dan Ukuran Seragam
document.addEventListener('DOMContentLoaded', function() {
    // ========== CREATE FLOATING PARTICLES ==========
    function createParticles() {
        const particlesContainer = document.createElement('div');
        particlesContainer.className = 'particles';
        document.body.appendChild(particlesContainer);
        
        for (let i = 0; i < 60; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            const size = Math.random() * 4 + 1;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.animationDuration = `${Math.random() * 20 + 10}s`;
            particle.style.animationDelay = `${Math.random() * 15}s`;
            particle.style.opacity = Math.random() * 0.4;
            particlesContainer.appendChild(particle);
        }
    }
    createParticles();

    // ========== HEADER SCROLL EFFECT ==========
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // ========== MOBILE MENU TOGGLE ==========
    const menuBtn = document.querySelector('.menu-btn');
    const nav = document.querySelector('nav');
    const navLinks = document.querySelectorAll('nav a');

    menuBtn.addEventListener('click', () => {
        nav.classList.toggle('active');
        const icon = menuBtn.querySelector('i');
        if (nav.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
            const icon = menuBtn.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });

    // ========== ACTIVE NAVIGATION LINK ==========
    const sections = document.querySelectorAll('section');
    
    function updateActiveNav() {
        let current = '';
        const scrollPos = window.scrollY + 150;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href').substring(1);
            if (href === current) {
                link.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveNav);
    updateActiveNav();

    // ========== REVEAL ANIMATION ==========
    const revealElements = document.querySelectorAll('.reveal');
    
    function checkReveal() {
        const windowHeight = window.innerHeight;
        const revealPoint = 120;
        
        revealElements.forEach(element => {
            const revealTop = element.getBoundingClientRect().top;
            if (revealTop < windowHeight - revealPoint) {
                element.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', checkReveal);
    checkReveal();

    // ========== SMOOTH SCROLL ==========
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Hero button smooth scroll
    const heroBtn = document.querySelector('.hero-buttons .btn');
    if (heroBtn) {
        heroBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const projectsSection = document.getElementById('projects');
            if (projectsSection) {
                projectsSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }

    // ========== SLIDER FUNCTIONALITY WITH DOTS ==========
    function initSliders() {
        const sliders = document.querySelectorAll('.slider');
        
        sliders.forEach(slider => {
            const slides = slider.querySelectorAll('.slides');
            const prevBtn = slider.querySelector('.prev');
            const nextBtn = slider.querySelector('.next');
            let currentIndex = 0;
            let autoInterval;
            
            // Create dots container
            const dotsContainer = document.createElement('div');
            dotsContainer.className = 'slider-dots';
            
            for (let i = 0; i < slides.length; i++) {
                const dot = document.createElement('div');
                dot.className = 'slider-dot';
                dot.addEventListener('click', () => {
                    stopAutoSlide();
                    showSlide(i);
                    startAutoSlide();
                });
                dotsContainer.appendChild(dot);
            }
            slider.appendChild(dotsContainer);
            
            const dots = dotsContainer.querySelectorAll('.slider-dot');
            
            function showSlide(index) {
                slides.forEach((slide, i) => {
                    slide.classList.remove('active');
                    if (dots[i]) dots[i].classList.remove('active');
                    if (i === index) {
                        slide.classList.add('active');
                        if (dots[i]) dots[i].classList.add('active');
                    }
                });
                currentIndex = index;
            }
            
            function nextSlide() {
                currentIndex = (currentIndex + 1) % slides.length;
                showSlide(currentIndex);
            }
            
            function prevSlide() {
                currentIndex = (currentIndex - 1 + slides.length) % slides.length;
                showSlide(currentIndex);
            }
            
            function startAutoSlide() {
                if (slides.length > 1) {
                    autoInterval = setInterval(nextSlide, 5000);
                }
            }
            
            function stopAutoSlide() {
                if (autoInterval) {
                    clearInterval(autoInterval);
                }
            }
            
            if (slides.length > 0) {
                showSlide(0);
                if (slides.length > 1) {
                    startAutoSlide();
                }
                
                if (prevBtn && nextBtn) {
                    prevBtn.addEventListener('click', (e) => {
                        e.stopPropagation();
                        stopAutoSlide();
                        prevSlide();
                        if (slides.length > 1) startAutoSlide();
                    });
                    
                    nextBtn.addEventListener('click', (e) => {
                        e.stopPropagation();
                        stopAutoSlide();
                        nextSlide();
                        if (slides.length > 1) startAutoSlide();
                    });
                }
                
                slider.addEventListener('mouseenter', () => {
                    if (slides.length > 1) stopAutoSlide();
                });
                slider.addEventListener('mouseleave', () => {
                    if (slides.length > 1) startAutoSlide();
                });
            }
        });
    }
    initSliders();

    // ========== TYPING EFFECT ==========
    const heroSubtitle = document.querySelector('.hero-content h3');
    if (heroSubtitle) {
        const originalText = heroSubtitle.textContent;
        heroSubtitle.textContent = '';
        let i = 0;
        
        function typeWriter() {
            if (i < originalText.length) {
                heroSubtitle.textContent += originalText.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        }
        
        const heroSection = document.getElementById('home');
        const heroObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                typeWriter();
                heroObserver.unobserve(heroSection);
            }
        }, { threshold: 0.3 });
        
        heroObserver.observe(heroSection);
    }

    // ========== SKILL CARD INTERACTION ==========
    const skillCards = document.querySelectorAll('.skill-card');
    skillCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('i');
            if (icon) {
                icon.style.animation = 'pulse 0.5s ease';
                setTimeout(() => {
                    icon.style.animation = '';
                }, 500);
            }
        });
    });

    // ========== PROJECT CARD STAGGER ANIMATION ==========
    const projectCards = document.querySelectorAll('.project-card');
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const projectObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 150);
                projectObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    projectCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(40px)';
        card.style.transition = `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s`;
        projectObserver.observe(card);
    });

    // ========== PARALLAX EFFECT ON HERO IMAGE ==========
    const heroImage = document.querySelector('.hero-image');
    if (heroImage) {
        window.addEventListener('mousemove', (e) => {
            const mouseX = e.clientX / window.innerWidth;
            const mouseY = e.clientY / window.innerHeight;
            const moveX = (mouseX - 0.5) * 20;
            const moveY = (mouseY - 0.5) * 20;
            heroImage.style.transform = `translate(${moveX}px, ${moveY}px)`;
        });
    }

    // ========== SCROLL PROGRESS BAR ==========
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: var(--gradient-primary);
        z-index: 1001;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });

    // ========== VIDEO CONTROLS ==========
    const videos = document.querySelectorAll('video');
    videos.forEach(video => {
        video.setAttribute('controls', 'controls');
        video.setAttribute('preload', 'metadata');
        video.setAttribute('controlsList', 'nodownload');
    });

    // ========== ADD BOUNCE ANIMATION ==========
    const styleSheet = document.createElement('style');
    styleSheet.textContent = `
        @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-5px); }
        }
    `;
    document.head.appendChild(styleSheet);

    console.log('✨ Portfolio Yuki Firmansyah - Enhanced with Uniform Project Cards');
});