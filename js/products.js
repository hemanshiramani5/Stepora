// STEPORA PRODUCT DETAILS
document.addEventListener("DOMContentLoaded", function () {
    const params = new URLSearchParams(window.location.search);
    const productId = params.get("id");
    let selectedProduct = null;

    try {
        selectedProduct = JSON.parse(localStorage.getItem("steporaSelectedProduct") || "null");
        if (!selectedProduct || selectedProduct.id !== productId) {
            const catalog = JSON.parse(localStorage.getItem("steporaProductCatalog") || "{}");
            selectedProduct = catalog[productId] || null;
        }
    } catch (error) { selectedProduct = null; }

    const nameEl = document.getElementById("productName");
    const breadcrumbEl = document.getElementById("breadcrumbName");
    const descEl = document.getElementById("productDescription");
    const priceEl = document.getElementById("productPrice");
    const mainImage = document.getElementById("mainProductImage");
    const thumbnails = document.getElementById("productThumbnails");
    const message = document.getElementById("productMessage");
    const quantityEl = document.getElementById("productQuantity");
    const addButton = document.getElementById("addProductToCart");

    if (!selectedProduct || selectedProduct.id !== productId) {
        nameEl.textContent = "Product Not Found";
        breadcrumbEl.textContent = "Product Not Found";
        descEl.textContent = "Please return to the collection and select a product.";
        if (addButton) addButton.disabled = true;
        return;
    }

    nameEl.textContent = selectedProduct.name;
    breadcrumbEl.textContent = selectedProduct.name;
    descEl.textContent = selectedProduct.description || (selectedProduct.name + " - Comfortable and stylish footwear.");
    const rawPrice = selectedProduct.price ?? selectedProduct.now ?? selectedProduct.amount;
    const price = Number(rawPrice);
    priceEl.textContent = "₹" + (Number.isFinite(price) && price > 0 ? price : 0).toLocaleString("en-IN");
    document.getElementById("productOldPrice").style.display = "none";
    document.getElementById("productDiscount").style.display = "none";

    // Keep the gallery tied to the exact selected product photo; never mix in other products.
    const galleryImages = [selectedProduct.image].filter(Boolean);
    mainImage.src = galleryImages[0] || "";
    mainImage.alt = selectedProduct.name + " product photo";
    thumbnails.innerHTML = "";
    galleryImages.forEach(function (image, index) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "product-thumbnail active";
        button.setAttribute("aria-label", "View product photo");
        const img = document.createElement("img");
        img.src = image; img.alt = selectedProduct.name;
        button.appendChild(img); thumbnails.appendChild(button);
    });

    let selectedSize = "";
    document.querySelectorAll(".size-btn").forEach(function (button) {
        button.addEventListener("click", function () {
            document.querySelectorAll(".size-btn").forEach(function (item) {
                item.classList.remove("selected");
                item.classList.remove("active");
            });
            button.classList.add("selected");
            selectedSize = button.dataset.size;
            message.textContent = "";
        });
    });

    document.getElementById("increaseQty").addEventListener("click", function () {
        quantityEl.textContent = Number(quantityEl.textContent) + 1;
    });
    document.getElementById("decreaseQty").addEventListener("click", function () {
        quantityEl.textContent = Math.max(1, Number(quantityEl.textContent) - 1);
    });

    addButton.addEventListener("click", function () {
        let currentUser = null;
        try {
            currentUser = JSON.parse(localStorage.getItem("steporaCurrentUser") || "null");
        } catch (error) {}

        if (!currentUser || !currentUser.id) {
            const returnTo = "product.html" + window.location.search;
            sessionStorage.setItem("steporaReturnAfterLogin", returnTo);
            window.location.href = "login.html?returnTo=" + encodeURIComponent(returnTo);
            return;
        }

        if (!selectedSize) {
            message.textContent = "Please select your shoe size before adding to cart.";
            message.style.color = "#762f3b";
            return;
        }

        const quantity = Math.max(1, Number(quantityEl.textContent) || 1);
        let cart = [];
        try { cart = JSON.parse(localStorage.getItem("steporaCart") || "[]"); } catch (error) {}

        const existing = cart.find(function (item) {
            return item.id === selectedProduct.id && item.size === selectedSize;
        });

        if (existing) {
            existing.quantity = (Number(existing.quantity) || 0) + quantity;
        } else {
            cart.push({
                id: selectedProduct.id,
                name: selectedProduct.name,
                price: Number(selectedProduct.price),
                image: selectedProduct.image,
                size: selectedSize,
                quantity: quantity
            });
        }

        localStorage.setItem("steporaCart", JSON.stringify(cart));
        message.textContent = "Added to your cart successfully!";
        message.style.color = "#39754a";
        const count = document.getElementById("cartCount");
        if (count) count.textContent = cart.reduce(function (sum, item) { return sum + (Number(item.quantity) || 0); }, 0);
    });
});
