// ==========================================
// INITIALIZATION
// ==========================================

// Initialize AOS (Animate On Scroll)
AOS.init({
    duration: 1000,
    once: true,
    offset: 100,
    easing: 'ease-out-cubic'
});

// ==========================================
// NAVIGATION
// ==========================================

const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Active link on scroll
const sections = document.querySelectorAll('section[id]');

function activateNavLink() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (navLink) navLink.classList.add('active');
        }
    });
}

window.addEventListener('scroll', activateNavLink);

// ==========================================
// TYPING EFFECT
// ==========================================

const typingText = document.getElementById('typing-text');
const roles = [
    'Software Engineer',
    'Full-Stack Developer',
    'Data Scientist',
    'Problem Solver',
    'ML Enthusiast'
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 150;

function typeEffect() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
        typingText.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 100;
    } else {
        typingText.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 150;
    }

    if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        typingSpeed = 2000; // Pause at end
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typingSpeed = 500; // Pause before next word
    }

    setTimeout(typeEffect, typingSpeed);
}

// Start typing effect
typeEffect();

// ==========================================
// SCROLL TO TOP BUTTON
// ==========================================

const scrollToTopBtn = document.getElementById('scroll-to-top');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollToTopBtn.classList.add('visible');
    } else {
        scrollToTopBtn.classList.remove('visible');
    }
});

scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ==========================================
// SMOOTH SCROLLING FOR ANCHOR LINKS
// ==========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        
        if (targetId === '#') return;
        
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ==========================================
// CONTACT FORM HANDLING
// ==========================================

const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value
    };

    // Show success message
    alert(`Thank you ${formData.name}! Your message has been received. I'll get back to you soon!`);
    
    // Reset form
    contactForm.reset();
    
    // In a real application, you would send this data to a server
    // Example using fetch:
    /*
    fetch('your-server-endpoint', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
    })
    .then(response => response.json())
    .then(data => {
        alert('Message sent successfully!');
        contactForm.reset();
    })
    .catch(error => {
        console.error('Error:', error);
        alert('There was an error sending your message. Please try again.');
    });
    */
});

// ==========================================
// DYNAMIC IMAGE LOADING
// ==========================================

// Generate placeholder images for profile and projects
function generatePlaceholderImage(width, height, text, gradient) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    
    // Create gradient background
    const grd = ctx.createLinearGradient(0, 0, width, height);
    if (gradient === 'primary') {
        grd.addColorStop(0, '#667eea');
        grd.addColorStop(1, '#764ba2');
    } else if (gradient === 'secondary') {
        grd.addColorStop(0, '#4facfe');
        grd.addColorStop(1, '#00f2fe');
    } else if (gradient === 'accent') {
        grd.addColorStop(0, '#f093fb');
        grd.addColorStop(1, '#f5576c');
    }
    
    ctx.fillStyle = grd;
    ctx.fillRect(0, 0, width, height);
    
    // Add text
    ctx.fillStyle = 'white';
    ctx.font = 'bold 40px Inter';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, width / 2, height / 2);
    
    return canvas.toDataURL();
}

// Set placeholder images
window.addEventListener('load', () => {
    const profileImg = document.getElementById('profile-img');
    if (profileImg) {
        profileImg.src = generatePlaceholderImage(500, 500, 'SA', 'primary');
    }

    const project1Img = document.getElementById('project1-img');
    if (project1Img) {
        project1Img.src = generatePlaceholderImage(600, 400, 'Data Analysis', 'primary');
    }

    const project2Img = document.getElementById('project2-img');
    if (project2Img) {
        project2Img.src = generatePlaceholderImage(600, 400, 'API Service', 'secondary');
    }

    const project3Img = document.getElementById('project3-img');
    if (project3Img) {
        project3Img.src = generatePlaceholderImage(600, 400, 'AI/ML', 'accent');
    }
});

// ==========================================
// PARALLAX EFFECT FOR BACKGROUND ORBS
// ==========================================

const orbs = document.querySelectorAll('.gradient-orb');

window.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;

    orbs.forEach((orb, index) => {
        const speed = (index + 1) * 20;
        const x = (mouseX - 0.5) * speed;
        const y = (mouseY - 0.5) * speed;
        
        orb.style.transform = `translate(${x}px, ${y}px)`;
    });
});

// ==========================================
// SKILL CIRCLE ANIMATION ON SCROLL
// ==========================================

const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const circleObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const circles = entry.target.querySelectorAll('.circle-progress');
            circles.forEach(circle => {
                circle.style.animation = 'none';
                setTimeout(() => {
                    circle.style.animation = '';
                }, 10);
            });
        }
    });
}, observerOptions);

const skillCirclesSection = document.querySelector('.skill-circles');
if (skillCirclesSection) {
    circleObserver.observe(skillCirclesSection.closest('section'));
}

// ==========================================
// CURSOR TRAIL EFFECT (OPTIONAL)
// ==========================================

const coords = { x: 0, y: 0 };
const circles = [];
const colors = ['#667eea', '#764ba2', '#4facfe', '#00f2fe'];

// Create cursor trail circles
for (let i = 0; i < 20; i++) {
    const circle = document.createElement('div');
    circle.style.position = 'fixed';
    circle.style.width = '10px';
    circle.style.height = '10px';
    circle.style.borderRadius = '50%';
    circle.style.pointerEvents = 'none';
    circle.style.zIndex = '9999';
    circle.style.transition = 'all 0.1s ease';
    document.body.appendChild(circle);
    circles.push(circle);
}

window.addEventListener('mousemove', (e) => {
    coords.x = e.clientX;
    coords.y = e.clientY;
});

function animateCircles() {
    let x = coords.x;
    let y = coords.y;

    circles.forEach((circle, index) => {
        circle.style.left = x - 5 + 'px';
        circle.style.top = y - 5 + 'px';
        circle.style.transform = `scale(${(circles.length - index) / circles.length})`;
        circle.style.backgroundColor = colors[index % colors.length];
        circle.style.opacity = (circles.length - index) / circles.length * 0.3;

        const nextCircle = circles[index + 1] || circles[0];
        x += (nextCircle.offsetLeft - x) * 0.3;
        y += (nextCircle.offsetTop - y) * 0.3;
    });

    requestAnimationFrame(animateCircles);
}

animateCircles();

// ==========================================
// PERFORMANCE OPTIMIZATIONS
// ==========================================

// Debounce function for scroll events
function debounce(func, wait = 20, immediate = true) {
    let timeout;
    return function() {
        const context = this;
        const args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// Apply debounce to scroll-heavy functions
window.addEventListener('scroll', debounce(() => {
    // Any additional scroll-based animations
}));

// ==========================================
// CONSOLE MESSAGE
// ==========================================

console.log('%c👋 Welcome to my portfolio!', 'color: #667eea; font-size: 24px; font-weight: bold;');
console.log('%cInterested in the code? Check out my GitHub: https://github.com/shabiir139', 'color: #4facfe; font-size: 14px;');
