<?php

require_once __DIR__ . "/config.php";

$input = readFormInput();
$fullName = cleanInput($input["fullName"] ?? "");
$email = cleanInput($input["email"] ?? "");
$phone = cleanInput($input["phone"] ?? "");
$subject = cleanInput($input["subject"] ?? "");
$product = cleanInput($input["product"] ?? "");
$message = cleanInput($input["message"] ?? "");
$consent = ($input["consent"] ?? false) === true;

if ($fullName === "" || $email === "" || $subject === "" || $message === "") {
    sendResponse(false, "Please complete all required fields.", 422);
}
if (!$consent) {
    sendResponse(false, "Please provide consent before submitting your inquiry.", 422);
}
if (!isFormEmail($email)) {
    sendResponse(false, "Please provide a valid email address.", 422);
}
if ($phone !== "" && !preg_match('/^[0-9+\-\s()]{7,20}$/', $phone)) {
    sendResponse(false, "Please provide a valid contact number.", 422);
}

$allowedSubjects = [
    "Product Inquiry",
    "Quotation Request",
    "Government Supply",
    "Project Consultation",
    "Partnership",
    "Other Inquiry"
];
if (!in_array($subject, $allowedSubjects, true)) {
    sendResponse(false, "Invalid inquiry subject.", 422);
}

$emailBody = implode("\r\n", [
    "Name: $fullName",
    "Email: $email",
    "Contact number: " . ($phone === "" ? "Not provided" : $phone),
    "Inquiry subject: $subject",
    "Product or service: " . ($product === "" ? "Not provided" : $product),
    "",
    "Message:",
    $message
]);

submitForm(
    "INSERT INTO contact_inquiries (
        full_name, email, phone, subject, product, message, status
    ) VALUES (
        :full_name, :email, :phone, :subject, :product, :message, 'New'
    )",
    [
        ":full_name" => $fullName,
        ":email" => $email,
        ":phone" => $phone === "" ? null : $phone,
        ":subject" => $subject,
        ":product" => $product === "" ? null : $product,
        ":message" => $message
    ],
    "THARWA website inquiry: $subject",
    $email,
    $emailBody,
    "Your message has been sent. Thank you for contacting THARWA TRADING OPC."
);
