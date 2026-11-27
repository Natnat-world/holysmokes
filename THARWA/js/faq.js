
document.addEventListener("DOMContentLoaded", function () {

    const searchInput = document.getElementById("faqSearch");
    const faqItems = document.querySelectorAll(".faq-item");
    const faqCategories = document.querySelectorAll(".faq-category");
    const noResults = document.getElementById("faqNoResults");

    if (!searchInput) return;

    searchInput.addEventListener("input", function () {

        const searchTerm = searchInput.value.toLowerCase().trim();

        let visibleQuestions = 0;

        faqItems.forEach(function (item) {

            const questionText = item.textContent.toLowerCase();

            const matches = questionText.includes(searchTerm);

            item.style.display = matches ? "" : "none";

            if (matches) {
                visibleQuestions++;
            }

        });

        // Hide categories with no matching questions
        faqCategories.forEach(function (category) {

            const visibleItems = category.querySelectorAll(
                '.faq-item:not([style*="display: none"])'
            );

            category.style.display =
                visibleItems.length > 0 ? "" : "none";

        });

        noResults.hidden = visibleQuestions > 0;

    });

    console.log("FAQ search initialized successfully.");

});
