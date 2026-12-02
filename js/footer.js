/* STEPORA shared footer: included on all pages */
(function () {
    const inPages = /\/pages\//i.test(location.pathname.replace(/\\/g, "/"));
    const root = inPages ? "../" : "";
    const footer = `<footer class="stepora-footer"><div class="stepora-footer-grid">
 <section><a class="stepora-footer-logo" href="${root}index.html">STEPORA<span>.</span></a><p>Walk with confidence. Step into your style.</p></section>
 <section><h3>SHOP</h3><a href="${root}index.html#products">All footwear</a><a href="${root}pages/men.html">Men</a><a href="${root}pages/women.html">Women</a><a href="${root}pages/category.html?category=kids">Kids</a><a href="${root}pages/category.html?category=brands">Brands</a></section>
 <section><h3>HELP</h3><a href="${root}pages/contact.html">Contact</a><a href="${root}pages/about.html">About STEPORA</a><a href="${root}pages/cart.html">Cart</a><a href="${root}pages/wishlist.html">Wishlist</a></section>
 <section><h3>STAY IN STYLE</h3><p>Discover new arrivals and everyday favourites.</p></section></div>
 <div class="stepora-footer-bottom">© 2026 STEPORA. Walk into your style.</div></footer>`;
    document.write(footer);
})();