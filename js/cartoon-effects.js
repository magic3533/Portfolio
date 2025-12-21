// ==================== CARTOON & 3D INTERACTIVE EFFECTS ====================

// ==================== SPARKLE EFFECT ON MOUSE MOVE ====================
const sparkleContainer = document.getElementById('sparkle-container');
let sparkleCount = 0;
const maxSparkles = 20;

function createSparkle(x, y) {
    if (sparkleCount >= maxSparkles) return;

    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle-star';
    sparkle.style.left = x + 'px';
    sparkle.style.top = y + 'px';
    sparkle.style.animationDelay = Math.random() * 0.5 + 's';

    sparkleContainer.appendChild(sparkle);
    sparkleCount++;

    setTimeout(() => {
        sparkle.remove();
        sparkleCount--;
    }, 2000);
}

// Throttle sparkle creation for performance
let lastSparkleTime = 0;
document.addEventListener('mousemove', (e) => {
    const now = Date.now();
    if (now - lastSparkleTime > 100 && Math.random() > 0.7) {
        createSparkle(e.clientX, e.clientY);
        lastSparkleTime = now;
    }
});

// ==================== CURSOR GLOW TRAIL ====================
const cursorGlow = document.getElementById('cursor-glow');
let cursorX = 0, cursorY = 0;
let glowX = 0, glowY = 0;

document.addEventListener('mousemove', (e) => {
    cursorX = e.clientX;
    cursorY = e.clientY;
});

function animateCursorGlow() {
    const speed = 0.1;
    glowX += (cursorX - glowX) * speed;
    glowY += (cursorY - glowY) * speed;

    cursorGlow.style.left = glowX + 'px';
    cursorGlow.style.top = glowY + 'px';

    requestAnimationFrame(animateCursorGlow);
}
animateCursorGlow();

// ==================== MASCOT INTERACTIONS ====================
const mascot = document.getElementById('mascot');
const mascotSpeech = document.querySelector('.mascot-speech');
const speeches = [
    "Hi! Need help? 👋",
    "Welcome to my portfolio! ✨",
    "Click to say hello! 🎉",
    "Let's build something cool! 🚀",
    "Thanks for visiting! 💖",
    "Scroll down for more! ⬇️",
    "I love coding! 💻",
    "Let's connect! 🤝"
];

let speechIndex = 0;
let mascotClickCount = 0;

if (mascot) {
    mascot.addEventListener('click', () => {
        mascotClickCount++;
        speechIndex = (speechIndex + 1) % speeches.length;

        // Update speech bubble
        mascotSpeech.textContent = speeches[speechIndex];
        mascotSpeech.style.opacity = '1';
        mascotSpeech.style.transform = 'scale(1) translateY(0)';

        // Add bounce effect
        mascot.style.animation = 'none';
        mascot.offsetHeight; // Trigger reflow
        mascot.style.animation = 'mascotBounce 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)';

        // Hide speech after delay
        setTimeout(() => {
            mascotSpeech.style.opacity = '0';
            mascotSpeech.style.transform = 'scale(0.8) translateY(10px)';
        }, 3000);

        // Easter egg after 5 clicks
        if (mascotClickCount === 5) {
            mascotSpeech.textContent = "You found the secret! 🎊";
            createConfetti();
            mascotClickCount = 0;
        }
    });
}

// ==================== CONFETTI EFFECT ====================
function createConfetti() {
    const colors = ['#ff014f', '#DF8908', '#8a2be2', '#00ced1', '#ffd700', '#00ff88'];
    const confettiCount = 50;

    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            width: ${Math.random() * 10 + 5}px;
            height: ${Math.random() * 10 + 5}px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            left: ${Math.random() * 100}vw;
            top: -20px;
            border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
            pointer-events: none;
            z-index: 10000;
            animation: confettiFall ${Math.random() * 3 + 2}s linear forwards;
        `;

        document.body.appendChild(confetti);

        setTimeout(() => confetti.remove(), 5000);
    }
}

// Add confetti animation styles
const confettiStyle = document.createElement('style');
confettiStyle.textContent = `
    @keyframes confettiFall {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(confettiStyle);

// ==================== TILT CARD EFFECT ====================
const tiltCards = document.querySelectorAll('.tilt-card');

tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    });
});

