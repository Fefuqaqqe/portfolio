const initCustomCursor = () => {
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');
    if (!cursorDot || !cursorOutline || window.innerWidth <= 1024) return;
    
    let mouseX = 0, mouseY = 0;
    let outlineX = 0, outlineY = 0;
    
    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
    }, { passive: true });
    
    const updateOutline = () => {
        const speed = 0.15;
        outlineX += (mouseX - outlineX) * speed;
        outlineY += (mouseY - outlineY) * speed;
        cursorOutline.style.transform = `translate3d(${outlineX}px, ${outlineY}px, 0) translate(-50%, -50%)`;
        requestAnimationFrame(updateOutline);
    };
    requestAnimationFrame(updateOutline);
};

const initScrollReveal = () => {
    const elements = document.querySelectorAll('.reveal, .reveal-collage');
    if (!elements.length) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.05, rootMargin: '0px 0px -20px 0px' });
    
    elements.forEach(el => observer.observe(el));
};

const initScrollNavigation = () => {
    const btnTop = document.querySelector('.scroll-top');
    const btnBottom = document.querySelector('.scroll-bottom');
    const sections = document.querySelectorAll('.portfolio-container > section');
    if (!sections.length) return;
    
    const getCurrentIndex = () => {
        let maxVisibleHeight = 0;
        let currentIndex = 0;
        sections.forEach((section, index) => {
            const rect = section.getBoundingClientRect();
            const visibleTop = Math.max(0, rect.top);
            const visibleBottom = Math.min(window.innerHeight, rect.bottom);
            const visibleHeight = visibleBottom - visibleTop;
            if (visibleHeight > maxVisibleHeight) {
                maxVisibleHeight = visibleHeight;
                currentIndex = index;
            }
        });
        return currentIndex;
    };
    
    if (btnTop) {
        btnTop.addEventListener('click', () => {
            const idx = getCurrentIndex();
            const currentRect = sections[idx].getBoundingClientRect();
            if (currentRect.top < -60) {
                window.scrollTo({ top: window.scrollY + currentRect.top - 80, behavior: 'smooth' });
            } else if (idx > 0) {
                const prevRect = sections[idx - 1].getBoundingClientRect();
                window.scrollTo({ top: window.scrollY + prevRect.top - 80, behavior: 'smooth' });
            } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    }
    
    if (btnBottom) {
        btnBottom.addEventListener('click', () => {
            const idx = getCurrentIndex();
            if (idx === sections.length - 1) {
                document.querySelector('.footer')?.scrollIntoView({ behavior: 'smooth' });
            } else {
                const nextRect = sections[idx + 1].getBoundingClientRect();
                window.scrollTo({ top: window.scrollY + nextRect.top - 80, behavior: 'smooth' });
            }
        });
    }
};

document.addEventListener('DOMContentLoaded', () => {
    initCustomCursor();
    initScrollReveal();
    initScrollNavigation();
});