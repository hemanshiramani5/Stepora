/* STEPORA shared responsive/accessibility enhancements */
document.addEventListener('DOMContentLoaded', () => {
    const cartCount = document.getElementById('cartCount');
    try {
        const c = JSON.parse(localStorage.getItem('steporaCart') || '[]');
        if (cartCount) cartCount.textContent = c.reduce((n, i) => n + (Number(i.quantity) || 1), 0);
    } catch (e) { }
    // Product images stay clickable through their product links. Add a keyboard-friendly zoom viewer.
    document.querySelectorAll('.product-card img,.category-card img,.product-image img').forEach(img => {
        if (img.closest('a')) return;
        img.style.cursor = 'zoom-in';
        img.addEventListener('click', () => {
            const overlay = document.createElement('div'); overlay.className = 'stepora-image-viewer';
            overlay.innerHTML = `<button aria-label="Close image" class="stepora-viewer-close">×</button><img alt="">`;
            overlay.querySelector('img').src = img.src; overlay.querySelector('img').alt = img.alt || 'Footwear preview';
            document.body.append(overlay); document.body.style.overflow = 'hidden';
            const close = () => { overlay.remove(); document.body.style.overflow = '' };
            overlay.querySelector('button').onclick = close; overlay.onclick = e => { if (e.target === overlay) close() };
            document.addEventListener('keydown', function esc(e) { if (e.key === 'Escape') { close(); document.removeEventListener('keydown', esc) } });
        });
    });
});
