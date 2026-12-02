
/* =========================================
   STEPORA - WISHLIST PAGE
========================================= */

// OLD PRODUCTS SUPPORT
const oldProducts = [
    { id: "shoe01", name: "Urban Red Sneakers", price: 1499, oldPrice: 1999, image: "../images/sneaker1.avif" },
    { id: "shoe02", name: "Elegant Classic Sandals", price: 1199, oldPrice: 1799, image: "../images/sandal1.avif" },
    { id: "shoe03", name: "Classic White Sneakers", price: 1799, oldPrice: 2299, image: "../images/sneaker2.avif" },
    { id: "shoe04", name: "Premium Fashion Heels", price: 1599, oldPrice: 2199, image: "../images/heels.avif" },
    { id: "shoe05", name: "Everyday Casual Shoes", price: 1299, oldPrice: 1899, image: "../images/causal1.avif" },
    { id: "shoe06", name: "Everyday Comfort Flats", price: 999, oldPrice: 1499, image: "../images/flat1.avif" }
];

function getWishlist() {
    try {
        return JSON.parse(localStorage.getItem("steporaWishlist")) || [];
    } catch (error) {
        return [];
    }
}

function updateWishlistCount() {
    const count = document.getElementById("wishlistCount");

    if (count) {
        count.textContent = getWishlist().length;
    }
}

function getProductDetails(id) {
    const catalog = JSON.parse(
        localStorage.getItem("steporaProductCatalog") || "{}"
    );

    return catalog[id] || oldProducts.find(function (p) {
        return p.id === id;
    });
}

// =========================================
// DISPLAY WISHLIST
// =========================================

function displayWishlist() {
    const container = document.getElementById("wishlistItems");
    const emptyMessage = document.getElementById("emptyWishlist");

    if (!container || !emptyMessage) return;

    const wishlist = getWishlist();

    container.innerHTML = "";

    if (wishlist.length === 0) {
        emptyMessage.hidden = false;
        updateWishlistCount();
        return;
    }

    emptyMessage.hidden = true;

    wishlist.forEach(function (id) {
        const product = getProductDetails(id);

        if (!product) return;

        const imagePath = product.image || "";

        const card = document.createElement("div");
        card.className = "wishlist-card";

        card.innerHTML = `
            <div class="wishlist-image-box">
                <img src="${imagePath}" alt="${product.name}"
                     onerror="this.style.display='none'">

                <button class="wishlist-remove"
                        data-id="${product.id}"
                        type="button"
                        title="Remove from wishlist">♥</button>
            </div>

            <div class="wishlist-info">
                <h3>${product.name}</h3>

                <div class="wishlist-rating">★★★★★</div>

                <div class="wishlist-price">
                    ₹${Number(product.price).toLocaleString("en-IN")}
                </div>

                <button class="wishlist-add-cart"
                        data-id="${product.id}"
                        type="button">
                    ADD TO CART
                </button>
            </div>
        `;

        container.appendChild(card);
    });

    updateWishlistCount();
}

// =========================================
// REMOVE FROM WISHLIST
// =========================================

document.addEventListener("click", function (event) {

    const removeButton = event.target.closest(".wishlist-remove");

    if (removeButton) {
        const id = removeButton.dataset.id;

        const updatedWishlist = getWishlist().filter(function (item) {
            return item !== id;
        });

        localStorage.setItem(
            "steporaWishlist",
            JSON.stringify(updatedWishlist)
        );

        displayWishlist();
        return;
    }

    // ADD TO CART
    const cartButton = event.target.closest(".wishlist-add-cart");

    if (cartButton) {
        const product = getProductDetails(cartButton.dataset.id);

        if (!product) return;

        let cart = JSON.parse(
            localStorage.getItem("steporaCart") || "[]"
        );

        const existing = cart.find(function (item) {
            return item.id === product.id;
        });

        if (existing) {
            existing.quantity = (existing.quantity || 1) + 1;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: 1
            });
        }

        localStorage.setItem("steporaCart", JSON.stringify(cart));

        cartButton.textContent = "ADDED ✓";
    }
});

// =========================================
// LOAD PAGE
// =========================================

document.addEventListener("DOMContentLoaded", function () {
    displayWishlist();
    updateWishlistCount();
});
