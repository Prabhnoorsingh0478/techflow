/* ============================================================
   JAVASCRIPT - INTERACTIVITY & FUNCTIONALITY
   Project: TechFlow Studio Portfolio Website
   ============================================================ */

// ============================================================
// 1. MOBILE MENU TOGGLE
// ============================================================

const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');

navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Close mobile menu when a link is clicked
const navItems = document.querySelectorAll('.nav-links a');
navItems.forEach(item => {
    item.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// ============================================================
// 2. SMOOTH SCROLL BEHAVIOR (Enhanced)
// ============================================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const element = document.querySelector(href);
            if (element) {
                element.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ============================================================
// 3. FORM SUBMISSION HANDLING
// ============================================================

const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        // Basic validation
        if (!name || !email || !message) {
            alert('Please fill in all fields!');
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email!');
            return;
        }

        // Log submission (In real app, send to server)
        console.log('Form Submitted:', {
            name,
            email,
            message
        });

        // Show success message
        alert(`Thank you, ${name}! We'll get back to you soon.`);

        // Reset form
        this.reset();
    });
}

// ============================================================
// 4. SCROLL ANIMATIONS
// ============================================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe service cards and portfolio items
document.querySelectorAll('.service-card, .portfolio-item, .skill-item, .price-card').forEach(el => {
    observer.observe(el);
});

// ============================================================
// 5. BUTTON CLICK HANDLERS
// ============================================================

const ctaButton = document.querySelector('.cta-button');
const priceButtons = document.querySelectorAll('.price-btn');

if (ctaButton) {
    ctaButton.addEventListener('click', () => {
        document.querySelector('#services').scrollIntoView({ behavior: 'smooth' });
    });
}

priceButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const planName = e.target.closest('.price-card').querySelector('h3').textContent;
        console.log(`${planName} plan selected`);
        alert(`You selected the ${planName} plan!`);
    });
});

// ============================================================
// 6. ACTIVE NAVIGATION LINK ON SCROLL
// ============================================================

window.addEventListener('scroll', () => {
    let current = '';
    
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${current}`) {
            item.classList.add('active');
        }
    });
});

// ============================================================
// 7. LAZY LOADING ANIMATION
// ============================================================

const cards = document.querySelectorAll('.service-card, .portfolio-item');
let delay = 0;

cards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
});

// ============================================================
// 8. PERFORMANCE: DEBOUNCE FUNCTION
// ============================================================

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ============================================================
// 9. ACCESSIBILITY: KEYBOARD NAVIGATION
// ============================================================

document.addEventListener('keydown', (e) => {
    // Escape key closes mobile menu
    if (e.key === 'Escape') {
        navLinks.classList.remove('active');
    }

    // Tab key for navigation
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

// ============================================================
// 10. CONSOLE WELCOME MESSAGE
// ============================================================

console.log('%cWelcome to TechFlow Studio!', 'color: #3498db; font-size: 20px; font-weight: bold;');
console.log('%cThis project demonstrates HTML5, CSS3, Flexbox, Grid, and Responsive Design', 'color: #2ecc71; font-size: 14px;');
console.log('%cCheck out the code to learn more!', 'color: #e74c3c; font-size: 14px;');