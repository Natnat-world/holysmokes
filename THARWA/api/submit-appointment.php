<?php

require_once __DIR__ . "/config.php";

$input = readFormInput();
$fullName = cleanInput($input["fullName"] ?? "");
$organization = cleanInput($input["organization"] ?? "");
$email = cleanInput($input["email"] ?? "");
$phone = cleanInput($input["phone"] ?? "");
$productCategory = cleanInput($input["productCategory"] ?? "");
$productName = cleanInput($input["productName"] ?? "");
$appointmentDate = cleanInput($input["appointmentDate"] ?? "");
$appointmentTime = cleanInput($input["appointmentTime"] ?? "");
$meetingType = cleanInput($input["meetingType"] ?? "");
$requirements = cleanInput($input["requirements"] ?? "");
$consent = ($input["consent"] ?? false) === true;

if (
    $fullName === "" ||
    $email === "" ||
    $phone === "" ||
    $productCategory === "" ||
    $appointmentDate === "" ||
    $appointmentTime === "" ||
    $meetingType === ""
) {
    sendResponse(false, "Please complete all required fields.", 422);
}
if (!$consent) {
    sendResponse(false, "Please provide consent before submitting your appointment request.", 422);
}
if (!isFormEmail($email)) {
    sendResponse(false, "Please provide a valid email address.", 422);
}
if (!preg_match('/^[0-9+\-\s()]{7,20}$/', $phone)) {
    sendResponse(false, "Please provide a valid contact number.", 422);
}

$businessTimezone = new DateTimeZone("Asia/Manila");
$date = preg_match('/^\d{4}-\d{2}-\d{2}$/D', $appointmentDate)
    ? DateTimeImmutable::createFromFormat("!Y-m-d", $appointmentDate, $businessTimezone)
    : false;
if (!$date || $date->format("Y-m-d") !== $appointmentDate) {
    sendResponse(false, "Invalid appointment date.", 422);
}
if ($date < new DateTimeImmutable("today", $businessTimezone)) {
    sendResponse(false, "Please select today or a future date.", 422);
}

$allowedCategories = [
    "Motor Vehicles",
    "Livelihood Equipment",
    "Furniture",
    "Technology and Security",
    "Printing Equipment and Supplies",
    "Solar Lighting",
    "Other Requirements"
];
if (!in_array($productCategory, $allowedCategories, true)) {
    sendResponse(false, "Invalid product category.", 422);
}

$allowedMeetingTypes = ["Office Visit", "Phone Call", "Online Meeting"];
if (!in_array($meetingType, $allowedMeetingTypes, true)) {
    sendResponse(false, "Invalid meeting method.", 422);
}

$allowedTimes = ["09:00 AM", "10:00 AM", "11:00 AM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM"];
if (!in_array($appointmentTime, $allowedTimes, true)) {
    sendResponse(false, "Invalid appointment time.", 422);
}

$emailBody = implode("\r\n", [
    "Name: $fullName",
    "Organization or agency: " . ($organization === "" ? "Not provided" : $organization),
    "Email: $email",
    "Contact number: $phone",
    "Product category: $productCategory",
    "Product or service: " . ($productName === "" ? "Not provided" : $productName),
    "Preferred date: " . $date->format("F j, Y"),
    "Preferred time: $appointmentTime (Philippine time)",
    "Preferred meeting method: $meetingType",
    "",
    "Additional requirements:",
    $requirements === "" ? "Not provided" : $requirements
]);

submitForm(
    "INSERT INTO appointment_requests (
        full_name, organization, email, phone, product_category, product_name,
        appointment_date, appointment_time, meeting_type, requirements, status
    ) VALUES (
        :full_name, :organization, :email, :phone, :product_category, :product_name,
        :appointment_date, :appointment_time, :meeting_type, :requirements, 'Pending'
    )",
    [
        ":full_name" => $fullName,
        ":organization" => $organization === "" ? null : $organization,
        ":email" => $email,
        ":phone" => $phone,
        ":product_category" => $productCategory,
        ":product_name" => $productName === "" ? null : $productName,
        ":appointment_date" => $appointmentDate,
        ":appointment_time" => $appointmentTime,
        ":meeting_type" => $meetingType,
        ":requirements" => $requirements === "" ? null : $requirements
    ],
    "THARWA website appointment request",
    $email,
    $emailBody,
    "Your appointment request has been sent. Our team will contact you to confirm the schedule."
);
