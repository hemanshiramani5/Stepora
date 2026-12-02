(function () {
    "use strict";

    var inPages = /\/pages\//i.test(window.location.pathname.replace(/\\/g, "/"));
    var root = inPages ? "../" : "";
    var page = function (path) { return root + path; };

    var markup = `
   
    <header class="main-header" id="steporaMainHeader">
        <a href="${page("index.html")}" class="logo">STEPORA<span>.</span></a>

        <button class="menu-toggle" id="menuToggle" aria-label="Open menu" aria-expanded="false">☰</button>

        <nav class="navbar" id="navbar">
            <div class="nav-item">
                <button class="nav-link dropdown-btn" aria-expanded="false">Women </button>
                <div class="dropdown-menu">
                    <a href="${page("pages/category.html?category=women")}">All Items</a>
                    <a href="${page("pages/category.html?category=women-casual")}">Casual Shoes</a>
                    <a href="${page("pages/category.html?category=women-heels")}">Heels</a>
                    <a href="${page("pages/category.html?category=women-flats")}">Flats</a>
                    <a href="${page("pages/category.html?category=women-sandals")}">Sandals</a>
                </div>
            </div>
            <div class="nav-item">
                <button class="nav-link dropdown-btn" aria-expanded="false">Men</button>
                <div class="dropdown-menu">
                    <a href="${page("pages/category.html?category=men")}">All Items</a>
                    <a href="${page("pages/category.html?category=men-casual")}">Casual Shoes</a>
                    <a href="${page("pages/category.html?category=men-sneakers")}">Sneakers</a>
                    <a href="${page("pages/category.html?category=men-sports")}">Sports Shoes</a>
                    <a href="${page("pages/category.html?category=men-sandals")}">Sandals</a>
                    <a href="${page("pages/category.html?category=men-slippers")}">Slippers</a>
                </div>
            </div>
           <div class="nav-item">
    <button class="nav-link dropdown-btn" aria-expanded="false">Kids</button>
    <div class="dropdown-menu">
        <a href="${page("pages/category.html?category=kids")}">All Kids</a>
        <a href="${page("pages/category.html?category=kids-girls")}">Girl</a>
        <a href="${page("pages/category.html?category=kids-boys")}">Boy</a>
    </div>
</div>
<div class="nav-item">
    <button class="nav-link dropdown-btn" aria-expanded="false">
        Brands
    </button>

    <div class="dropdown-menu">
        <a href="${page("pages/category.html?category=brands")}">All Brands</a>

        <a href="${page("pages/category.html?category=brands&brand=adidas")}">Adidas</a>

        <a href="${page("pages/category.html?category=brands&brand=nike")}">Nike</a>

        <a href="${page("pages/category.html?category=brands&brand=puma")}">Puma</a>
    </div>
</div>


        </nav>

        <div class="header-actions">
            <button class="header-icon" id="searchToggle" aria-label="Search" aria-expanded="false">
                <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="m16 16 5 5"></path></svg>
            </button>

            <div class="account-header" id="accountHeader">
                <a href="${page("pages/login.html")}" class="header-icon account-header-link" id="accountHeaderLink" aria-label="Account" aria-expanded="false">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7" r="4"></circle><path d="M4 21c0-5 3-8 8-8s8 3 8 8"></path></svg>
                    <span id="headerUserName"></span>
                </a>
                <div class="account-dropdown" id="accountDropdown" hidden>
                    <div class="account-dropdown-heading">
                        <span>WELCOME BACK</span>
                        <strong id="dropdownUserName">User</strong>
                    </div>
                    <a href="${page("pages/profile.html")}">My Profile</a>
                    <a href="${page("pages/my-orders.html")}">My Orders</a>
                    <a href="${page("pages/wishlist.html")}">My Wishlist</a>
                    <button type="button" id="logoutButton">Logout</button>
                </div>
            </div>

            <a href="${page("pages/cart.html")}" class="header-icon" aria-label="Cart">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3h2l2.5 12h11l2-9H6"></path><circle cx="9" cy="20" r="1"></circle><circle cx="18" cy="20" r="1"></circle></svg>
                <span id="cartCount">0</span>
            </a>
            <a href="${page("pages/wishlist.html")}" class="header-icon wishlist-header-link" aria-label="Wishlist">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8z"></path></svg>
                <span id="wishlistCount">0</span>
            </a>
        </div>
        <div class="stepora-search-panel" id="steporaSearchPanel" hidden>
          <form class="stepora-search-form" id="steporaSearchForm" action="${page("pages/search.html")}">
            <input id="steporaSearchInput" name="q" type="search" placeholder="Search sneakers, sandals, heels..." autocomplete="off" aria-label="Search footwear">
            <button type="submit">Search</button>
          </form>
          <div class="stepora-search-suggestions" id="steporaSearchSuggestions">
            <p class="search-suggestion-label">POPULAR SEARCHES</p>
            <a href="${page("pages/category.html?category=women-heels")}">Heels</a>
            <a href="${page("pages/category.html?category=men-sneakers")}">Sneakers</a>
            <a href="${page("pages/category.html?category=men-sandals")}">Sandals</a>
            <a href="${page("pages/category.html?category=kids")}">Kids footwear</a>
            <a href="${page("pages/new.html")}">New arrivals</a>
          </div>
        </div>
    </header>`;

    // The script is placed immediately after <body>, before the page content.
    document.write(markup);
    (function () {
        var toggle = document.getElementById('searchToggle'), panel = document.getElementById('steporaSearchPanel'), input = document.getElementById('steporaSearchInput');
        if (!toggle || !panel) return;
        toggle.addEventListener('click', function () { panel.hidden = !panel.hidden; toggle.setAttribute('aria-expanded', String(!panel.hidden)); if (!panel.hidden) input.focus(); });
        document.addEventListener('click', function (e) { if (!panel.contains(e.target) && !toggle.contains(e.target)) { panel.hidden = true; toggle.setAttribute('aria-expanded', 'false'); } });
        document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { panel.hidden = true; toggle.setAttribute('aria-expanded', 'false'); } });
        var form = document.getElementById('steporaSearchForm');
        var suggestions = document.getElementById('steporaSearchSuggestions');
        var popularHTML = suggestions.innerHTML;
        var keywords = [
            { label: "Sneakers", terms: "sneaker shoes sports", url: page("pages/category.html?category=men-sneakers") },
            { label: "Sandals", terms: "sandal sandals flats", url: page("pages/category.html?category=women-sandals") },
            { label: "Heels", terms: "heel heels party", url: page("pages/category.html?category=women-heels") },
            { label: "Casual shoes", terms: "casual daily wear", url: page("pages/category.html?category=men-casual") },
            { label: "Men footwear", terms: "men mens", url: page("pages/men.html") },
            { label: "Women footwear", terms: "women womens", url: page("pages/women.html") },
            { label: "Kids footwear", terms: "kids children boy girl", url: page("pages/category.html?category=kids") },
            { label: "New arrivals", terms: "new latest collection", url: page("pages/new.html") },
            { label: "Adidas", terms: "adidas", url: page("pages/category.html?category=brands&brand=adidas") },
            { label: "Nike", terms: "nike", url: page("pages/category.html?category=brands&brand=nike") },
            { label: "Puma", terms: "puma", url: page("pages/category.html?category=brands&brand=puma") }
        ];
        input.addEventListener('input', function () {
            var query = input.value.trim().toLowerCase();
            if (!query) { suggestions.innerHTML = popularHTML; return; }
            var matches = keywords.filter(function (item) {
                return (item.label + " " + item.terms).toLowerCase().includes(query) ||
                    query.split(/\\s+/).some(function (word) { return word.length > 1 && item.terms.includes(word); });
            }).slice(0, 5);
            suggestions.innerHTML = matches.length ? '<p class="search-suggestion-label">SUGGESTED FOR YOU</p>' : '<p class="search-no-results">No matching category. Press Search to view results.</p>';
            matches.forEach(function (item) {
                var link = document.createElement('a');
                link.href = item.url;
                link.textContent = item.label;
                suggestions.appendChild(link);
            });
        });
        form.addEventListener('submit', function (e) {
            if (!input.value.trim()) { e.preventDefault(); input.focus(); }
        });

        var menuToggle = document.getElementById("menuToggle");
        var navbar = document.getElementById("navbar");
        if (menuToggle && navbar) {
            menuToggle.addEventListener("click", function () {
                var open = navbar.classList.toggle("mobile-open");
                menuToggle.setAttribute("aria-expanded", String(open));
                menuToggle.textContent = open ? "✕" : "☰";
            });
            navbar.querySelectorAll(".dropdown-menu a").forEach(function (link) {
                link.addEventListener("click", function () {
                    navbar.classList.remove("mobile-open");
                    menuToggle.setAttribute("aria-expanded", "false");
                    menuToggle.textContent = "☰";
                });
            });
        }
    })();
    // NAVBAR DROPDOWN FIX
    (function () {
        var dropdownButtons = document.querySelectorAll(".dropdown-btn");

        dropdownButtons.forEach(function (button) {
            button.addEventListener("click", function (e) {
                e.stopPropagation();

                var currentMenu = button.nextElementSibling;
                var isOpen = currentMenu.style.display === "block";

                // Close all dropdowns
                document.querySelectorAll(".dropdown-menu").forEach(function (menu) {
                    menu.style.display = "none";
                });

                document.querySelectorAll(".dropdown-btn").forEach(function (btn) {
                    btn.setAttribute("aria-expanded", "false");
                });

                // Open clicked dropdown
                if (!isOpen) {
                    currentMenu.style.display = "block";
                    button.setAttribute("aria-expanded", "true");
                }
            });
        });

        // Close dropdown when clicking outside
        document.addEventListener("click", function (e) {
            if (!e.target.closest(".nav-item")) {
                document.querySelectorAll(".dropdown-menu").forEach(function (menu) {
                    menu.style.display = "none";
                });

                document.querySelectorAll(".dropdown-btn").forEach(function (btn) {
                    btn.setAttribute("aria-expanded", "false");
                });
            }
        });
    })();
})();