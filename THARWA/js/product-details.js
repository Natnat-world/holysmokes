
document.addEventListener("DOMContentLoaded", function () {

    const params = new URLSearchParams(window.location.search);
    const productId = params.get("id");

    const content = document.getElementById("productDetailContent");
    const notFound = document.getElementById("productNotFound");

    if (!content || !notFound) return;

    // Use the product records from products.js
    const product = typeof products !== "undefined"
        ? products.find(item => item.id === productId)
        : null;

    if (!product) {
        notFound.hidden = false;
        content.hidden = true;
        return;
    }

    content.hidden = false;
    notFound.hidden = true;

    // Basic product information
    document.title = product.name + " | THARWA TRADING OPC";

    document.getElementById("breadcrumbProduct").textContent =
        product.name;

    document.getElementById("detailCategory").textContent =
        product.categoryName || "Product";

    document.getElementById("detailName").textContent =
        product.name;

    document.getElementById("detailDescription").textContent =
        product.description || "Contact us for more information about this product.";

    document.getElementById("detailOverview").textContent =
        product.description || "Please contact our team for product information.";

// Product image
const productImage = document.getElementById("detailImage");
productImage.alt = product.name;
if (product.image) {
    productImage.src = product.image.startsWith("assets/images/")
        ? product.image
        : "assets/images/" + product.image;
    productImage.style.display = "block";
} else {
    productImage.hidden = true;
    const imagePlaceholder = document.createElement("span");
    imagePlaceholder.className = "image-placeholder";
    imagePlaceholder.setAttribute("role", "img");
    imagePlaceholder.setAttribute("aria-label", product.name + " image unavailable");
    imagePlaceholder.textContent = "Product photo not available";
    productImage.parentElement.appendChild(imagePlaceholder);
}
    // Product features
    const featuresList = document.getElementById("detailFeatures");

    renderList(
        featuresList,
        product.features,
        "Please contact us for confirmed product features."
    );

    // Applications
    const applicationsList = document.getElementById("detailApplications");

    renderList(
        applicationsList,
        product.applications,
        "Contact us to discuss the appropriate application."
    );

    // Specifications
    const specificationsContainer =
        document.getElementById("detailSpecifications");

    specificationsContainer.innerHTML = "";

    const specifications = product.specifications || [];

    if (specifications.length === 0) {
        specificationsContainer.textContent =
            "Please contact our team for confirmed specifications.";
    } else {
        specifications.forEach((specification, index) => {

            const item = document.createElement("div");
            item.className = "specification-item";

            const title = document.createElement("strong");
            title.textContent = "Specification " + (index + 1);

            const value = document.createElement("span");
            value.textContent = specification;

            item.appendChild(title);
            item.appendChild(value);

            specificationsContainer.appendChild(item);
        });
    }

    // Inquiry links
    const encodedProduct = encodeURIComponent(product.name);
    const appointmentUrl = "appointment.html?product=" + encodedProduct +
        "&category=" + encodeURIComponent(product.category);

    document.getElementById("appointmentButton").href =
        appointmentUrl;

    document.getElementById("quotationButton").href =
        "contact.html?product=" + encodedProduct;

    document.getElementById("bottomAppointmentButton").href =
        appointmentUrl;


    // Helper function
    function renderList(element, items, fallbackMessage) {

        element.innerHTML = "";

        if (!items || items.length === 0) {
            const li = document.createElement("li");
            li.textContent = fallbackMessage;
            element.appendChild(li);
            return;
        }

        items.forEach(item => {
            const li = document.createElement("li");
            li.textContent = item;
            element.appendChild(li);
        });
    }

});
