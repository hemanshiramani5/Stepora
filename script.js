
/* =========================================
   STEPORA - COMPLETE JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    console.log("STEPORA JavaScript Loaded Successfully!");

    /* =========================================
       1. MOBILE NAVIGATION
    ========================================= */

    const menuToggle = document.getElementById("menuToggle");
    const navbar = document.getElementById("navbar");

    if (menuToggle && navbar) {

        menuToggle.addEventListener("click", function () {
            const isOpen = navbar.classList.toggle("show");
            menuToggle.setAttribute("aria-expanded", isOpen);
        });

        document.addEventListener("click", function (event) {

            if (
                !navbar.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                navbar.classList.remove("show");
                menuToggle.setAttribute("aria-expanded", "false");
            }

        });
    }
    /* =========================================
       2. DROPDOWN MENUS
    ========================================= */

    const dropdownButtons = document.querySelectorAll(".dropdown-btn");

    dropdownButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const currentMenu = button.parentElement;
            const wasOpen = currentMenu.classList.contains("open");

            document.querySelectorAll(".nav-item").forEach(function (item) {

                item.classList.remove("open");

                const dropdown = item.querySelector(".dropdown-btn");

                if (dropdown) {
                    dropdown.setAttribute("aria-expanded", "false");
                }
            });

            if (!wasOpen) {
                currentMenu.classList.add("open");
                button.setAttribute("aria-expanded", "true");
            }

        });
    });


    /* =========================================
       3. SEARCH BAR
    ========================================= */

    const searchToggle = document.getElementById("searchToggle");
    const searchBox = document.getElementById("searchBox");
    const searchInput = document.getElementById("searchInput");
    const searchButton = document.getElementById("searchButton");

    if (searchToggle && searchBox) {

        searchToggle.addEventListener("click", function () {

            const isVisible = searchBox.classList.toggle("show");

            searchToggle.setAttribute("aria-expanded", isVisible);

            if (isVisible && searchInput) {
                searchInput.focus();
            }
        });
    }

    function searchProducts() {

        if (!searchInput) return;

        const value = searchInput.value.trim().toLowerCase();

        if (value === "") {
            alert("Please enter a product name.");
            return;
        }

        const cards = document.querySelectorAll(".product-card");
        let found = false;

        cards.forEach(function (card) {

            const name =
                card.querySelector("h3")?.textContent.toLowerCase() || "";

            const category =
                card.dataset.category?.toLowerCase() || "";

            const match = name.includes(value) || category.includes(value);

            card.classList.toggle("hidden", !match);

            if (match) found = true;
        });

        if (found) {

            document.getElementById("products")?.scrollIntoView({
                behavior: "smooth"
            });

        } else {
            alert("Sorry! No matching footwear found.");
        }
    }

    if (searchButton) {
        searchButton.addEventListener("click", searchProducts);
    }

    if (searchInput) {

        searchInput.addEventListener("keydown", function (event) {

            if (event.key === "Enter") {
                searchProducts();
            }
        });
    }


    /* =========================================
       4. HERO SLIDER
    ========================================= */

    const slides = [

        {
            title: "Style That<br>Moves.",
            label: "THE NEW COLLECTION",
            description: "Discover footwear designed for comfort, confidence and everyday elegance.",
            image: "images/b1.jpg",
            alt: "STEPORA Footwear Collection"
        },

        {
            title: "Elegance In<br>Every Step.",
            label: "THE WOMEN COLLECTION",
            description: "Find the perfect pair that adds confidence and beauty to your everyday style.",
            image: "images/addids4.jpg",
            alt: "Elegant women's footwear"
        },

        {
            title: "Comfort Meets<br>Fashion.",
            label: "DISCOVER YOUR STYLE",
            description: "Upgrade your everyday look with our latest footwear collection.",
            image: "images/flat3.avif",
            alt: "Modern casual sneakers"
        }

    ];

    const heroImage = document.getElementById("heroImage");
    const heroTitle = document.getElementById("heroTitle");
    const heroLabel = document.getElementById("heroLabel");
    const heroDescription = document.getElementById("heroDescription");
    const slideNumber = document.getElementById("slideNumber");
    const dots = document.querySelectorAll(".dot");

    let currentSlide = 0;
    let heroTimer;

    function showSlide(index) {

        if (!heroImage || !heroTitle) return;

        currentSlide = (index + slides.length) % slides.length;

        const slide = slides[currentSlide];

        heroImage.style.opacity = "0";

        const newImage = new Image();

        newImage.onload = function () {
            heroImage.src = slide.image;
            heroImage.alt = slide.alt;
            heroImage.style.opacity = "1";
        };

        newImage.onerror = function () {
            heroImage.style.opacity = "1";
        };

        newImage.src = slide.image;

        heroTitle.innerHTML = slide.title;

        if (heroLabel) {
            heroLabel.textContent = slide.label;
        }

        if (heroDescription) {
            heroDescription.textContent = slide.description;
        }

        if (slideNumber) {
            slideNumber.textContent =
                "0" + (currentSlide + 1) + " / 0" + slides.length;
        }

        dots.forEach(function (dot, i) {
            dot.classList.toggle("active", i === currentSlide);
        });
    }

    function startHeroTimer() {
        clearInterval(heroTimer);

        heroTimer = setInterval(function () {
            showSlide(currentSlide + 1);
        }, 5000);
    }

    function resetHeroTimer() {
        startHeroTimer();
    }

    const nextSlide = document.getElementById("nextSlide");
    const prevSlide = document.getElementById("prevSlide");

    if (nextSlide) {

        nextSlide.addEventListener("click", function () {
            showSlide(currentSlide + 1);
            resetHeroTimer();
        });
    }

    if (prevSlide) {

        prevSlide.addEventListener("click", function () {
            showSlide(currentSlide - 1);
            resetHeroTimer();
        });
    }

    dots.forEach(function (dot) {

        dot.addEventListener("click", function () {
            showSlide(Number(dot.dataset.slide));
            resetHeroTimer();
        });
    });

    const heroSlider = document.querySelector(".hero-slider");

    if (heroSlider) {

        heroSlider.addEventListener("mouseenter", function () {
            clearInterval(heroTimer);
        });

        heroSlider.addEventListener("mouseleave", function () {
            startHeroTimer();
        });
    }

    if (heroImage && heroTitle) {
        showSlide(0);
        startHeroTimer();
    }


    /* =========================================
       5. PRODUCT CATEGORY FILTER
    ========================================= */

    const filterButtons = document.querySelectorAll(".filter-btn");
    const productCards = document.querySelectorAll(".product-card");
    const productTrack = document.getElementById("productTrack");

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedCategory = button.dataset.category;

            filterButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            productCards.forEach(function (card) {

                const categories =
                    (card.dataset.category || "").split(" ");

                const match =
                    selectedCategory === "all" ||
                    categories.includes(selectedCategory);

                card.classList.toggle("hidden", !match);
            });

            if (productTrack) {
                productTrack.scrollTo({
                    left: 0,
                    behavior: "smooth"
                });
            }
        });
    });


    /* =========================================
       6. PRODUCT CAROUSEL
    ========================================= */

    const productPrev = document.getElementById("productPrev");
    const productNext = document.getElementById("productNext");

    function scrollProducts(direction) {

        if (!productTrack) return;

        productTrack.scrollBy({
            left: direction * (productTrack.clientWidth * 0.8),
            behavior: "smooth"
        });
    }

    if (productNext) {
        productNext.addEventListener("click", function () {
            scrollProducts(1);
        });
    }

    if (productPrev) {
        productPrev.addEventListener("click", function () {
            scrollProducts(-1);
        });
    }


    /* =========================================
       7. AUTOMATIC PRODUCT CAROUSEL
    ========================================= */

    let productTimer;

    function startProductAutoScroll() {

        if (!productTrack) return;

        clearInterval(productTimer);

        productTimer = setInterval(function () {

            const maxScroll =
                productTrack.scrollWidth - productTrack.clientWidth;

            if (maxScroll <= 0) return;

            if (productTrack.scrollLeft >= maxScroll - 5) {

                productTrack.scrollTo({
                    left: 0,
                    behavior: "smooth"
                });

            } else {
                scrollProducts(1);
            }

        }, 3500);
    }

    function stopProductAutoScroll() {
        clearInterval(productTimer);
    }

    if (productTrack) {

        productTrack.addEventListener("mouseenter", stopProductAutoScroll);
        productTrack.addEventListener("mouseleave", startProductAutoScroll);

        productTrack.addEventListener("touchstart", stopProductAutoScroll);
        productTrack.addEventListener("touchend", startProductAutoScroll);

        startProductAutoScroll();
    }


    /* =========================================
       8. CART FUNCTIONS
    ========================================= */

    function getCart() {
        try {
            return JSON.parse(localStorage.getItem("steporaCart")) || [];
        } catch (error) {
            return [];
        }
    }

    function saveCart(cart) {
        localStorage.setItem("steporaCart", JSON.stringify(cart));
    }

    function updateCartCount() {

        const cart = getCart();
        const cartCount = document.getElementById("cartCount");

        let total = 0;

        cart.forEach(function (item) {
            total += Number(item.quantity) || 0;
        });

        if (cartCount) {
            cartCount.textContent = total;
        }
    }


    /* =========================================
       9. ADD TO CART
    ========================================= */

    const addCartButtons = document.querySelectorAll(".add-cart");

    addCartButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            let currentUser = null;

            try {
                currentUser = JSON.parse(
                    localStorage.getItem("steporaCurrentUser") || "null"
                );
            } catch (error) {
                currentUser = null;
            }

            if (!currentUser || !currentUser.id) {

                alert("Please login first to add products to your cart.");

                const isPagesPage =
                    window.location.pathname.includes("/pages/");

                window.location.href = isPagesPage
                    ? "login.html"
                    : "pages/login.html";

                return;
            }

            const productCard = button.closest(".product-card");

            const id = button.dataset.id ||
                button.dataset.name ||
                productCard?.querySelector("h3")?.textContent;

            const name = button.dataset.name ||
                productCard?.querySelector("h3")?.textContent ||
                "Footwear";

            const price = Number(button.dataset.price) || 0;

            const productImage = productCard?.querySelector("img");
            const image = productImage ? productImage.src : "";

            if (!id) return;

            let cart = getCart();

            const existingProduct = cart.find(function (item) {
                return item.id === id;
            });

            if (existingProduct) {

                existingProduct.quantity += 1;

                if (image) {
                    existingProduct.image = image;
                }

            } else {

                cart.push({
                    id: id,
                    name: name,
                    price: price,
                    quantity: 1,
                    image: image
                });
            }

            saveCart(cart);
            updateCartCount();

            const originalText = button.textContent;

            button.textContent = "ADDED ✓";

            setTimeout(function () {
                button.textContent = originalText;
            }, 1200);

        });
    });

    updateCartCount();


