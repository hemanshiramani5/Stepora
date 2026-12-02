/* =========================================
   STEPORA - CHECKOUT FUNCTIONALITY
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const CART_KEY = "steporaCart";
    const ORDER_KEY = "steporaOrders";

    const checkoutItems = document.getElementById("checkoutItems");
    const checkoutSubtotal = document.getElementById("checkoutSubtotal");
    const checkoutTotal = document.getElementById("checkoutTotal");

    const checkoutForm = document.getElementById("checkoutForm");
    const orderSuccess = document.getElementById("orderSuccess");

    const SHIPPING_CHARGE = 0;

    const productImages = {
        shoe01: "images/sneaker1.avif",
        shoe02: "images/sandal1.avif",
        shoe03: "images/sneaker2.avif",
        shoe04: "images/heels.avif",
        shoe05: "images/causal1.avif",
        shoe06: "images/flat1.avif"
    };

    // GET CART
    function getCart() {
        try {
            const cart = JSON.parse(localStorage.getItem(CART_KEY));
            return Array.isArray(cart) ? cart : [];
        } catch (error) {
            return [];
        }
    }

    // FORMAT PRICE
    function formatPrice(price) {
        return "₹" + Number(price).toLocaleString("en-IN");
    }

    // DISPLAY ORDER SUMMARY
    function displayOrderSummary() {

        const cart = getCart();

        if (!checkoutItems || !checkoutSubtotal || !checkoutTotal) {
            return false;
        }

        if (cart.length === 0) {
            alert("Your cart is empty. Please add products first.");
            window.location.href = "cart.html";
            return false;
        }

        checkoutItems.innerHTML = "";

        let subtotal = 0;

        cart.forEach(function (item) {

            const quantity = Math.max(1, Number(item.quantity) || 1);
            const price = Math.max(0, Number(item.price) || 0);

            subtotal += price * quantity;

            const product = document.createElement("div");
            product.className = "checkout-product";

            const image = document.createElement("img");
            image.src = item.image || productImages[item.id] || productImages.shoe01;
            image.alt = item.name || "STEPORA footwear";

            image.onerror = function () {
                this.onerror = null;
                this.src = productImages.shoe01;
            };

            const details = document.createElement("div");
            details.className = "checkout-product-details";

            const name = document.createElement("h3");
            name.textContent = item.name || "STEPORA Footwear";

            const info = document.createElement("p");
            info.textContent =
                "Size: " + (item.size || "Not selected") +
                " | Qty: " + quantity;

            details.append(name, info);

            const priceText = document.createElement("span");
            priceText.className = "checkout-product-price";
            priceText.textContent = formatPrice(price * quantity);

            product.append(image, details, priceText);
            checkoutItems.appendChild(product);
        });

        const total = subtotal + SHIPPING_CHARGE;

        checkoutSubtotal.textContent = formatPrice(subtotal);
        checkoutTotal.textContent = formatPrice(total);

        return true;
    }

    // BUILD RECEIPT
    function buildReceipt(order) {

        const esc = value =>
            String(value ?? "").replace(/[&<>"']/g, c => ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                "\"": "&quot;",
                "'": "&#39;"
            }[c]));

        const rows = order.items.map(i =>
            `<tr>
                <td>
                    ${esc(i.name)}<br>
                    <small>Size ${esc(i.size)} · Qty ${i.quantity}</small>
                </td>
                <td>₹${(i.price * i.quantity).toLocaleString("en-IN")}</td>
            </tr>`
        ).join("");

        return `<!doctype html>
        <html>
        <head>
            <title>STEPORA Receipt</title>
            <meta charset="utf-8">
            <style>
                body {
                    font: 15px Arial;
                    color: #222;
                    padding: 32px;
                    max-width: 700px;
                    margin: auto;
                }

                header {
                    text-align: center;
                    border-bottom: 2px solid;
                    padding-bottom: 15px;
                }

                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin: 25px 0;
                }

                td {
                    padding: 12px;
                    border-bottom: 1px solid #ddd;
                }

                td:last-child {
                    text-align: right;
                }

                .total {
                    text-align: right;
                    font-size: 20px;
                    font-weight: bold;
                }

                .meta {
                    line-height: 1.7;
                }

                .muted {
                    color: #666;
                }

                @media print {
                    button {
                        display: none;
                    }
                }
            </style>
        </head>

        <body>
            <header>
                <h1>STEPORA</h1>
                <p>Order receipt</p>
            </header>

            <p>
                <b>Order ID:</b> ${esc(order.orderId)}<br>
                <b>Date:</b> ${esc(new Date(order.date).toLocaleString("en-IN"))}
            </p>

            <div class="meta">
                <b>Customer:</b> ${esc(order.customer.name)}<br>
                <b>Email:</b> ${esc(order.customer.email)}<br>
                <b>Phone:</b> ${esc(order.customer.phone)}<br>
                <b>Delivery address:</b>
                ${esc(order.customer.address)},
                ${esc(order.customer.city)},
                ${esc(order.customer.state)}
                ${esc(order.customer.pincode)}
            </div>

            <table>
                <tbody>${rows}</tbody>
            </table>

            <p class="total">
                Total: ₹${Number(order.total).toLocaleString("en-IN")}
            </p>

            <p>
                <b>Payment:</b>
                ${esc(order.paymentMethod)} —
                ${esc(order.paymentStatus || "Demo")}
            </p>

            <p><b>Order status:</b> ${esc(order.status)}</p>

            <p class="muted">
                Demo receipt. No real payment confirmation or courier service is connected.
            </p>

            <button onclick="window.print()">Print receipt</button>
        </body>
        </html>`;
    }

    // CHECKOUT FORM
    if (!checkoutForm) {
        return;
    }

    const expiryDateField = document.getElementById("expiryDate");

    // CARD EXPIRY DATE VALIDATION
    function getExpiryError(value) {

        const match = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(value.trim());

        if (!match) {
            return "Enter a valid expiry date in MM/YY format.";
        }

        const expiryMonth = Number(match[1]);
        const expiryYear = 2000 + Number(match[2]);

        const today = new Date();

        const currentMonth = today.getMonth() + 1;
        const currentYear = today.getFullYear();

        if (
            expiryYear < currentYear ||
            (expiryYear === currentYear && expiryMonth < currentMonth)
        ) {
            return "Card expiry date must be this month or a future month.";
        }

        return "";
    }

    // VALIDATE EXPIRY WHILE TYPING
    if (expiryDateField) {

        expiryDateField.addEventListener("input", function () {

            const selected = document.querySelector(
                'input[name="payment"]:checked'
            );

            this.setCustomValidity(
                selected && selected.value === "Card"
                    ? getExpiryError(this.value)
                    : ""
            );
        });
    }

    // PLACE ORDER
    let submitting = false;

    checkoutForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (
            submitting ||
            sessionStorage.getItem("steporaCheckoutComplete") === "1"
        ) {
            return;
        }

        submitting = true;

        const submitButton = checkoutForm.querySelector('[type="submit"]');

        if (submitButton) {
            submitButton.disabled = true;
            submitButton.dataset.originalText = submitButton.textContent;
            submitButton.textContent = "Processing…";
        }

        // SELECTED PAYMENT METHOD
        const selectedPayment = document.querySelector(
            'input[name="payment"]:checked'
        );

        if (!selectedPayment) {

            alert("Please select a payment method.");

            submitting = false;

            if (submitButton) {
                submitButton.disabled = false;
                submitButton.textContent =
                    submitButton.dataset.originalText || "Place Order";
            }

            return;
        }

        // CHECK CARD EXPIRY ONLY FOR CARD PAYMENT
        if (expiryDateField) {

            expiryDateField.setCustomValidity(
                selectedPayment.value === "Card"
                    ? getExpiryError(expiryDateField.value)
                    : ""
            );
        }

        // CHECK ALL FORM VALIDATIONS
        if (!checkoutForm.reportValidity()) {

            submitting = false;

            if (submitButton) {
                submitButton.disabled = false;
                submitButton.textContent =
                    submitButton.dataset.originalText || "Place Order";
            }

            return;
        }

        // CHECK CART
        const cart = getCart();

        if (cart.length === 0) {

            alert("Your cart is empty!");

            submitting = false;
            window.location.href = "cart.html";

            return;
        }

        // CALCULATE SUBTOTAL
        let subtotal = 0;

        cart.forEach(function (item) {

            subtotal +=
                Math.max(0, Number(item.price) || 0) *
                Math.max(1, Number(item.quantity) || 1);
        });

        // OPTIONAL DEMO UPI CONFIRMATION
        const demoPaidConfirm = document.getElementById("demoPaidConfirm");

        if (
            selectedPayment.value === "UPI" &&
            demoPaidConfirm &&
            !demoPaidConfirm.checked
        ) {

            alert("Please confirm the demo QR payment before placing your order.");

            submitting = false;

            if (submitButton) {
                submitButton.disabled = false;
                submitButton.textContent =
                    submitButton.dataset.originalText || "Place Order";
            }

            return;
        }

        // CUSTOMER DETAILS
        const customer = {

            name: document.getElementById("fullName").value.trim(),
            email: document.getElementById("email").value.trim(),
            phone: document.getElementById("phone").value.trim(),

            address: document.getElementById("address").value.trim(),
            city: document.getElementById("city").value.trim(),
            state: document.getElementById("state").value.trim(),
            pincode: document.getElementById("pincode").value.trim(),

            landmark: document.getElementById("landmark").value.trim()
        };

        // GET LOGGED-IN USER
        let currentUser = null;

        try {
            currentUser = JSON.parse(
                localStorage.getItem("steporaCurrentUser")
            );
        } catch (error) {
            currentUser = null;
        }

        // CREATE ORDER
        const order = {

            orderId: "STP" + Date.now(),

            userId: currentUser ? currentUser.id : null,

            customer: customer,

            items: cart.map(function (item) {

                return {
                    id: item.id,
                    name: item.name,
                    image: item.image || "",
                    size: item.size || "",

                    quantity: Math.max(1, Number(item.quantity) || 1),
                    price: Math.max(0, Number(item.price) || 0)
                };
            }),

            subtotal: subtotal,
            shipping: SHIPPING_CHARGE,
            total: subtotal + SHIPPING_CHARGE,

            paymentMethod: selectedPayment.value,

            paymentStatus:
                selectedPayment.value === "COD"
                    ? "Pay on delivery"
                    : "Demo payment confirmed",

            status: "Processing",

            date: new Date().toISOString(),
            createdAt: new Date().toISOString()
        };

        // SAVE ORDER
        try {

            const savedOrders = JSON.parse(
                localStorage.getItem(ORDER_KEY) || "[]"
            );

            const orders = Array.isArray(savedOrders) ? savedOrders : [];

            orders.push(order);

            localStorage.setItem(
                ORDER_KEY,
                JSON.stringify(orders)
            );

        } catch (error) {

            alert("Unable to save your order. Please try again.");

            submitting = false;

            if (submitButton) {
                submitButton.disabled = false;
            }

            return;
        }

        // PREVENT DUPLICATE ORDER
        sessionStorage.setItem("steporaCheckoutComplete", "1");

        // CLEAR CART
        localStorage.removeItem(CART_KEY);

        const cartCount = document.getElementById("cartCount");

        if (cartCount) {
            cartCount.textContent = "0";
        }

        // SHOW SUCCESS
        checkoutForm.hidden = true;

        const summary = document.querySelector(".checkout-summary");
        const heading = document.querySelector(".checkout-heading");

        if (summary) summary.hidden = true;
        if (heading) heading.hidden = true;

        const successOrderId = document.getElementById("successOrderId");

        if (successOrderId) {
            successOrderId.textContent = order.orderId;
        }

        // PRINT RECEIPT BUTTON
        const receiptButton = document.createElement("button");

        receiptButton.type = "button";
        receiptButton.className = "continue-shopping";
        receiptButton.textContent = "PRINT RECEIPT";

        receiptButton.addEventListener("click", function () {

            const receiptHtml = buildReceipt(order);

            const win = window.open("", "_blank", "width=760,height=900");

            if (!win) {
                alert("Allow pop-ups to print your receipt.");
                return;
            }

            win.document.write(receiptHtml);
            win.document.close();

            win.onload = function () {
                win.focus();
                win.print();
            };
        });

        if (orderSuccess) {
            orderSuccess.appendChild(receiptButton);
            orderSuccess.hidden = false;
        }

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

    // DEMO UPI QR CODE
    const demoQr = document.getElementById("demoQr");

    if (demoQr) {

        const amountText = (checkoutTotal?.textContent || "₹0")
            .replace(/[^0-9.]/g, "");

        const demoPayload =
            `STEPORA DEMO ONLY | stepora.demo@upi | ${amountText}`;

        const qrImage = document.createElement("img");

        qrImage.alt = "Demo QR code - not a payment QR";
        qrImage.width = 190;
        qrImage.height = 190;

        qrImage.src =
            "https://api.qrserver.com/v1/create-qr-code/?size=190x190&data=" +
            encodeURIComponent(demoPayload);

        qrImage.onerror = function () {
            demoQr.textContent =
                "QR image unavailable. Demo payment confirmation can still be used for testing.";
        };

        demoQr.appendChild(qrImage);
    }

    // INITIALIZE
    sessionStorage.removeItem("steporaCheckoutComplete");
    displayOrderSummary();

    // PAYMENT METHOD DETAILS
    const paymentRadios = document.querySelectorAll(
        'input[name="payment"]'
    );

    const upiDetails = document.getElementById("upiDetails");
    const cardDetails = document.getElementById("cardDetails");

    const upiId = document.getElementById("upiId");

    const cardName = document.getElementById("cardName");
    const cardNumber = document.getElementById("cardNumber");
    const expiryDate = document.getElementById("expiryDate");
    const cvv = document.getElementById("cvv");

    // SET VALIDATION RULES
    if (upiId) {
        upiId.pattern = "[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+";
    }

    if (cardName) {
        cardName.pattern = "[a-zA-Z ]{2,}";
    }

    if (cardNumber) {
        cardNumber.pattern = "[0-9]{4} [0-9]{4} [0-9]{4} [0-9]{4}";
    }

    if (expiryDate) {
        expiryDate.pattern = "(0[1-9]|1[0-2])/[0-9]{2}";
    }

    if (cvv) {
        cvv.pattern = "[0-9]{3,4}";
    }

    // CHANGE PAYMENT METHOD
    paymentRadios.forEach(function (radio) {

        radio.addEventListener("change", function () {

            const isUPI = this.value === "UPI";
            const isCard = this.value === "Card";

            if (upiDetails) {
                upiDetails.hidden = !isUPI;
            }

            if (cardDetails) {
                cardDetails.hidden = !isCard;
            }

            if (upiId) {
                upiId.required = isUPI;
            }

            if (cardName) {
                cardName.required = isCard;
            }

            if (cardNumber) {
                cardNumber.required = isCard;
            }

            if (expiryDate) {
                expiryDate.required = isCard;
                expiryDate.setCustomValidity("");
            }

            if (cvv) {
                cvv.required = isCard;
            }

            if (!isUPI && upiId) {
                upiId.value = "";
            }

            if (!isCard) {

                if (cardName) cardName.value = "";
                if (cardNumber) cardNumber.value = "";
                if (expiryDate) expiryDate.value = "";
                if (cvv) cvv.value = "";
            }

        });

    });

});