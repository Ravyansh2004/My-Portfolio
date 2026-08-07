// --- Scroll Animations (Intersection Observer) ---
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show-element');
            observer.unobserve(entry.target); // Run animation only once
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    const hiddenElements = document.querySelectorAll('.hidden-element');
    hiddenElements.forEach(el => observer.observe(el));
    
    initCustomCursor();
});


// --- Unique Interactive Custom Cursor Logic ---
function initCustomCursor() {
    const dot = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');

    if (!dot || !ring) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        // Instant dot positioning
        dot.style.left = `${mouseX}px`;
        dot.style.top = `${mouseY}px`;
    });

    // Smooth Lerp Animation for the Outer Glass Ring
    function renderCursor() {
        const lerpFactor = 0.15;
        ringX += (mouseX - ringX) * lerpFactor;
        ringY += (mouseY - ringY) * lerpFactor;

        ring.style.left = `${ringX}px`;
        ring.style.top = `${ringY}px`;

        requestAnimationFrame(renderCursor);
    }
    renderCursor();

    // Hover Scaling & Interactions
    const hoverTargets = document.querySelectorAll('a, button, .btn, .glass-card, .tech-pill, .logo, .social-icons a, .project-card, .profile-card-container');

    hoverTargets.forEach(target => {
        target.addEventListener('mouseenter', () => {
            document.body.classList.add('cursor-hover');
        });
        target.addEventListener('mouseleave', () => {
            document.body.classList.remove('cursor-hover');
        });
    });

    // Active Click Ripple State
    window.addEventListener('mousedown', () => {
        document.body.classList.add('cursor-active');
    });

    window.addEventListener('mouseup', () => {
        document.body.classList.remove('cursor-active');
    });
}


// --- Live Particle Background (Canvas) ---
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');

let width, height, particles;

// Configuration
const config = {
    particleCount: 75,
    particleColor: 'rgba(99, 102, 241, 0.45)', // primary indigo
    lineColor: 'rgba(6, 182, 212, 0.18)',     // accent cyan
    particleRadius: 1.5,
    maxDistance: 135,
    speed: 0.45
};

function resize() {
    if (!canvas) return;
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}

class Particle {
    constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * config.speed;
        this.vy = (Math.random() - 0.5) * config.speed;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        // Bounce off edges
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, config.particleRadius, 0, Math.PI * 2);
        ctx.fillStyle = config.particleColor;
        ctx.fill();
    }
}

function initParticles() {
    particles = [];
    const count = window.innerWidth < 768 ? Math.floor(config.particleCount / 2) : config.particleCount;
    for (let i = 0; i < count; i++) {
        particles.push(new Particle());
    }
}

let mouse = { x: null, y: null };

window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});

window.addEventListener('mouseout', () => {
    mouse.x = null;
    mouse.y = null;
});

window.addEventListener('resize', () => {
    resize();
    initParticles();
});

function animate() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();

        // Connect particles to each other
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < config.maxDistance) {
                ctx.beginPath();
                ctx.strokeStyle = config.lineColor;
                ctx.lineWidth = 1 - (distance / config.maxDistance);
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
            }
        }

        // Connect particles to mouse
        if (mouse.x && mouse.y) {
            const dx = particles[i].x - mouse.x;
            const dy = particles[i].y - mouse.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < config.maxDistance * 1.4) {
                ctx.beginPath();
                ctx.strokeStyle = 'rgba(99, 102, 241, 0.25)';
                ctx.lineWidth = 1 - (distance / (config.maxDistance * 1.4));
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(mouse.x, mouse.y);
                ctx.stroke();
                
                // Attraction to mouse
                particles[i].x -= dx * 0.004;
                particles[i].y -= dy * 0.004;
            }
        }
    }

    requestAnimationFrame(animate);
}

// Start Particle System
resize();
initParticles();
animate();

// --- Navbar Glass Effect on Scroll ---
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.glass-nav');
    if (!nav) return;
    if (window.scrollY > 50) {
        nav.style.background = 'rgba(7, 9, 14, 0.9)';
        nav.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.6)';
    } else {
        nav.style.background = 'rgba(7, 9, 14, 0.75)';
        nav.style.boxShadow = 'none';
    }
});
