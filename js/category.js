
document.addEventListener("DOMContentLoaded", function () {

    const params = new URLSearchParams(window.location.search);
    const category = params.get("category") || "all";
    const brand = (params.get("brand") || "all").toLowerCase();

    document.body.classList.add("four-column-products");

    const grid = document.getElementById("categoryProductGrid");
    const title = document.getElementById("categoryTitle");
    const heading = document.getElementById("collectionHeading");
    const description = document.getElementById("categoryDescription");
    const count = document.getElementById("productCount");
    const sort = document.getElementById("sortProducts");
    const empty = document.getElementById("categoryEmpty");

    if (!grid) return;

    const products = Array.from(grid.querySelectorAll(".product-card"));

    const categoryDetails = {
        all: ["All Products", "Explore Our Collection"],
        brands: ["Brand Collection", "Explore Adidas, Nike and Puma footwear"],
        men: ["Men's Collection", "Footwear for Every Man"],
        women: ["Women's Collection", "Style Made for You"],
        kids: ["Kids' Collection", "Comfort for Little Feet"],
        "kids-boys": ["Boys' Collection", "Comfortable and playful footwear for little boys"],
        "kids-girls": ["Girls' Collection", "Cute, comfortable and stylish footwear for little girls"],
        "kids-sneakers": ["Kids Sneakers", "Comfortable and Stylish Sneakers for Kids"],
        "kids-sandals": ["Kids Sandals", "Comfortable Sandals for Little Feet"],
        accessories: ["Accessories", "Complete Your Style"],
        "men-casual": ["Men's Casual Shoes", "Everyday Comfort and Style"],
        "men-sneakers": ["Men's Sneakers", "Step Into Modern Style"],
        "men-sports": ["Men's Sports Shoes", "Move With Confidence"],
        "men-sandals": ["Men's Sandals", "Comfort for Every Step"],
        "men-slippers": ["Men's Slippers", "Relax in Comfort"],
        "women-casual": ["Women's Casual Shoes", "Everyday Style"],
        "women-heels": ["Women's Heels", "Elegance in Every Step"],
        "women-flats": ["Women's Flats", "Simple and Comfortable"],
        "women-sandals": ["Women's Sandals", "Beautiful Everyday Style"],
        "accessories-socks": ["Socks", "Everyday Essentials"],
        "accessories-shoe-care": ["Shoe Care", "Keep Your Shoes Fresh"],
        "accessories-insoles": ["Insoles", "Extra Comfort"],
        "new-arrivals": ["New Arrivals", "Discover Our Latest Styles"],
        "best-sellers": ["Best Sellers", "Customer Favourite Styles"]
    };

    const brandDetails = {
        adidas: ["Adidas Collection", "Explore Adidas footwear"],
        nike: ["Nike Collection", "Explore Nike footwear"],
        puma: ["Puma Collection", "Explore Puma footwear"]
    };

    const details = categoryDetails[category] || categoryDetails.all;

    const pageDetails =
        category === "brands" && brandDetails[brand]
            ? brandDetails[brand]
            : details;

    if (title) title.textContent = pageDetails[0];
    if (heading) heading.textContent = pageDetails[0];
    if (description) description.textContent = pageDetails[1];

    function filterProducts() {

        let visibleProducts = 0;

        products.forEach(function (product) {

            const categories = (product.dataset.category || "")
                .split(" ")
                .filter(Boolean);

            let show = category === "all" || categories.includes(category);

            if (category === "brands") {

                const productBrand =
                    (product.dataset.brand || "").toLowerCase();

                show = categories.includes("brands") &&
                    (brand === "all" || productBrand === brand);
            }

            product.style.display = show ? "" : "none";

            if (show) visibleProducts++;
        });

        if (count) {
            count.textContent = visibleProducts + " Products Found";
        }

        if (empty) {
            empty.hidden = visibleProducts !== 0;
        }

        grid.style.display = visibleProducts === 0 ? "none" : "grid";
    }

    if (sort) {

        sort.addEventListener("change", function () {

            const value = sort.value;

            const visible = products.filter(function (product) {
                return product.style.display !== "none";
            });

            visible.sort(function (a, b) {

                const priceA = Number(a.dataset.price);
                const priceB = Number(b.dataset.price);

                const nameA = (a.dataset.name || "").toLowerCase();
                const nameB = (b.dataset.name || "").toLowerCase();

                if (value === "low-high") return priceA - priceB;
                if (value === "high-low") return priceB - priceA;
                if (value === "name") return nameA.localeCompare(nameB);

                return products.indexOf(a) - products.indexOf(b);
            });

            visible.forEach(function (product) {
                grid.appendChild(product);
            });
        });
    }

    filterProducts();

});