/* =========================================
   10. WISHLIST
========================================= */

function getWishlist() {
    try {
        return JSON.parse(localStorage.getItem("steporaWishlist")) || [];
    } catch (error) {
        return [];
    }
}

function saveWishlist(wishlist) {
    localStorage.setItem("steporaWishlist", JSON.stringify(wishlist));
}

function updateWishlistCount() {
    const countElement = document.getElementById("wishlistCount");

    if (countElement) {
        countElement.textContent = getWishlist().length;
    }
}

const wishlistButtons = document.querySelectorAll(".wishlist-btn");

wishlistButtons.forEach(function (button) {

    const card = button.closest(".product-card");
    if (!card) return;

    const productButton = card.querySelector(".add-cart");

    const productId = card.dataset.id ||
        productButton?.dataset.id;

    if (!productId) return;

    const wishlist = getWishlist();

    if (wishlist.includes(productId)) {
        button.classList.add("active");
        button.textContent = "♥";
    }

    button.addEventListener("click", function (event) {

        event.stopPropagation();

        let wishlist = getWishlist();

        let catalog = JSON.parse(
            localStorage.getItem("steporaProductCatalog") || "{}"
        );

        if (wishlist.includes(productId)) {

            wishlist = wishlist.filter(function (id) {
                return id !== productId;
            });

            button.classList.remove("active");
            button.textContent = "♡";

        } else {

            const imageElement = card.querySelector(".product-image img");

            const name = card.dataset.name ||
                productButton?.dataset.name ||
                card.querySelector("h3")?.textContent.trim();

            const price = Number(
                card.dataset.price || productButton?.dataset.price
            ) || 0;

            catalog[productId] = {
                id: productId,
                name: name,
                price: price,
                image: imageElement ? imageElement.src : "",
                oldPrice: 0
            };

            localStorage.setItem(
                "steporaProductCatalog",
                JSON.stringify(catalog)
            );

            wishlist.push(productId);

            button.classList.add("active");
            button.textContent = "♥";
        }

        saveWishlist(wishlist);
        updateWishlistCount();

    });

});

