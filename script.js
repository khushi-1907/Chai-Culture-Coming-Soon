// Initialize Year
function initializeYear() {
    document.getElementById('year').textContent = new Date().getFullYear();
}

// Create Gold Particles
function createGoldParticles() {
    const container = document.getElementById('particles-container');
    const particleCount = 15;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'gold-particle';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.left = Math.random() * 100 + '%';

        const size = Math.random() * 4 + 1;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';

        particle.style.animationDelay = Math.random() * 5 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 5) + 's';

        container.appendChild(particle);
    }
}

// Animate Hero Content on Load
function animateHeroContent() {
    const heroContent = document.getElementById('hero-content');
    heroContent.classList.add('loaded');
}

// Setup Scroll Reveal
function setupScrollReveal() {
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => {
        observer.observe(el);
    });
}

// Countdown Timer
class CountdownTimer {
    constructor() {
        this.time = {
            days: 12,
            hours: 8,
            mins: 45,
            secs: 12
        };
        this.start();
    }

    start() {
        this.update();
        setInterval(() => this.update(), 1000);
    }

    update() {
        if (this.time.secs > 0) {
            this.time.secs--;
        } else {
            this.time.secs = 59;
            if (this.time.mins > 0) {
                this.time.mins--;
            } else {
                this.time.mins = 59;
                if (this.time.hours > 0) {
                    this.time.hours--;
                } else {
                    this.time.hours = 23;
                    this.time.days--;
                }
            }
        }
        this.render();
    }

    render() {
        document.getElementById('days').textContent = String(this.time.days).padStart(2, '0');
        document.getElementById('hours').textContent = String(this.time.hours).padStart(2, '0');
        document.getElementById('mins').textContent = String(this.time.mins).padStart(2, '0');
        document.getElementById('secs').textContent = String(this.time.secs).padStart(2, '0');
    }
}

// Form Handler
class SignupForm {
    constructor() {
        this.form = document.getElementById('signup-form');
        this.emailInput = document.getElementById('email-input');
        this.successMessage = document.getElementById('success-message');
        this.formContainer = document.getElementById('form-container');

        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
    }

    handleSubmit(e) {
        e.preventDefault();

        if (this.emailInput.value.trim()) {
            this.showSuccess();
        }
    }

    showSuccess() {
        this.form.classList.add('hidden');
        this.successMessage.classList.add('show');
    }
}

// Scroll to Section on Indicator Click
function setupScrollIndicator() {
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', () => {
            document.querySelector('.narrative-section').scrollIntoView({ behavior: 'smooth' });
        });
    }
}

// Initialize Everything on Page Load
window.addEventListener('load', () => {
    initializeYear();
    animateHeroContent();
    createGoldParticles();
    setupScrollReveal();
    setupScrollIndicator();
    new CountdownTimer();
    new SignupForm();
});
