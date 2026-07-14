const themeToggle = document.getElementById('themeToggle');
const bodyElement = document.body;

const savedTheme = localStorage.getItem('dlsjbc-theme');
if (savedTheme === 'light') {
    bodyElement.classList.remove('theme-dark');
    bodyElement.classList.add('theme-light');
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
} else {
    bodyElement.classList.add('theme-dark');
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
}

const setTheme = (mode) => {
    if (mode === 'light') {
        bodyElement.classList.replace('theme-dark', 'theme-light');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        localStorage.setItem('dlsjbc-theme', 'light');
    } else {
        bodyElement.classList.replace('theme-light', 'theme-dark');
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        localStorage.setItem('dlsjbc-theme', 'dark');
    }
};

themeToggle.addEventListener('click', () => {
    const isDark = bodyElement.classList.contains('theme-dark');
    setTheme(isDark ? 'light' : 'dark');
});

const themeStyles = document.createElement('style');
themeStyles.textContent = `
.theme-light {
    background: linear-gradient(180deg, #ECFDF5 0%, #D1FAE5 100%);
    color: #0F172A;
}
.theme-light .site-header {
    background: transparent;
    color: inherit;
}
.theme-light .site-header.scrolled {
    background: transparent;
    border: none;
    box-shadow: none;
}
.theme-light .nav-link,
.theme-light .brand-name,
.theme-light .footer-links a {
    color: #0F172A;
}
.theme-light .nav-link::after {
    background: linear-gradient(90deg, #10B981, #34D399);
}
.theme-light .btn-primary {
    color: #05180f;
}
.theme-light .glass-card,
.theme-light .feature-card,
.theme-light .program-card,
.theme-light .news-card,
.theme-light .gallery-card,
.theme-light .contact-info,
.theme-light .contact-form,
.theme-light .admission-stats,
.theme-light .hero-stats,
.theme-light .loader-card {
    background: rgba(255,255,255,0.72);
    border-color: rgba(15,23,42,0.08);
}
.theme-light .hero-visual {
    filter: brightness(1.08) saturate(0.92);
}
.theme-light .hero-overlay {
    background: radial-gradient(circle at center, rgba(255,255,255,0.18), transparent 28%),
                radial-gradient(circle at 20% 20%, rgba(255,255,255,0.08), transparent 12%);
}
.theme-light .glass-card:hover,
.theme-light .feature-card:hover,
.theme-light .program-card:hover,
.theme-light .news-card:hover,
.theme-light .gallery-card:hover,
.theme-light .contact-info:hover,
.theme-light .contact-form:hover,
.theme-light .admission-stats:hover,
.theme-light .hero-stats:hover {
    box-shadow: 0 28px 90px rgba(16,185,129,0.18);
}
.theme-light .footer-copy,
.theme-light .form-note,
.theme-light .map-placeholder,
.theme-light .text-muted {
    color: #475569;
}
.theme-light .brand-tag,
.theme-light p,
.theme-light .eyebrow,
.theme-light .news-date {
    color: #4B5563;
}
.theme-light .social-icons a,
.theme-light .icon-btn {
    background: rgba(15,23,42,0.08);
    color: #0F172A;
}
.theme-light .back-to-top {
    background: #10B981;
    color: #fff;
}
`;
document.head.appendChild(themeStyles);