updateWishlistCount();

    /* =========================================
       11. VIDEO AUTOPLAY
    ========================================= */

    const videos = document.querySelectorAll("video");

    videos.forEach(function (video) {

        video.muted = true;
        video.loop = true;
        video.playsInline = true;

        video.setAttribute("muted", "");
        video.setAttribute("playsinline", "");
        video.setAttribute("autoplay", "");

        video.play().catch(function () {
            // Browser may block autoplay until user interacts.
        });
    });

    if ("IntersectionObserver" in window) {

        const videoObserver = new IntersectionObserver(function (entries) {

            entries.forEach(function (entry) {

                const video = entry.target;

                if (entry.isIntersecting) {
                    video.play().catch(function () {});
                } else {
                    video.pause();
                }
            });

        }, {
            threshold: 0.4
        });

        videos.forEach(function (video) {
            videoObserver.observe(video);
        });
    }


    /* =========================================
       12. NEWSLETTER
    ========================================= */

    const newsletterForm = document.getElementById("newsletterForm");

    if (newsletterForm) {

        newsletterForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const newsletterEmail =
                document.getElementById("newsletterEmail");

            const newsletterMessage =
                document.getElementById("newsletterMessage");

            if (!newsletterEmail || !newsletterMessage) return;

            if (newsletterEmail.value.trim() === "") {

                newsletterMessage.textContent =
                    "Please enter your email address.";

                return;
            }

            newsletterMessage.textContent =
                "Thank you for subscribing!";

            newsletterForm.reset();
        });
    }

});

