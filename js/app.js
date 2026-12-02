/* Shared layout + per-page rendering. Each HTML file sets data-page / data-root on <body>. */
(() => {
    const page = document.body.dataset.page, root = document.body.dataset.root || '', q = new URLSearchParams(location.search);
    const L = p => p === 'index' ? root + 'index.html' : (root ? '' : 'pages/') + p + '.html', app = $('#app');
    const NAV = [['shop', 'Shop'], ['men', 'Men'], ['women', 'Women'], ['kids', 'Kids'], ['new', 'New'], ['best', 'Best Sellers'], ['sale', 'Sale']];
    const CATS = ['sneakers', 'running', 'boots', 'sandals', 'loafers'], cap = s => s[0].toUpperCase() + s.slice(1);
    const stars = r => '★'.repeat(Math.round(r)) + '☆'.repeat(5 - Math.round(r)) + ` ${r}`;
    const img = (p, v = 0, c) => `<img src="${shoe(HEX[c || p.colors[0]], v)}" alt="${p.name} in ${c || p.colors[0]}, ${['side', 'mirrored', 'angled'][v]} view" loading="lazy" width="300" height="220">`;
    const price = p => `<span class="price">${money(p.now)}${p.sale ? `<s>${money(p.price)}</s>` : ''}</span>`;
    function card(p) {
        return `<article class="card"><a href="${L('product')}?id=${p.id}">${p.sale ? '<span class="tag">Sale</span>' : p.isNew ? '<span class="tag">New</span>' : ''}<div class="img">${img(p)}</div><h3>${p.name}</h3></a>
<button class="heart" data-wish="${p.id}" aria-pressed="${Wish.has(p.id)}" aria-label="Save ${p.name} to wishlist">♥</button><p>${cap(p.cat)} · ${cap(p.g)} · ${stars(p.rating)}</p><p>${price(p)}</p><button class="btn" data-add="${p.id}">Quick add</button></article>`
    }
    function mount() {
        $('#site-header').innerHTML = `<a class="skip" href="#app">Skip to content</a><div class="wrap bar"><a class="logo" href="${L('index')}">Step<i>ora</i></a><nav id="nav" aria-label="Main">${NAV.map(n => `<a href="${L(n[0])}" ${page === n[0] ? 'aria-current="page"' : ''}>${n[1]}</a>`).join('')}<a href="${L('category')}?c=sneakers">Categories</a></nav><span class="sp"></span>
<form class="sf" action="${L('search')}" role="search"><label class="skip" for="hq">Search</label><input id="hq" name="q" type="search" placeholder="Search shoes" value="${page === 'search' ? (q.get('q') || '').replace(/"/g, '') : ''}"></form>
<a class="ic" href="${L('wishlist')}" aria-label="Wishlist">♡<b data-wish-count>0</b></a><a class="ic" href="${L('cart')}" aria-label="Cart">🛒<b data-cart-count>0</b></a><a class="ic" href="${L('account')}" aria-label="Account">👤</a><button class="ic menu" aria-expanded="false" aria-controls="nav" aria-label="Menu">☰</button></div>`;
        $('.menu').onclick = e => { const o = $('#nav').classList.toggle('open'); e.currentTarget.setAttribute('aria-expanded', o) };
        $('#site-footer').innerHTML = `<div class="wrap cols"><div><h3>Stepora</h3><p>Comfort, style and quality for every step. This is a demo store; no real orders are taken.</p></div><div><h3>Explore</h3>${[['about', 'About'], ['contact', 'Contact & help'], ['account', 'Account'], ['wishlist', 'Wishlist'], ['cart', 'Cart']].map(x => `<a href="${L(x[0])}">${x[1]}</a>`).join('')}${CATS.map(c => `<a href="${L('category')}?c=${c}">${cap(c)}</a>`).join('')}</div></div>`; Cart.badge()
    }
    function empty(t, m, href, cta) { return `<div class="empty"><div class="big" aria-hidden="true">:(</div><h2>${t}</h2><p>${m}</p><a class="btn" href="${href}">${cta}</a></div>` }
    /* ---- listing with filters / sort / load more ---- */
    function listing(base, title, sub, pre = {}) {
        const f = { sort: 'featured', cat: pre.cat || '', size: '', color: '', price: '', rating: '', avail: '', ...pre }; let n = 8;
        const all = P.filter(base), sel = (k, l, o) => `<select data-f="${k}" aria-label="${l}"><option value="">${l}</option>${o.map(x => `<option value="${x[0]}" ${String(f[k]) === String(x[0]) ? 'selected' : ''}>${x[1]}</option>`).join('')}</select>`;
        app.innerHTML = `<div class="wrap sec"><h1>${title}</h1><p>${sub}</p><div class="filters">${sel('cat', 'Category', CATS.map(c => [c, cap(c)]))}${sel('size', 'Size', [...new Set(P.flatMap(p => p.sizes.map(s => s.s)))].sort((a, b) => a - b).map(s => [s, 'Size ' + s]))}${sel('color', 'Color', Object.keys(HEX).map(c => [c, c]))}${sel('price', 'Price', [[75, 'Under $75'], [125, 'Under $125'], [999, 'Any']])}${sel('rating', 'Rating', [[4.5, '4.5★ & up'], [4, '4★ & up']])}${sel('avail', 'Availability', [['in', 'In stock']])}
<select data-f="sort" aria-label="Sort by"><option value="featured">Featured</option><option value="new">Newest</option><option value="lo">Price: low to high</option><option value="hi">Price: high to low</option><option value="pop">Most popular</option></select></div><p id="cnt" aria-live="polite"></p><div id="grid" class="grid"></div><p style="text-align:center"><button id="more" class="btn alt">Load more</button></p></div>`;
        const draw = () => {
            let r = all.filter(p => (!f.cat || p.cat === f.cat) && (!f.color || p.colors.includes(f.color)) && (!f.price || p.now < +f.price) && (!f.rating || p.rating >= +f.rating) && (!f.size || p.sizes.some(s => s.s == f.size && s.ok)) && (!f.avail || p.sizes.some(s => s.ok)));
            r.sort({ featured: (a, b) => a.order - b.order, new: (a, b) => b.isNew - a.isNew || b.order - a.order, lo: (a, b) => a.now - b.now, hi: (a, b) => b.now - a.now, pop: (a, b) => b.pop - a.pop }[f.sort]);
            $('#cnt').textContent = r.length + ' products'; $('#grid').innerHTML = r.length ? r.slice(0, n).map(card).join('') : `<div style="grid-column:1/-1">${empty('No shoes match', 'Try removing a filter.', L('shop'), 'Reset filters')}</div>`; $('#more').hidden = n >= r.length
        };
        $$('[data-f]').forEach(s => s.onchange = () => { f[s.dataset.f] = s.value; n = 8; draw() }); $('#more').onclick = () => { n += 8; draw() };
        $('#grid').innerHTML = '<div class="skel"></div>'.repeat(4); setTimeout(draw, 250)
    }
    /* ---- pages ---- */
    const R = {
        index() {
            const best = [...P].sort((a, b) => b.pop - a.pop).slice(0, 4), p = P[8];
            app.innerHTML = `<div class="wrap sec"><div class="hero"><div><h1>Walk like you mean it.</h1><p>Cushioned runners, everyday sneakers and boots built to go the distance. Free shipping over $150.</p><a class="btn" style="background:var(--sun);color:var(--ink)" href="${L('new')}">Shop new arrivals</a></div><div class="art">${img(p, 2)}</div></div>
<h2 style="margin-top:2rem">Collections</h2><div class="tiles">${[['men', 'Men'], ['women', 'Women'], ['kids', 'Kids'], ['sale', 'Sale']].map(x => `<a class="tile" href="${L(x[0])}">${x[1]}</a>`).join('')}</div>
<h2 style="margin-top:2rem">Best sellers</h2><div class="grid">${best.map(card).join('')}</div>
<div class="panel" style="margin-top:2rem;background:var(--sun)"><h2>Use code STEP10 for 10% off</h2><p>Demo code, works in the cart.</p></div>
<div class="cols" style="margin-top:2rem"><div><h2>Made to be lived in</h2><p>Stepora began with one idea: shoes should feel good on day one and day one thousand. <a href="${L('about')}">Read our story</a>.</p></div><form id="nl" novalidate><label for="ne">Newsletter</label><input id="ne" type="email" placeholder="you@example.com" required><span class="err" id="nerr"></span><br><button class="btn">Subscribe</button></form></div></div>`;
            $('#nl').onsubmit = e => { e.preventDefault(); const v = $('#ne').value; /^\S+@\S+\.\S+$/.test(v) ? ($('#nerr').textContent = '', toast('Thanks! You are subscribed (demo).'), e.target.reset()) : $('#nerr').textContent = 'Enter a valid email, like name@example.com.' }
        },
        shop: () => listing(() => 1, 'Shop all', 'Every Stepora shoe in one place.'),
        men: () => listing(p => p.g === 'men', 'Men’s collection', 'Sneakers, runners, boots and more.'),
        women: () => listing(p => p.g === 'women', 'Women’s collection', 'Everyday comfort and standout style.'),
        kids() { listing(p => p.g === 'kids', 'Kids’ collection', 'Sizes 1–6. Measure heel to toe and add 1 cm of growing room.') },
        new: () => listing(p => p.isNew, 'New arrivals', 'Just landed: our latest drops.'),
        best: () => listing(() => 1, 'Best sellers', 'Our most-loved pairs, rated by customers.', { sort: 'pop' }),
        sale: () => listing(p => p.sale, 'Sale', 'Limited-time prices on selected pairs.'),
        category() { const c = CATS.includes(q.get('c')) ? q.get('c') : 'sneakers'; listing(p => p.cat === c, cap(c), `Browse all ${c}.`, { cat: c }); app.insertAdjacentHTML('afterbegin', `<div class="wrap tabs" style="padding-top:1rem">${CATS.map(x => `<a class="btn ${x === c ? '' : 'alt'}" href="${L('category')}?c=${x}">${cap(x)}</a>`).join('')}</div>`) },
        search() {
            const t = (q.get('q') || '').trim().toLowerCase(); listing(p => !t || (p.name + p.cat + p.g + p.colors.join()).toLowerCase().includes(t), t ? `Results for “${t.replace(/</g, '')}”` : 'All products', 'Search our catalogue.');
            if (t && !P.some(p => (p.name + p.cat + p.g + p.colors.join()).toLowerCase().includes(t))) setTimeout(() => { $('#grid').innerHTML = `<div style="grid-column:1/-1">${empty('No results', 'Check your spelling, or try “running”, “boots” or a color.', L('shop'), 'Browse all shoes')}</div>` }, 300)
        },
        product() {
            const p = byId(q.get('id')); if (!p) return app.innerHTML = empty('Product not found', 'That pair is not in our catalogue.', L('shop'), 'Back to shop');
            let col = p.colors[0], size = null, view = 0, qty = 1; document.title = p.name + ' | Stepora';
            const draw = () => {
                app.innerHTML = `<div class="wrap sec cols"><div><div class="zoom" id="z">${img(p, view, col)}</div><div class="thumbs">${[0, 1, 2].map(v => `<button data-v="${v}" aria-pressed="${v === view}" aria-label="View ${v + 1}"><img src="${shoe(HEX[col], v)}" alt=""></button>`).join('')}</div></div>
<div><h1>${p.name}</h1><p>${stars(p.rating)} · ${cap(p.cat)}</p><p>${price(p)}</p><p>${p.desc}</p><h3>Color: ${col}</h3>${p.colors.map(c => `<span class="opt"><button data-c="${c}" aria-pressed="${c === col}">${c}</button></span>`).join('')}
<h3>Size ${size ? size : ''} <button class="btn alt" id="sg" style="padding:.2rem .8rem;min-height:32px">Size guide</button></h3>${p.sizes.map(s => `<span class="opt"><button data-s="${s.s}" aria-pressed="${s.s === size}" ${s.ok ? '' : 'disabled aria-label="Size ' + s.s + ' sold out"'}>${s.s}</button></span>`).join('')}<p class="err" id="e" role="alert"></p>
<p>${p.sizes.some(s => s.ok) ? 'In stock' : 'Sold out'}</p><label for="qty">Quantity</label><input id="qty" type="number" min="1" max="10" value="${qty}" style="width:90px"><p><button class="btn" id="add">Add to cart</button> <button class="btn alt" data-wish="${p.id}" aria-pressed="${Wish.has(p.id)}">${Wish.has(p.id) ? 'Saved ♥' : 'Save ♡'}</button></p>
<p class="panel"><b>Delivery:</b> Standard 3–5 days ($6, free over $150). Express 1–2 days ($14). Free 30-day returns.</p></div></div>
<div class="wrap"><h2>Reviews</h2>${[['Maya', 'Comfortable straight out of the box.'], ['Dev', 'True to size, great grip.'], ['Lena', 'Looks sharp and holds up well.']].map(r => `<details open><summary>${r[0]} · ★★★★★</summary>${r[1]}</details>`).join('')}<h2 style="margin-top:2rem">Related</h2><div class="grid">${P.filter(x => x.cat === p.cat && x.id !== p.id || x.g === p.g && x.id !== p.id).slice(0, 4).map(card).join('')}</div></div>
<dialog id="d"><h2>Size guide</h2><table><tr><th>Foot length</th><th>Size</th></tr><tr><td>24.5 cm</td><td>7 / 5 / kids 1</td></tr><tr><td>26 cm</td><td>9 / 7 / kids 3</td></tr><tr><td>28 cm</td><td>11 / 9 / kids 5</td></tr></table><p>Between sizes? Size up.</p><form method="dialog"><button class="btn">Close</button></form></dialog>`;
                $('#z').onmousemove = e => { const r = e.currentTarget.getBoundingClientRect(); $('#z img').style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%` };
                $$('[data-v]').forEach(b => b.onclick = () => { view = +b.dataset.v; draw() }); $$('[data-c]').forEach(b => b.onclick = () => { col = b.dataset.c; draw() }); $$('[data-s]').forEach(b => b.onclick = () => { size = +b.dataset.s; draw() });
                $('#sg').onclick = () => $('#d').showModal(); $('#qty').onchange = e => qty = Math.max(1, Math.min(10, +e.target.value || 1));
                $('#add').onclick = () => { if (!size) return $('#e').textContent = 'Choose a size before adding to cart.'; Cart.add(p.id, col, size, qty); toast(`${p.name} (${col}, ${size}) added to cart`) }
            }; draw()
        },
        cart() {
            const draw = () => {
                const it = Cart.items(); if (!it.length) return app.innerHTML = `<div class="wrap">${empty('Your cart is empty', 'Add a pair you love.', L('shop'), 'Start shopping')}</div>`;
                const sv = store.get('sp_ship', 'std'), code = Cart.code();
                app.innerHTML = `<div class="wrap sec"><h1>Cart</h1>${it.map((i, n) => { const p = byId(i.id); return `<div class="row"><div class="t">${img(p, 0, i.color)}</div><div class="g"><b>${p.name}</b><br>${i.color} · Size ${i.size} · ${money(p.now)}</div><input type="number" min="1" max="10" value="${i.qty}" data-q="${n}" aria-label="Quantity for ${p.name}" style="width:80px"><button class="btn alt" data-r="${n}">Remove</button><button class="btn alt" data-sv="${n}">Save for later</button></div>` }).join('')}
<div class="panel" style="margin-top:1rem"><label for="cd">Discount code (demo: STEP10 or FREESHIP)</label><input id="cd" value="${store.get('sp_code', '')}"> <button class="btn alt" id="ap">Apply</button><p class="err" id="ce">${store.get('sp_code', '') && !code ? 'That code is not valid.' : ''}</p>
<label for="sh">Shipping estimate</label><select id="sh"><option value="std" ${sv === 'std' ? 'selected' : ''}>Standard (3–5 days)</option><option value="exp" ${sv === 'exp' ? 'selected' : ''}>Express (1–2 days)</option></select>
<p>Subtotal ${money(Cart.sub())}<br>Discount −${money(Cart.discount())}<br>Shipping ${money(Cart.ship())}<br><b>Total ${money(Cart.total())}</b></p><a class="btn" href="${L('checkout')}">Go to checkout</a></div></div>`;
                $$('[data-q]').forEach(i => i.onchange = () => { Cart.qty(+i.dataset.q, +i.value); draw() }); $$('[data-r]').forEach(b => b.onclick = () => { Cart.remove(+b.dataset.r); draw() });
                $$('[data-sv]').forEach(b => b.onclick = () => { const x = Cart.items()[+b.dataset.sv]; if (!Wish.has(x.id)) Wish.toggle(x.id); Cart.remove(+b.dataset.sv); toast('Saved to wishlist'); draw() });
                $('#ap').onclick = () => { store.set('sp_code', $('#cd').value.trim().toUpperCase()); draw() }; $('#sh').onchange = e => { store.set('sp_ship', e.target.value); draw() }
            }; draw()
        },
        checkout() {
            if (!Cart.count()) return app.innerHTML = `<div class="wrap">${empty('Nothing to check out', 'Your cart is empty.', L('shop'), 'Shop now')}</div>`;
            const F = (id, l, t = 'text', x = '') => `<label for="${id}">${l}</label><input id="${id}" name="${id}" type="${t}" required ${x}><span class="err" id="${id}-e"></span>`;
            app.innerHTML = `<div class="wrap sec cols"><form id="co" novalidate class="panel"><p class="demo">Demo checkout only. No payment is taken and no data is sent anywhere.</p><h2>Contact</h2>${F('email', 'Email', 'email', 'autocomplete=email')}<h2>Shipping</h2>${F('name', 'Full name', 'text', 'autocomplete=name')}${F('addr', 'Address', 'text', 'autocomplete=street-address')}${F('city', 'City')}${F('zip', 'Postal code', 'text', 'pattern="[0-9]{5,6}"')}
<h2>Delivery</h2><label><input type="radio" name="dl" value="std" ${store.get('sp_ship', 'std') === 'std' ? 'checked' : ''}> Standard</label><label><input type="radio" name="dl" value="exp" ${store.get('sp_ship') === 'exp' ? 'checked' : ''}> Express</label>
<h2>Payment</h2><label><input type="checkbox" id="pay" required> Use simulated payment (no card details needed)</label><span class="err" id="pay-e"></span><br><button class="btn">Place demo order</button></form>
<div class="panel"><h2>Order summary</h2>${Cart.items().map(i => `<p>${byId(i.id).name} × ${i.qty} <b>${money(byId(i.id).now * i.qty)}</b></p>`).join('')}<p><b>Total ${money(Cart.total())}</b></p></div></div>`;
            $('#co').onsubmit = e => {
                e.preventDefault(); let bad = 0; $$('#co [required]').forEach(i => { const m = $('#' + i.id + '-e'); const ok = i.type === 'checkbox' ? i.checked : i.validity.valid && i.value.trim(); i.setAttribute('aria-invalid', !ok); if (m) m.textContent = ok ? '' : (i.type === 'checkbox' ? 'Tick to confirm the simulated payment.' : 'Enter a valid ' + i.labels[0].textContent.toLowerCase() + '.'); if (!ok) bad++ });
                if (bad) return $('#co [aria-invalid=true]').focus(); store.set('sp_order', { n: 'SP-' + Date.now().toString().slice(-7), items: Cart.items(), total: Cart.total(), exp: $('[name=dl]:checked').value }); Cart.save([]); location.href = L('confirmation')
            }
        },
        confirmation() {
            const o = store.get('sp_order'); if (!o) return app.innerHTML = `<div class="wrap">${empty('No recent order', 'Place a demo order first.', L('shop'), 'Shop now')}</div>`;
            app.innerHTML = `<div class="wrap sec"><div class="ok"><h1>Thank you!</h1><p>Demo order <b>${o.n}</b> (simulated, nothing was charged).</p></div>${o.items.map(i => `<p>${byId(i.id).name} · ${i.color} · ${i.size} × ${i.qty}</p>`).join('')}<p><b>Total ${money(o.total)}</b><br>Estimated delivery: ${o.exp === 'exp' ? '1–2' : '3–5'} business days.</p><a class="btn" href="${L('shop')}">Continue shopping</a></div>`
        },
        wishlist() { const draw = () => { const l = Wish.list().map(byId).filter(Boolean); app.innerHTML = `<div class="wrap sec"><h1>Wishlist</h1>${l.length ? `<div class="grid">${l.map(p => card(p).replace('aria-pressed="true"', 'aria-pressed="true" data-redraw="1"')).join('')}</div>` : empty('Nothing saved yet', 'Tap the heart on any shoe.', L('shop'), 'Find shoes')}</div>` }; draw(); document.addEventListener('click', e => { if (e.target.closest('[data-redraw]')) setTimeout(draw) }) },
        about: () => app.innerHTML = `<div class="wrap sec"><h1>About Stepora</h1><div class="cols"><div><p>We make everyday footwear with honest materials: recycled mesh, natural rubber and foam that rebounds.</p><h2>Our values</h2><p><b>Comfort first.</b> Every pair is wear-tested.<br><b>Built to repair.</b> Resoling guides are free.<br><b>Lighter footprint.</b> Recycled uppers across the range.</p></div><div class="art" style="border-radius:10px;overflow:hidden">${img(P[2], 1)}</div></div></div>`,
        contact() {
            app.innerHTML = `<div class="wrap sec"><h1>Contact & help</h1><div class="cols"><form id="cf" novalidate><label for="cn">Name</label><input id="cn" required><label for="cm">Email</label><input id="cm" type="email" required><label for="ct">Message</label><textarea id="ct" rows="4" required></textarea><p class="err" id="ce"></p><button class="btn">Send message</button><p id="ok"></p></form><div><h2>FAQs</h2>${[['How long is delivery?', 'Standard takes 3–5 days, express 1–2.'], ['Can I return shoes?', 'Yes, free within 30 days if unworn.'], ['Where is my order?', 'Use the confirmation number from your email, in Account.']].map(f => `<details><summary>${f[0]}</summary>${f[1]}</details>`).join('')}<p>Support: help@stepora.example (demo) · Order help: <a href="${L('account')}">Account</a></p></div></div></div>`;
            $('#cf').onsubmit = e => { e.preventDefault(); const ok = $$('#cf [required]').every(i => i.validity.valid && i.value.trim()); $('#ce').textContent = ok ? '' : 'Please fill in every field with a valid email.'; if (ok) { $('#ok').className = 'ok'; $('#ok').textContent = 'Thanks! Message received (demo, nothing was sent).'; e.target.reset() } }
        },
        account() {
            let tab = 'in'; const draw = () => {
                const T = [['in', 'Sign in'], ['reg', 'Register'], ['pw', 'Reset password'], ['dash', 'Dashboard']];
                app.innerHTML = `<div class="wrap sec"><h1>Account</h1><p class="demo">Demo only: nothing is stored or sent.</p><div class="tabs" role="tablist">${T.map(t => `<button role="tab" aria-selected="${t[0] === tab}" data-t="${t[0]}">${t[1]}</button>`).join('')}</div>
${tab === 'dash' ? `<div class="panel"><h2>Profile</h2><p>Alex Demo · alex@example.com</p><h2>Order history</h2><p>${store.get('sp_order') ? store.get('sp_order').n + ' · ' + money(store.get('sp_order').total) : 'No orders yet.'}</p></div>` : `<form id="af" class="panel" novalidate><label for="ae">Email</label><input id="ae" type="email" required>${tab !== 'pw' ? '<label for="ap">Password</label><input id="ap" type="password" minlength="8" required>' : ''}${tab === 'reg' ? '<label for="an">Name</label><input id="an" required>' : ''}<p class="err" id="ae-e"></p><button class="btn">${{ in: 'Sign in', reg: 'Create account', pw: 'Send reset link' }[tab]}</button></form>`}</div>`;
                $$('[data-t]').forEach(b => b.onclick = () => { tab = b.dataset.t; draw() }); const f = $('#af'); if (f) f.onsubmit = e => { e.preventDefault(); const ok = $$('#af input').every(i => i.validity.valid && i.value.trim()); $('#ae-e').textContent = ok ? '' : 'Check your email and use a password of 8+ characters.'; if (ok) { toast('Demo: done'); tab = 'dash'; draw() } }
            }; draw()
        },
        404: () => app.innerHTML = `<div class="wrap">${empty('Page not found', 'That page has walked away.', L('index'), 'Back home')}</div>`
    };
    document.addEventListener('click', e => {
        const a = e.target.closest('[data-add]'), w = e.target.closest('[data-wish]');
        if (a) { const p = byId(a.dataset.add), s = p.sizes.find(x => x.ok); Cart.add(p.id, p.colors[0], s.s); toast(`${p.name} (size ${s.s}) added to cart`) }
        if (w) { const on = Wish.toggle(w.dataset.wish); w.setAttribute('aria-pressed', on); if (w.classList.contains('btn')) w.textContent = on ? 'Saved ♥' : 'Save ♡'; toast(on ? 'Saved to wishlist' : 'Removed from wishlist') }
    });
    mount(); (R[page] || R[404])();
    if ('IntersectionObserver' in window) $$('#app h2').forEach(h => { h.classList.add('rv'); new IntersectionObserver((e, o) => e.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); o.disconnect() } })).observe(h) });
})();
