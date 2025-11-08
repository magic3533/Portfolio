// ==================== ENHANCED ANIMATION SYSTEM FOR ALL DEVICES ====================

// Detect if device is mobile
const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

// ==================== MOBILE MENU TOGGLE ====================
const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');
const navLinks = document.querySelectorAll('.navbar a');

menuIcon.addEventListener('click', () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuIcon.classList.remove('bx-x');
        navbar.classList.remove('active');
    });
});

document.addEventListener('click', (e) => {
    if (!menuIcon.contains(e.target) && !navbar.contains(e.target)) {
        menuIcon.classList.remove('bx-x');
        navbar.classList.remove('active');
    }
});

// ==================== STICKY HEADER ====================
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    header.classList.toggle('sticky', window.scrollY > 100);
});

// ==================== ABOUT SECTION ANIMATION ====================
const aboutObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                aboutObserver.unobserve(entry.target);
            }
        });
    },
    { 
        threshold: isMobile ? 0.1 : 0.2,
        rootMargin: '0px 0px -50px 0px'
    }
);

document.querySelectorAll(".about-img img, .about-content h2, .about-content p").forEach((el) => {
    aboutObserver.observe(el);
});

// ==================== SERVICES SECTION ANIMATION ====================
const serviceObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Stagger animation for each service box
                setTimeout(() => {
                    entry.target.classList.add("show");
                }, index * (isMobile ? 100 : 150));
                serviceObserver.unobserve(entry.target);
            }
        });
    },
    {
        threshold: isMobile ? 0.1 : 0.2,
        rootMargin: '0px 0px -30px 0px'
    }
);

document.querySelectorAll(".service-box").forEach((box) => {
    serviceObserver.observe(box);
});

// ==================== PROJECT CARDS ANIMATION ====================
const projectObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0) scale(1)';
                }, index * (isMobile ? 80 : 100));
                projectObserver.unobserve(entry.target);
            }
        });
    },
    { 
        threshold: isMobile ? 0.05 : 0.1,
        rootMargin: '0px 0px -20px 0px'
    }
);

document.querySelectorAll('.project-card').forEach(card => {
    projectObserver.observe(card);
});

// ==================== SMOOTH SCROLL ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==================== ACTIVE NAV LINK ON SCROLL ====================
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.navbar a');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});

// ==================== CONTACT FORM ANIMATION ====================
const contactObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                contactObserver.unobserve(entry.target);
            }
        });
    },
    { 
        threshold: isMobile ? 0.1 : 0.2 
    }
);

const contactForm = document.querySelector('.contact form');
if (contactForm) {
    contactObserver.observe(contactForm);
}

// ==================== FOOTER ANIMATION ====================
const footerObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                footerObserver.unobserve(entry.target);
            }
        });
    },
    { 
        threshold: isMobile ? 0.05 : 0.1 
    }
);

const footerContent = document.querySelector('.footer-content');
const footerBottom = document.querySelector('.footer-bottom');

if (footerContent) footerObserver.observe(footerContent);
if (footerBottom) footerObserver.observe(footerBottom);

// ==================== HEADING ANIMATION ====================
const headingObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'zoomIn 0.8s ease-out forwards';
                headingObserver.unobserve(entry.target);
            }
        });
    },
    { 
        threshold: isMobile ? 0.3 : 0.5 
    }
);

document.querySelectorAll('.heading').forEach(heading => {
    headingObserver.observe(heading);
});

// ==================== TOUCH FEEDBACK FOR MOBILE ====================
if (isMobile) {
    document.querySelectorAll('.btn, .social-icons a, .socials li a, .project-card').forEach(element => {
        element.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.95)';
        });
        
        element.addEventListener('touchend', function() {
            this.style.transform = '';
        });
    });
}

// ==================== PERFORMANCE OPTIMIZATION ====================
// Reduce animations on low-end devices
if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
    document.documentElement.style.setProperty('--animation-duration', '0.3s');
}