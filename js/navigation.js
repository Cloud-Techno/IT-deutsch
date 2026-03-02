// ==================== NAVIGATION ====================
export function initNavigation() {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            const target = link.dataset.nav;
            switchTab(target);
        });
    });
}

export function switchTab(tabId) {
    // Update nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.toggle('active', link.dataset.nav === tabId);
    });

    // Update content
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.toggle('active', content.id === tabId);
    });

    // Trigger reveal animations
    setTimeout(() => {
        document.querySelectorAll(`#${tabId} .reveal`).forEach(el => {
            el.classList.add('visible');
        });
    }, 100);

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}