/* =========================================
   14. USER ACCOUNT HEADER
========================================= */

const accountHeader = document.getElementById("accountHeader");
const accountLink = document.getElementById("accountHeaderLink");
const accountDropdown = document.getElementById("accountDropdown");
const headerUserName = document.getElementById("headerUserName");
const dropdownUserName = document.getElementById("dropdownUserName");
const logoutButton = document.getElementById("logoutButton");

const SESSION_KEY = "steporaCurrentUser";

const isPagesPage = window.location.pathname.includes("/pages/");
const homePath = isPagesPage ? "../index.html" : "index.html";
const loginPath = isPagesPage ? "login.html" : "pages/login.html";

function getCurrentUser() {
    try {
        return JSON.parse(localStorage.getItem(SESSION_KEY));
    } catch (error) {
        return null;
    }
}

function updateAccountHeader() {

    if (!accountHeader || !accountLink) return;

    const user = getCurrentUser();

    if (user && user.id) {

        accountLink.href = "#";
        accountLink.setAttribute("aria-label", "My Account");

        if (headerUserName) {
            headerUserName.textContent =
                (user.name || "Account").split(" ")[0];
        }

        if (dropdownUserName) {
            dropdownUserName.textContent = user.name || "User";
        }

    } else {

        accountLink.href = loginPath;
        accountLink.setAttribute("aria-label", "Login");

        if (headerUserName) {
            headerUserName.textContent = "";
        }

        if (accountDropdown) {
            accountDropdown.hidden = true;
        }
    }
}

if (accountLink) {

    accountLink.addEventListener("click", function (event) {

        const user = getCurrentUser();

        if (user && user.id) {

            event.preventDefault();

            if (accountDropdown) {

                accountDropdown.hidden = !accountDropdown.hidden;

                accountLink.setAttribute(
                    "aria-expanded",
                    String(!accountDropdown.hidden)
                );
            }
        }
    });
}

document.addEventListener("click", function (event) {

    if (
        accountHeader &&
        !accountHeader.contains(event.target) &&
        accountDropdown
    ) {
        accountDropdown.hidden = true;
    }
});

if (logoutButton) {

    logoutButton.addEventListener("click", function () {

        localStorage.removeItem(SESSION_KEY);

        window.location.href = homePath;
    });
}

updateAccountHeader();

/* PRODUCT CARD NAVIGATION */

document.querySelectorAll(".product-card").forEach(function (card) {

    card.style.cursor = "pointer";

    card.addEventListener("click", function (event) {

        if (event.target.closest("button")) return;

        const id = card.dataset.id ||
            card.querySelector(".add-cart")?.dataset.id;

        const name = card.dataset.name ||
            card.querySelector("h3")?.textContent.trim();

        const price = Number(card.dataset.price || card.querySelector(".add-cart")?.dataset.price || 0);

        const imageElement = card.querySelector(".product-image img");
        const image = imageElement ? imageElement.src : "";

        if (!id) return;

        const product = {
            id: id,
            name: name,
            price: price,
            image: image,
            description: name + " - Comfortable and stylish footwear."
        };

        localStorage.setItem("steporaSelectedProduct", JSON.stringify(product));
        let catalog = {};
        try { catalog = JSON.parse(localStorage.getItem("steporaProductCatalog") || "{}"); } catch (e) {}
        catalog[id] = product;
        localStorage.setItem("steporaProductCatalog", JSON.stringify(catalog));

        const inPages = window.location.pathname.includes("/pages/");

        window.location.href = (inPages ? "product.html?id=" : "pages/product.html?id=")
            + encodeURIComponent(id);

    });

});