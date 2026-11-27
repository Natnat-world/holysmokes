
/* =========================================
   THARWA TRADING OPC
   PRODUCT CATALOG SYSTEM
========================================= */


/* =========================================
   1. PRODUCT DATABASE
========================================= */

const categoryLabels = {
    vehicles: "Motor Vehicles",
    livelihood: "Livelihood Solutions",
    furniture: "Office Furniture",
    technology: "Technology and Security",
    printing: "Printing Solutions",
    solar: "Solar Lighting"
};

const productCatalogItems = [
    ["barangay-patrol", "Barangay Patrol Package Unit", "vehicles", "Patrol.jpg", "A patrol unit package inquiry for barangays. The brochure describes a Bao Bao (Bajaj RE) unit with barangay identity, safety markings, lighting, public address equipment, first aid kit and fire extinguisher. Confirm the exact vehicle and included equipment."],
    ["Patrol Unit", "Patrol Unit", "vehicles", "patrolcar-toyota.jpg", "A pickup vehicle inquiry. Confirm model year, trim, specifications, supplier, price and availability."],
    ["police-mobile", "Police Mobile Patrol Vehicle", "vehicles", "Police-car.jpg", "A government patrol vehicle inquiry. Confirm the vehicle model, configuration, price and availability."],
    ["compact-patrol", "MITSUBISHI L300 FB", "vehicles", "L300.jpg", "The Mitsubishi L300 FB is a trusted workhorse designed for business and government operations. With its powerful performance, durable build, and spacious cargo capacity, it’s the ideal partner for transporting goods, equipment, and essential supplies across any terrain."],
    ["passenger-van", "Passenger Van", "vehicles", "bus1.jpg", "Passenger van options for government and institutional inquiries. Confirm seating, model and availability."],
    ["utility-truck", "Utility Service Truck", "vehicles", "truck.jpg", "Utility service truck options for government and institutional inquiries. Confirm configuration and availability."],
    ["ambulance", "Emergency Ambulance Unit", "vehicles", "Ambulance1%20-%20Copy.jpg", "Emergency ambulance vehicle inquiries. Confirm vehicle, medical fit-out, required certifications and availability.", { images: ["Ambulance2%20-%20Copy.jpg"], interval: 10000 }],
    ["pritong-mani", "Pritong Mani Food Cart", "livelihood", "Pritong-Mani.jpg", "A livelihood cart option described in the brochure. Confirm the cart configuration, equipment, operating requirements and availability."],
    ["fried-food-cart", "Fried Food Cart", "livelihood", "Fried.jpg", "A fried food cart inquiry. Confirm equipment, configuration, operating requirements and availability."],
    ["multipurpose-cart", "Multipurpose Street Food Cart", "livelihood", "multi.jpg", "A multipurpose street food cart inquiry. Confirm cart design, included equipment and availability."],
    ["snack-cart", "Snack and Beverage Cart", "livelihood", "Snack.jpg", "A snack and beverage cart inquiry. Confirm cart design, included equipment and availability."],
    ["barangay-food-cart", "Barangay Livelihood Food Cart Package", "livelihood", "Fried.jpg", "A livelihood cart package inquiry. The brochure describes a stainless counter and sink, glass display case, two-burner gas stove, storage, signage and basic cooking tools. Confirm exact inclusions.", { images: ["multi.jpg", "Pritong-Mani.jpg", "Snack.jpg"], interval: 5000 }],
    ["custom-cart", "Custom Livelihood Cart", "livelihood", "custom.jpg", "A custom livelihood cart inquiry. Confirm design requirements, equipment, price and availability."],
    ["executive-table", "Executive Office Table", "furniture", "executive-office-table.png", "An office table inquiry. Confirm dimensions, materials, finish, price and availability."],
    ["office-chair", "Office Chair", "furniture", "office-chair.png", "An office seating inquiry. Confirm model, materials, features, price and availability."],
    ["steel-cabinet", "Steel Cabinet", "furniture", "steel-cabinet.png", "A steel storage cabinet inquiry. Confirm dimensions, configuration, finish and availability."],
    ["fire-vault", "Fire Vault", "furniture", "fire-vault.png", "A vault inquiry. Confirm product ratings, specifications, price and availability with the supplier."],
    ["filing-cabinet", "Filing Cabinet", "furniture", "filing-cabinet.png", "A filing cabinet inquiry. Confirm dimensions, drawer configuration and availability."],
    ["office-dividers", "Office Dividers", "furniture", "office-dividers.png", "An office divider inquiry. Confirm dimensions, materials, layout and availability."],
    ["projector", "Projector", "technology", "brochure-projector.png", "A projector inquiry. Confirm model, resolution, inputs, price and availability."],
    ["projector-stand", "Projector Stand", "technology", "brochure-projector-stand.png", "A projector stand inquiry. Confirm compatible equipment, dimensions and availability."],
    ["drone", "Professional Drone", "technology", "brochure-drone.png", "A drone inquiry. Confirm model, intended use, applicable operating requirements and availability."],
    ["security-camera", "Security Camera", "technology", "brochure-security-camera.png", "A security camera inquiry. Confirm model, system compatibility, storage and availability."],
    ["documentation-camera", "Documentation Camera", "technology", "brochure-documentation-camera.png", "A camera equipment inquiry. Confirm model, intended use, accessories and availability."],
    ["epson-printer", "Epson EcoTank Printer", "printing", "brochure-epson-printer.png", "An Epson EcoTank printer inquiry. Confirm exact model, consumables, warranty and availability."],
    ["canon-printer", "Canon PIXMA Printer", "printing", "brochure-canon-printer.png", "A Canon PIXMA printer inquiry. Confirm exact model, consumables, warranty and availability."],
    ["hp-printer", "HP Smart Tank Printer", "printing", "brochure-hp-printer.png", "An HP Smart Tank printer inquiry. Confirm exact model, consumables, warranty and availability."],
    ["printing-supplies", "Printing Supplies and Accessories", "printing", "brochure-printing-supplies.png", "Printing supplies and accessories inquiry. Confirm compatible products, price and availability."],
    ["solar", "Solar Lighting", "solar", "brochure-solar-lighting.png", "A solar lighting inquiry. Confirm installation location, specifications, price and availability."],
    ["solar-system", "Solar Lighting System", "solar", "brochure-solar-lighting-system.png", "A solar lighting system inquiry. Confirm system configuration, site requirements and availability."],
    ["barangay-solar", "Barangay Solar Street Light", "solar", "brochure-barangay-solar-street-light.png", "A solar street lighting inquiry for barangay projects. Confirm specifications, site requirements and availability."]
];

