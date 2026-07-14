const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
const observerOptions = { threshold: 0.18 };
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translate(0, 0)';
            entry.target.style.animationPlayState = 'running';
            revealObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

revealElements.forEach(el => {
    revealObserver.observe(el);
});

const counters = document.querySelectorAll('[data-target]');
const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counter = entry.target;
            const updateCount = () => {
                const target = +counter.dataset.target;
                const current = +counter.innerText;
                const increment = Math.max(Math.ceil(target / 120), 1);
                if (current < target) {
                    counter.innerText = current + increment;
                    setTimeout(updateCount, 20);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
            countObserver.unobserve(counter);
        }
    });
}, { threshold: 0.5 });

counters.forEach(counter => countObserver.observe(counter));

const galleryCards = document.querySelectorAll('.gallery-card');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxClose = document.getElementById('lightboxClose');

galleryCards.forEach(card => {
    card.addEventListener('click', () => {
        const img = card.querySelector('img');
        lightboxImage.src = img.src;
        lightbox.classList.add('active');
    });
});

lightboxClose.addEventListener('click', () => lightbox.classList.remove('active'));
lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
        lightbox.classList.remove('active');
    }
});

const scrollProgress = document.getElementById('scrollProgress');
window.addEventListener('scroll', () => {
    const total = document.body.scrollHeight - window.innerHeight;
    const progress = (window.scrollY / total) * 100;
    scrollProgress.style.width = `${progress}%`;
});

const cursorFollower = document.getElementById('cursorFollower');
window.addEventListener('mousemove', (event) => {
    cursorFollower.style.left = `${event.clientX}px`;
    cursorFollower.style.top = `${event.clientY}px`;
});

const linksAndButtons = document.querySelectorAll('a, button, .card-link');
linksAndButtons.forEach(item => {
    item.addEventListener('mouseenter', () => {
        cursorFollower.style.transform = 'translate(-50%, -50%) scale(1.6)';
        cursorFollower.style.background = 'rgba(29,185,84,0.45)';
    });
    item.addEventListener('mouseleave', () => {
        cursorFollower.style.transform = 'translate(-50%, -50%) scale(0.95)';
        cursorFollower.style.background = 'rgba(29,185,84,0.25)';
    });
});

const menuToggle = document.getElementById('menuToggle');
const navList = document.querySelector('.nav-list');
menuToggle.addEventListener('click', () => {
    navList.classList.toggle('open');
});

const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', (event) => {
        event.preventDefault();
        navLinks.forEach(item => item.classList.remove('active'));
        link.classList.add('active');
        navList.classList.remove('open');
        const targetId = link.getAttribute('href').slice(1);
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

const contactForm = document.getElementById('contactForm');
contactForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const submitButton = contactForm.querySelector('button[type="submit"]');
    submitButton.textContent = 'Sending...';
    setTimeout(() => {
        submitButton.textContent = 'Send Message';
        contactForm.reset();
        alert('Your message has been submitted. We will contact you soon.');
    }, 900);
});

const heroLabel = document.querySelector('.hero-copy .eyebrow');
if (heroLabel) {
    const text = heroLabel.textContent.trim();
    heroLabel.textContent = '';
    let index = 0;
    const typing = () => {
        if (index < text.length) {
            heroLabel.textContent += text[index];
            index += 1;
            setTimeout(typing, 50);
        }
    };
    typing();
}

const heroVisual = document.querySelector('.hero-visual');
const heroSection = document.querySelector('.hero');
if (heroVisual) {
    const slides = [
        "url('../assets/images/background4.png')"
    ];

    let activeSlide = 0;
    heroVisual.style.setProperty('--hero-bg-current', slides[activeSlide]);
    heroVisual.style.setProperty('--hero-bg-next', slides[(activeSlide + 1) % slides.length]);

    setInterval(() => {
        const nextSlide = (activeSlide + 1) % slides.length;
        heroVisual.style.setProperty('--hero-bg-next', slides[nextSlide]);
        heroVisual.classList.add('slide-alt');

        setTimeout(() => {
            activeSlide = nextSlide;
            heroVisual.style.setProperty('--hero-bg-current', slides[activeSlide]);
            heroVisual.classList.remove('slide-alt');
        }, 1200);
    }, 5000);
}

const updateHeroParallax = () => {
    if (!heroVisual || !heroSection) return;
    const offset = Math.min(window.scrollY * 0.03, 9);
    heroVisual.style.backgroundPosition = `center calc(50% + ${offset}px)`;
};

window.addEventListener('scroll', updateHeroParallax);
updateHeroParallax();