
/* =========================================
   STEPORA - MY ORDERS FUNCTIONALITY
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const ORDERS_KEY = "steporaOrders";
    const SESSION_KEY = "steporaCurrentUser";

    const ordersList = document.getElementById("ordersList");
    const emptyOrders = document.getElementById("emptyOrders");
    const orderCount = document.getElementById("orderCount");

    const ordersUserName = document.getElementById("ordersUserName");
    const ordersUserEmail = document.getElementById("ordersUserEmail");
    const ordersAvatar = document.getElementById("ordersAvatar");

    // GET CURRENT USER
    let currentUser = null;

    try {
        currentUser = JSON.parse(localStorage.getItem(SESSION_KEY));
    } catch (error) {
        currentUser = null;
    }

    // LOGIN CHECK
    if (!currentUser || !currentUser.id) {
        alert("Please login to view your orders.");
        window.location.href = "login.html";
        return;
    }

    // DISPLAY USER DETAILS
    const userName = currentUser.name || currentUser.fullName || "User";
    const userEmail = currentUser.email || "";

    ordersUserName.textContent = userName;
    ordersUserEmail.textContent = userEmail;
    ordersAvatar.textContent = userName.charAt(0).toUpperCase();

    // GET SAVED ORDERS
    function getOrders() {
        try {
            const orders = JSON.parse(
                localStorage.getItem(ORDERS_KEY) || "[]"
            );

            return Array.isArray(orders) ? orders : [];

        } catch (error) {
            return [];
        }
    }

    // FORMAT PRICE
    function formatPrice(price) {
        return "₹" + Number(price || 0).toLocaleString("en-IN");
    }

    // FORMAT DATE
    function formatDate(date) {
        const formattedDate = new Date(date);

        if (isNaN(formattedDate.getTime())) {
            return "Date not available";
        }

        return formattedDate.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    }

    // DISPLAY ORDERS
    function displayOrders() {

        const allOrders = getOrders();

        // SHOW ONLY LOGGED-IN USER ORDERS
        const userOrders = allOrders.filter(function (order) {
            return String(order.userId) === String(currentUser.id);
        });

        // LATEST ORDER FIRST
        userOrders.sort(function (a, b) {
            return new Date(b.createdAt || b.date) -
                   new Date(a.createdAt || a.date);
        });

        ordersList.innerHTML = "";

        orderCount.textContent =
            userOrders.length +
            (userOrders.length === 1 ? " Order" : " Orders");

        if (userOrders.length === 0) {
            emptyOrders.hidden = false;
            return;
        }

        emptyOrders.hidden = true;

        userOrders.forEach(function (order) {

            const card = document.createElement("article");
            card.className = "order-card";

            // ORDER HEADER
            const header = document.createElement("div");
            header.className = "order-card-header";

            const orderInfo = document.createElement("div");

            const orderId = document.createElement("h3");
            orderId.textContent = "Order ID: " + order.orderId;

            const orderDate = document.createElement("p");
            orderDate.textContent = "Placed on " + formatDate(order.date);

            orderInfo.append(orderId, orderDate);

            const status = document.createElement("span");
            status.className = "order-status";
            status.textContent = order.status || "Processing";

            header.append(orderInfo, status);

            // PRODUCT LIST
            const products = document.createElement("div");
            products.className = "order-products";

            (Array.isArray(order.items) ? order.items : []).forEach(function (item) {

                const product = document.createElement("div");
                product.className = "order-product";

                const image = document.createElement("img");
                image.src = item.image || "";
                image.alt = item.name || "Footwear";

                const details = document.createElement("div");
                details.className = "order-product-details";

                const name = document.createElement("h4");
                name.textContent = item.name || "STEPORA Footwear";

                const quantity = document.createElement("p");
                quantity.textContent =
                    "Size: " + (item.size || "N/A") +
                    " | Quantity: " + (item.quantity || 1);

                const price = document.createElement("strong");
                price.textContent = formatPrice(
                    Number(item.price || 0) *
                    Number(item.quantity || 1)
                );

                details.append(name, quantity, price);
                product.append(image, details);
                products.appendChild(product);
            });

            // ORDER FOOTER
            const footer = document.createElement("div");
            footer.className = "order-card-footer";

            const payment = document.createElement("p");
            payment.textContent =
                "Payment: " + (order.paymentMethod || "N/A");

            const total = document.createElement("strong");
            total.textContent = "Total: " + formatPrice(order.total);

            footer.append(payment, total);

            // Lightweight demo tracking timeline; order status remains locally stored.
            const tracking = document.createElement("div");
            tracking.className = "stepora-tracking";
            const stages = ["Processing", "Packed", "Shipped", "Delivered"];
            const currentStage = stages.indexOf(order.status || "Processing");
            stages.forEach(function (stage, index) {
                const node = document.createElement("span");
                node.textContent = stage;
                node.className = "tracking-stage" + (index <= Math.max(0, currentStage) ? " is-active" : "");
                tracking.appendChild(node);
            });
            const receipt = document.createElement("button");
            receipt.type = "button";
            receipt.className = "order-receipt-button";
            receipt.textContent = "Print receipt";
            receipt.addEventListener("click", function () {
                const escapeHtml = v => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));
                const rows = (order.items || []).map(i => `<tr><td>${escapeHtml(i.name)}<br><small>Size ${escapeHtml(i.size)} · Qty ${i.quantity||1}</small></td><td>₹${(Number(i.price||0)*Number(i.quantity||1)).toLocaleString("en-IN")}</td></tr>`).join("");
                const html = `<!doctype html><html><head><title>STEPORA Receipt</title><style>body{font:15px Arial;padding:30px;max-width:700px;margin:auto}header{text-align:center;border-bottom:2px solid;padding-bottom:15px}table{width:100%;border-collapse:collapse;margin:25px 0}td{padding:12px;border-bottom:1px solid #ddd}td:last-child{text-align:right}.total{text-align:right;font-size:20px;font-weight:bold}</style></head><body><header><h1>STEPORA</h1><p>Order receipt</p></header><p><b>Order ID:</b> ${escapeHtml(order.orderId)}<br><b>Date:</b> ${escapeHtml(new Date(order.date).toLocaleString("en-IN"))}</p><p><b>Customer:</b> ${escapeHtml(order.customer?.name)}<br><b>Address:</b> ${escapeHtml(order.customer?.address)}, ${escapeHtml(order.customer?.city)}, ${escapeHtml(order.customer?.state)} ${escapeHtml(order.customer?.pincode)}</p><table>${rows}</table><p class="total">Total: ₹${Number(order.total||0).toLocaleString("en-IN")}</p><p><b>Payment:</b> ${escapeHtml(order.paymentMethod)} — ${escapeHtml(order.paymentStatus||"Demo")}</p><p><b>Status:</b> ${escapeHtml(order.status||"Processing")}</p><small>Demo receipt. Payment and delivery tracking are not connected to live providers.</small><br><button onclick="window.print()">Print</button></body></html>`;
                const w=window.open("","_blank","width=760,height=900"); if(!w){alert("Allow pop-ups to print receipt.");return;} w.document.write(html);w.document.close();w.onload=()=>{w.focus();w.print();};
            });
            footer.appendChild(receipt);
            const trackingNote = document.createElement("p");
            trackingNote.className = "tracking-note";
            trackingNote.textContent = "Demo tracking updates: your order is saved locally. Status changes are not connected to a courier.";
            card.append(header, products, tracking, trackingNote, footer);
            ordersList.appendChild(card);

        });

    }

    // INITIALIZE
    displayOrders();

});