const categoryFeatures = {
    vehicles: ["Contact us for confirmed model, specifications and availability."],
    livelihood: ["Contact us to confirm cart configuration, equipment and availability."],
    furniture: ["Contact us for dimensions, materials and availability."],
    technology: ["Contact us for model, compatibility and availability."],
    printing: ["Contact us for compatible models and availability."],
    solar: ["Contact us for site requirements, specifications and availability."]
};

const products = productCatalogItems.map(function (item) {
    return {
        id: item[0],
        name: item[1],
        category: item[2],
        categoryName: categoryLabels[item[2]],
        image: item[3] ? "assets/images/" + item[3] : "",
        description: item[4],
        slideshow: item[5],
        features: categoryFeatures[item[2]],
        applications: ["For product and supply inquiries. Confirm suitability and final details with THARWA."],
        specifications: ["Specifications, supplier, price, warranty, delivery and availability must be confirmed in a written quotation."]
    };
});


/* =========================================
   2. CATALOG ELEMENTS
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const productGrid = document.getElementById("productGrid");
    const productSearch = document.getElementById("productSearch");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const productCount = document.getElementById("productCount");
    const productSort = document.getElementById("productSort");
    const noProducts = document.getElementById("noProducts");
    const clearSearch = document.getElementById("clearSearch");
    const resetProducts = document.getElementById("resetProducts");

    if (!productGrid) return;

    let selectedCategory = "all";
    let searchTerm = "";
    let sortOrder = "default";
    const slideshowTimers = [];


    /* =====================================
       3. CREATE PRODUCT CARD
    ===================================== */

    function createProductCard(product) {
        const imageContent = product.image
            ? `<img src="${product.image}" alt="${product.name}" loading="lazy">`
            : `<span class="image-placeholder" role="img" aria-label="${product.name} image unavailable">Product photo not available</span>`;

        return `

            <article class="product-card">

                <div class="product-image">

                    ${imageContent}

                    <span class="product-category-tag">
                        ${product.categoryName}
                    </span>

                </div>


                <div class="product-info">

                    <h3>${product.name}</h3>

                    <p>${product.description}</p>

                    <div class="product-actions">

                        <a
                            href="product-details.html?id=${encodeURIComponent(product.id)}"
                            class="view-product"
                        >
                            View Details
                        </a>

                        <a
                            href="appointment.html?product=${encodeURIComponent(product.name)}&amp;category=${encodeURIComponent(product.category)}"
                            class="inquire-product"
                            aria-label="Book an appointment for ${product.name}"
                        >
                            Book an Appointment
                        </a>

                    </div>

                </div>

            </article>

        `;

    }


    /* =====================================
       4. DISPLAY PRODUCTS
    ===================================== */

    function displayProducts() {

        slideshowTimers.forEach(clearInterval);
        slideshowTimers.length = 0;

        let filteredProducts = products.filter(function (product) {

            const matchesCategory =
                selectedCategory === "all" ||
                product.category === selectedCategory;

            const searchableText = (
                product.name + " " +
                product.description + " " +
                product.categoryName + " " +
                product.features.join(" ")
            ).toLowerCase();

            const matchesSearch =
                searchableText.includes(searchTerm.toLowerCase());

            return matchesCategory && matchesSearch;

        });


        /* SORTING */

        if (sortOrder === "az") {

            filteredProducts.sort(function (a, b) {
                return a.name.localeCompare(b.name);
            });

        } else if (sortOrder === "za") {

            filteredProducts.sort(function (a, b) {
                return b.name.localeCompare(a.name);
            });

        }


        /* UPDATE PRODUCT COUNT */

        if (productCount) {

            productCount.textContent =
                `Showing ${filteredProducts.length} of ${products.length} products`;

        }


        /* DISPLAY EMPTY MESSAGE */

        if (filteredProducts.length === 0) {

            productGrid.innerHTML = "";

            if (noProducts) {
                noProducts.hidden = false;
            }

            return;

        }

        if (noProducts) {
            noProducts.hidden = true;
        }


        /* RENDER PRODUCT CARDS */

        productGrid.innerHTML = filteredProducts
            .map(createProductCard)
            .join("");

        filteredProducts.forEach(function (product, cardIndex) {
            if (!product.slideshow) return;

            const image = productGrid.children[cardIndex].querySelector(".product-image img");
            const slides = [product.image, ...product.slideshow.images.map(filename => "assets/images/" + filename)];
            let slideIndex = 0;

            const timer = setInterval(function () {
                slideIndex = (slideIndex + 1) % slides.length;
                image.src = slides[slideIndex];
            }, product.slideshow.interval);

            slideshowTimers.push(timer);
        });

    }


    /* =====================================
       5. CATEGORY FILTERING
    ===================================== */

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            filterButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            selectedCategory = button.dataset.category;

            displayProducts();

        });

    });


    /* =====================================
       6. PRODUCT SEARCH
    ===================================== */

    if (productSearch) {

        productSearch.addEventListener("input", function () {

            searchTerm = productSearch.value.trim();

            displayProducts();

        });

    }


    /* =====================================
       7. CLEAR SEARCH
    ===================================== */

    if (clearSearch) {

        clearSearch.addEventListener("click", function () {

            productSearch.value = "";

            searchTerm = "";

            displayProducts();

        });

    }


    /* =====================================
       8. PRODUCT SORTING
    ===================================== */

    if (productSort) {

        productSort.addEventListener("change", function () {

            sortOrder = productSort.value;

            displayProducts();

        });

    }


    /* =====================================
       9. RESET PRODUCT FILTERS
    ===================================== */

    function resetCatalog() {

        selectedCategory = "all";
        searchTerm = "";
        sortOrder = "default";

        if (productSearch) {
            productSearch.value = "";
        }

        if (productSort) {
            productSort.value = "default";
        }

        filterButtons.forEach(function (button) {

            button.classList.remove("active");

            if (button.dataset.category === "all") {
                button.classList.add("active");
            }

        });

        displayProducts();

    }


    if (resetProducts) {
        resetProducts.addEventListener("click", resetCatalog);
    }


    /* =====================================
       10. READ CATEGORY FROM URL
    ===================================== */

    const urlParams = new URLSearchParams(window.location.search);

    const requestedCategory = urlParams.get("category");

    const validCategories = ["vehicles", "livelihood", "furniture", "technology", "printing", "solar"];

    if (validCategories.includes(requestedCategory)) {

        selectedCategory = requestedCategory;

        filterButtons.forEach(function (button) {

            button.classList.toggle(
                "active",
                button.dataset.category === requestedCategory
            );

        });

    }


    /* =====================================
       11. INITIALIZE CATALOG
    ===================================== */

    displayProducts();

    console.log(
        `THARWA Product Catalog: ${products.length} products loaded.`
    );

});
