
/* =========================================
   STEPORA - CART FUNCTIONALITY
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const cartItemsContainer = document.getElementById("cartItems");
    const emptyCart = document.getElementById("emptyCart");

    const cartSubtotal = document.getElementById("cartSubtotal");
    const cartTotal = document.getElementById("cartTotal");
    const cartItemCount = document.getElementById("cartItemCount");
    const cartCount = document.getElementById("cartCount");
    const checkoutBtn = document.getElementById("checkoutBtn");

    const SHIPPING_CHARGE = 0;

    const productImages = {
        shoe01: "images/sneaker1.avif",
        shoe02: "images/sandal1.avif",
        shoe03: "images/sneaker2.avif",
        shoe04: "images/heels.avif",
        shoe05: "images/causal1.avif",
        shoe06: "images/flat1.avif"
    };

    function getCart() {
        try {
            const cart = JSON.parse(localStorage.getItem("steporaCart"));
            return Array.isArray(cart) ? cart : [];
        } catch (error) {
            return [];
        }
    }

    function saveCart(cart) {
        localStorage.setItem("steporaCart", JSON.stringify(cart));
    }

    function formatPrice(price) {
        return "₹" + Number(price).toLocaleString("en-IN");
    }

    function updateHeaderCount(cart) {

        const totalQuantity = cart.reduce(function (total, item) {
            return total + Math.max(1, Number(item.quantity) || 1);
        }, 0);

        if (cartCount) {
            cartCount.textContent = totalQuantity;
        }
    }

    function renderCart() {

        if (!cartItemsContainer || !emptyCart) return;

        const cart = getCart();

        cartItemsContainer.innerHTML = "";

        updateHeaderCount(cart);

        const totalQuantity = cart.reduce(function (total, item) {
            return total + Math.max(1, Number(item.quantity) || 1);
        }, 0);

        if (cartItemCount) {
            cartItemCount.textContent =
                totalQuantity + (totalQuantity === 1 ? " item" : " items");
        }

        if (cart.length === 0) {

            emptyCart.hidden = false;
            cartItemsContainer.style.display = "none";

            cartSubtotal.textContent = formatPrice(0);
            cartTotal.textContent = formatPrice(0);

            document.getElementById("cartShipping").textContent = "FREE";
            document.getElementById("cartDiscount").textContent = formatPrice(0);

            checkoutBtn.disabled = true;

            return;
        }

        emptyCart.hidden = true;
        cartItemsContainer.style.display = "block";

        checkoutBtn.disabled = false;

        let subtotal = 0;

        cart.forEach(function (item, index) {

            const quantity = Math.max(1, Number(item.quantity) || 1);
            const price = Math.max(0, Number(item.price) || 0);
            const itemTotal = price * quantity;

            subtotal += itemTotal;

            const image =
                item.image ||
                productImages[item.id] ||
                productImages.shoe01;

            const itemElement = document.createElement("article");
            itemElement.className = "cart-item";

            const imageElement = document.createElement("img");
            imageElement.className = "cart-item-image";
            imageElement.src = image;
            imageElement.alt = item.name || "STEPORA footwear";

            imageElement.onerror = function () {
                this.onerror = null;
                this.src = productImages.shoe01;
            };

            const details = document.createElement("div");
            details.className = "cart-item-details";

            const name = document.createElement("h3");
            name.textContent = item.name || "STEPORA Footwear";

            const size = document.createElement("p");
            size.className = "cart-item-size";
            size.textContent = item.size
                ? "Size: " + item.size
                : "Size: Not selected";

            const priceText = document.createElement("p");
            priceText.className = "cart-item-price";
            priceText.textContent = formatPrice(price);

            const actions = document.createElement("div");
            actions.className = "cart-item-actions";

            const quantityControl = document.createElement("div");
            quantityControl.className = "quantity-control";

            const decreaseButton = document.createElement("button");
            decreaseButton.type = "button";
            decreaseButton.textContent = "−";
            decreaseButton.setAttribute("aria-label", "Decrease quantity");

            const quantityText = document.createElement("span");
            quantityText.textContent = quantity;

            const increaseButton = document.createElement("button");
            increaseButton.type = "button";
            increaseButton.textContent = "+";
            increaseButton.setAttribute("aria-label", "Increase quantity");

            decreaseButton.addEventListener("click", function () {
                changeQuantity(index, -1);
            });

            increaseButton.addEventListener("click", function () {
                changeQuantity(index, 1);
            });

            quantityControl.append(
                decreaseButton,
                quantityText,
                increaseButton
            );

            const removeButton = document.createElement("button");
            removeButton.type = "button";
            removeButton.className = "remove-item";
            removeButton.textContent = "Remove";

            removeButton.addEventListener("click", function () {
                removeItem(index);
            });

            actions.append(quantityControl, removeButton);

            details.append(name, size, priceText, actions);

            const total = document.createElement("div");
            total.className = "cart-item-total";
            total.textContent = formatPrice(itemTotal);

            itemElement.append(imageElement, details, total);

            cartItemsContainer.appendChild(itemElement);
        });

        const finalTotal = subtotal + SHIPPING_CHARGE;

        cartSubtotal.textContent = formatPrice(subtotal);
        cartTotal.textContent = formatPrice(finalTotal);

        document.getElementById("cartShipping").textContent =
            SHIPPING_CHARGE === 0 ? "FREE" : formatPrice(SHIPPING_CHARGE);

        document.getElementById("cartDiscount").textContent = formatPrice(0);
    }

    // CHANGE QUANTITY
    function changeQuantity(index, amount) {

        const cart = getCart();

        if (!cart[index]) return;

        const currentQuantity = Math.max(
            1,
            Number(cart[index].quantity) || 1
        );

        cart[index].quantity = Math.max(1, currentQuantity + amount);

        saveCart(cart);
        renderCart();
    }

    // REMOVE PRODUCT
    function removeItem(index) {

        const cart = getCart();

        if (!cart[index]) return;

        cart.splice(index, 1);

        saveCart(cart);
        renderCart();
    }

    // CHECKOUT BUTTON
    if (checkoutBtn) {

        checkoutBtn.addEventListener("click", function () {

            const cart = getCart();

            if (cart.length === 0) {
                alert("Your cart is empty!");
                return;
            }

            window.location.href = "checkout.html";
        });
    }

    // INITIAL CART DISPLAY
    renderCart();

});