// ==================== SKILL BAR ANIMATION ON SCROLL ====================
const skillBars = document.querySelectorAll('.skill-progress');
const skillsSection = document.querySelector('.skills-container');

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            skillBars.forEach(bar => {
                const progress = bar.getAttribute('data-progress');
                bar.style.width = progress + '%';
            });
            skillObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

if (skillsSection) {
    skillObserver.observe(skillsSection);
}

// ==================== FLOATING BADGE MOUSE TRACKING ====================
const floatingBadges = document.querySelectorAll('.floating-badge');

document.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;

    floatingBadges.forEach((badge, index) => {
        const offsetX = (mouseX - 0.5) * 20 * (index % 2 === 0 ? 1 : -1);
        const offsetY = (mouseY - 0.5) * 20 * (index % 2 === 0 ? -1 : 1);
        badge.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
    });
});

// ==================== TECH ICON PARALLAX ====================
const techIcons = document.querySelectorAll('.tech-icon-3d');

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    techIcons.forEach((icon, index) => {
        const speed = 0.05 * (index + 1);
        const yOffset = scrollY * speed;
        const rotation = scrollY * 0.02 * (index % 2 === 0 ? 1 : -1);
        icon.style.transform = `translateY(${yOffset}px) rotateZ(${rotation}deg)`;
    });
});

// ==================== CONTACT ICON 3D HOVER ====================
const contactIcons = document.querySelectorAll('.contact-icon-3d');

contactIcons.forEach(icon => {
    icon.addEventListener('mousemove', (e) => {
        const rect = icon.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        const rotateY = x / 5;
        const rotateX = -y / 5;

        icon.style.transform = `translateY(-10px) rotateY(${rotateY}deg) rotateX(${rotateX}deg)`;
    });

    icon.addEventListener('mouseleave', () => {
        icon.style.transform = 'translateY(0) rotateY(0) rotateX(0)';
    });
});

// ==================== BUTTON RIPPLE EFFECT ====================
const buttons = document.querySelectorAll('.btn, .btn-3d, .gradient-btn');

buttons.forEach(button => {
    button.addEventListener('click', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const ripple = document.createElement('span');
        ripple.style.cssText = `
            position: absolute;
            background: rgba(255, 255, 255, 0.5);
            border-radius: 50%;
            width: 0;
            height: 0;
            left: ${x}px;
            top: ${y}px;
            transform: translate(-50%, -50%);
            animation: rippleEffect 0.6s ease-out forwards;
            pointer-events: none;
        `;

        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes rippleEffect {
        to {
            width: 300px;
            height: 300px;
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// ==================== EMOJI DECORATION MOUSE PARALLAX ====================
const emojis = document.querySelectorAll('.emoji-decoration');

document.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX / window.innerWidth - 0.5;
    const mouseY = e.clientY / window.innerHeight - 0.5;

    emojis.forEach((emoji, index) => {
        const speed = (index + 1) * 10;
        const x = mouseX * speed;
        const y = mouseY * speed;
        emoji.style.transform = `translate(${x}px, ${y}px) rotate(${mouseX * 10}deg)`;
    });
});

// ==================== SCROLL PROGRESS INDICATOR ====================
function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;

    // Update mascot position based on scroll
    if (mascot) {
        const yOffset = Math.sin(scrollPercent * 0.1) * 10;
        mascot.style.transform = `translateY(${yOffset}px)`;
    }
}

window.addEventListener('scroll', updateScrollProgress);

// ==================== TYPING EFFECT FOR SUBTITLES ====================
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';

    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// ==================== INITIALIZE ON DOM LOAD ====================
document.addEventListener('DOMContentLoaded', () => {
    // Hide cursor glow on mobile
    if ('ontouchstart' in window) {
        cursorGlow.style.display = 'none';
    }

    // Add loaded class for entrance animations
    document.body.classList.add('loaded');

    // Initialize any additional effects
    console.log('Cartoon effects initialized! 🎨');
});

// ==================== PERFORMANCE OPTIMIZATION ====================
// Reduce animations on low-power devices
if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
    document.documentElement.style.setProperty('--glow-intensity', '0.5');

    // Disable some heavy effects
    const heavyAnimations = document.querySelectorAll('.sparkle-container, .cursor-glow');
    heavyAnimations.forEach(el => el.style.display = 'none');
}

// Respect reduced motion preference
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const allAnimated = document.querySelectorAll('*');
    allAnimated.forEach(el => {
        el.style.animationDuration = '0.001s';
        el.style.transitionDuration = '0.001s';
    });
}
