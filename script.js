document.addEventListener('DOMContentLoaded', () => {

    // MOBILE NAVIGATION
    const menu = document.getElementById('menu');
    const nav = document.getElementById('nav');

    if (menu && nav) {
        menu.setAttribute('aria-expanded', 'false');

        menu.addEventListener('click', () => {
            const isOpen = nav.classList.toggle('open');
            menu.setAttribute('aria-expanded', String(isOpen));
        });

        nav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('open');
                menu.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // AUTOMATIC COPYRIGHT YEAR
    const year = document.getElementById('year');

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    // SCROLL REVEAL ANIMATIONS
    const revealElements = document.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window) {

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12
        });

        revealElements.forEach(element => {
            observer.observe(element);
        });

    } else {
        revealElements.forEach(element => {
            element.classList.add('visible');
        });
    }

    // SCROLL PROGRESS BAR
    const progress = document.getElementById('progress');

    if (progress) {

        function updateProgress() {
            const maxScroll =
                document.documentElement.scrollHeight - window.innerHeight;

            const percentage = maxScroll > 0
                ? (window.scrollY / maxScroll) * 100
                : 0;

            progress.style.width = percentage + '%';
        }

        window.addEventListener('scroll', updateProgress, {
            passive: true
        });

        updateProgress();
    }

});