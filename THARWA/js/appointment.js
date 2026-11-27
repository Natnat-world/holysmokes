
document.addEventListener("DOMContentLoaded", function () {

    const appointmentForm = document.getElementById("appointmentForm");

    // Stop if this page does not contain the appointment form
    if (!appointmentForm) return;

    const productInput = document.getElementById("productName");
    const categorySelect = document.getElementById("productCategory");
    const dateInput = document.getElementById("appointmentDate");
    const message = document.getElementById("appointmentMessage");
    const submitButton = appointmentForm.querySelector('button[type="submit"]');

    // =====================================
    // SET MINIMUM APPOINTMENT DATE
    // =====================================

    const businessDateFormatter = new Intl.DateTimeFormat("en", {
        timeZone: "Asia/Manila",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    });

    function getBusinessDate() {
        const { year, month, day } = Object.fromEntries(
            businessDateFormatter.formatToParts().map(({ type, value }) => [type, value])
        );
        return `${year}-${month}-${day}`;
    }

    dateInput.min = getBusinessDate();

    // =====================================
    // AUTOMATICALLY FILL SELECTED PRODUCT
    // =====================================

    const urlParams = new URLSearchParams(window.location.search);
    const selectedProduct = urlParams.get("product");

    const selectedCategory = urlParams.get("category");
    const bookingCategories = new Map([
        ["vehicles", "Motor Vehicles"],
        ["livelihood", "Livelihood Equipment"],
        ["furniture", "Furniture"],
        ["technology", "Technology and Security"],
        ["printing", "Printing Equipment and Supplies"],
        ["solar", "Solar Lighting"]
    ]);

    if (selectedProduct) {
        productInput.value = selectedProduct;
    }

    if (bookingCategories.has(selectedCategory)) {
        categorySelect.value = bookingCategories.get(selectedCategory);
    } else if (selectedProduct) {
        // Keep existing product-only links working.
        const productName = selectedProduct.toLowerCase();
        if (/vehicle|hilux|patrol|ambulance|van|truck|l300/.test(productName)) {
            categorySelect.value = "Motor Vehicles";
        } else if (/cart|livelihood|food|mani/.test(productName)) {
            categorySelect.value = "Livelihood Equipment";
        } else if (/table|chair|cabinet|vault|divider/.test(productName)) {
            categorySelect.value = "Furniture";
        } else if (/projector|drone|camera|security/.test(productName)) {
            categorySelect.value = "Technology and Security";
        } else if (/printer|printing/.test(productName)) {
            categorySelect.value = "Printing Equipment and Supplies";
        } else if (/solar|street light/.test(productName)) {
            categorySelect.value = "Solar Lighting";
        } else {
            categorySelect.value = "Other Requirements";
        }
    }
    // =====================================
    // FORM VALIDATION
    // =====================================

    appointmentForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        if (submitButton.disabled) return;

        message.textContent = "";
        message.style.color = "#c92735";

        const isLocalFile = window.location.protocol === "file:";
        const localPreview = isLocalFile || ["localhost", "127.0.0.1", "[::1]"].includes(window.location.hostname);
        const serverUnavailable = localPreview
            ? "Run Start THARWA.cmd, then open http://127.0.0.1:8000/appointment.html to send your request."
            : "We couldn't connect to the form server. Please use the contact details on this page.";

        if (isLocalFile) {
            message.textContent = serverUnavailable;
            return;
        }

        // Check form validity
        if (!appointmentForm.checkValidity()) {
            appointmentForm.reportValidity();
            return;
        }

        // Prevent past dates
        if (dateInput.value < getBusinessDate()) {
            message.textContent = "Please select today or a future date.";
            dateInput.focus();
            return;
        }

        // Collect form information
        const formData = {
            fullName: document.getElementById("fullName").value.trim(),
            organization: document.getElementById("organization").value.trim(),
            email: document.getElementById("email").value.trim(),
            phone: document.getElementById("phone").value.trim(),
            productCategory: categorySelect.value,
            productName: productInput.value.trim(),
            appointmentDate: dateInput.value,
            appointmentTime: document.getElementById("appointmentTime").value,
            meetingType: document.getElementById("meetingType").value,
            requirements: document.getElementById("requirements").value.trim(),
            consent: document.getElementById("appointmentConsent").checked
        };

        // Basic email validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(formData.email)) {
            message.textContent = "Please enter a valid email address.";
            return;
        }

        // Basic phone validation
        const phonePattern = /^[0-9+\-\s()]{7,20}$/;

        if (!phonePattern.test(formData.phone)) {
            message.textContent = "Please enter a valid contact number.";
            return;
        }

        // =====================================
        // SUBMIT TO PHP BACKEND
        // =====================================

        submitButton.disabled = true;
        submitButton.textContent = "Submitting Request...";

        try {

            const response = await fetch(appointmentForm.action, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            });

            const result = await response.json().catch(() => null);

            if (!response.ok || result?.success !== true) {
                message.textContent = result?.message || serverUnavailable;
                return;
            }

            message.style.color = "#168044";
            message.textContent =
                result.message ||
                "Your appointment request has been submitted successfully.";

            appointmentForm.reset();

            // Reset minimum date after form reset
            dateInput.min = getBusinessDate();

        } catch (error) {

            console.error("Appointment submission error:", error);

            message.style.color = "#c92735";
            message.textContent = serverUnavailable;

        } finally {

            submitButton.disabled = false;
            submitButton.textContent = "Submit Appointment Request";

        }

    });

    console.log("Appointment form initialized successfully.");

});
