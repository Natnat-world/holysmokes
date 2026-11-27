
document.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.getElementById("contactForm");

    // Stop if the contact form is not on this page
    if (!contactForm) return;

    const nameInput = document.getElementById("contactName");
    const emailInput = document.getElementById("contactEmail");
    const phoneInput = document.getElementById("contactPhone");
    const subjectInput = document.getElementById("contactSubject");
    const productInput = document.getElementById("contactProduct");
    const messageInput = document.getElementById("contactMessage");

    const feedback = document.getElementById("contactFormMessage");
    const submitButton = contactForm.querySelector('button[type="submit"]');

    // =====================================
    // AUTOMATICALLY FILL PRODUCT INQUIRY
    // =====================================

    const params = new URLSearchParams(window.location.search);
    const selectedProduct = params.get("product");

    if (selectedProduct && productInput) {
        productInput.value = selectedProduct;
        subjectInput.value = "Product Inquiry";
    }

    // Prefill document requests from the credentials page.
    const requestedSubject = params.get("subject");
    const requestedMessage = params.get("message");

    if (requestedSubject && Array.from(subjectInput.options).some(function (option) {
        return option.value === requestedSubject;
    })) {
        subjectInput.value = requestedSubject;
    }

    if (requestedMessage) {
        messageInput.value = requestedMessage;
    }

    // =====================================
    // FORM SUBMISSION
    // =====================================

    contactForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        if (submitButton.disabled) return;

        feedback.textContent = "";
        feedback.style.color = "#c92735";

        const isLocalFile = window.location.protocol === "file:";
        const localPreview = isLocalFile || ["localhost", "127.0.0.1", "[::1]"].includes(window.location.hostname);
        const serverUnavailable = localPreview
            ? "Run Start THARWA.cmd, then open http://127.0.0.1:8000/contact.html to send your message."
            : "We couldn't connect to the form server. Please use the contact details on this page.";

        if (isLocalFile) {
            feedback.textContent = serverUnavailable;
            return;
        }

        // Check required fields
        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        // Collect form information
        const formData = {
            fullName: nameInput.value.trim(),
            email: emailInput.value.trim(),
            phone: phoneInput.value.trim(),
            subject: subjectInput.value,
            product: productInput.value.trim(),
            message: messageInput.value.trim(),
            consent: document.getElementById("contactConsent").checked
        };

        // Email validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(formData.email)) {
            feedback.textContent = "Please enter a valid email address.";
            emailInput.focus();
            return;
        }

        // Optional phone validation
        if (formData.phone) {
            const phonePattern = /^[0-9+\-\s()]{7,20}$/;

            if (!phonePattern.test(formData.phone)) {
                feedback.textContent = "Please enter a valid contact number.";
                phoneInput.focus();
                return;
            }
        }

        // =====================================
        // SEND INQUIRY TO PHP BACKEND
        // =====================================

        submitButton.disabled = true;
        submitButton.textContent = "Sending Message...";

        try {

            const response = await fetch(contactForm.action, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            });

            const result = await response.json().catch(() => null);

            if (!response.ok || result?.success !== true) {
                feedback.textContent = result?.message || serverUnavailable;
                return;
            }

            feedback.style.color = "#168044";

            feedback.textContent =
                result.message ||
                "Your inquiry has been submitted successfully. Thank you for contacting THARWA TRADING OPC!";

            contactForm.reset();

        } catch (error) {

            console.error("Contact form submission error:", error);

            feedback.style.color = "#c92735";

            feedback.textContent = serverUnavailable;

        } finally {

            submitButton.disabled = false;
            submitButton.textContent = "Send Message";

        }

    });

    console.log("Contact form initialized successfully.");

});
