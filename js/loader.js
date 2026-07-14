const loaderOverlay = document.getElementById('loaderOverlay');
const loaderProgress = document.getElementById('loaderProgress');

window.addEventListener('load', () => {
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.floor(Math.random() * 12) + 8;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            loaderProgress.style.width = '100%';
            loaderOverlay.style.opacity = '0';
            loaderOverlay.style.pointerEvents = 'none';
            setTimeout(() => loaderOverlay.remove(), 700);
        } else {
            loaderProgress.style.width = `${progress}%`;
        }
    }, 120);
});
