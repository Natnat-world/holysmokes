<?php

const THARWA_FORM_EMAIL = "nathanielpadillo9@gmail.com";

function formDatabase(): ?PDO
{
    $username = getenv("THARWA_DB_USER");
    $password = getenv("THARWA_DB_PASSWORD");

    if ($username === false && $password === false) {
        return null;
    }

    $serverName = strtolower($_SERVER["SERVER_NAME"] ?? "");
    $isLocal = in_array($serverName, ["localhost", "127.0.0.1", "::1"], true);
    if ($isLocal) {
        $username = $username === false ? "root" : $username;
        $password = $password === false ? "" : $password;
    }
    if ($username === false || $password === false) {
        throw new RuntimeException("Database credentials are incomplete.");
    }

    $host = getenv("THARWA_DB_HOST") ?: "localhost";
    $database = getenv("THARWA_DB_NAME") ?: "tharwa_database";

    return new PDO(
        "mysql:host=$host;dbname=$database;charset=utf8mb4",
        $username,
        $password,
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false
        ]
    );
}

function sendResponse($success, $message, $statusCode = 200)
{
    http_response_code($statusCode);
    header("Content-Type: application/json; charset=UTF-8");
    echo json_encode([
        "success" => $success,
        "message" => $message
    ]);
    exit;
}

function readFormInput(): array
{
    if (($_SERVER["REQUEST_METHOD"] ?? "") !== "POST") {
        header("Allow: POST");
        sendResponse(false, "Invalid request method.", 405);
    }

    $contentType = strtolower(trim(explode(";", $_SERVER["CONTENT_TYPE"] ?? "", 2)[0]));
    if ($contentType !== "application/json") {
        sendResponse(false, "Please submit this form from the website with JavaScript enabled.", 415);
    }

    $input = json_decode(file_get_contents("php://input"), true);
    if (!is_array($input)) {
        sendResponse(false, "Invalid request data.", 400);
    }
    return $input;
}

function cleanInput($value): string
{
    return is_string($value) ? trim($value) : "";
}

function isFormEmail(string $email): bool
{
    return filter_var($email, FILTER_VALIDATE_EMAIL) !== false
        && !preg_match('/[\x00-\x1F\x7F]/', $email);
}

function openFormMailConnection(): CurlHandle
{
    $sender = getenv("THARWA_SMTP_USERNAME") ?: THARWA_FORM_EMAIL;
    $password = getenv("THARWA_SMTP_PASSWORD");
    $smtpUrl = getenv("THARWA_SMTP_URL") ?: "smtps://smtp.gmail.com:465";

    if ($password !== false && strcasecmp((string) parse_url($smtpUrl, PHP_URL_HOST), "smtp.gmail.com") === 0) {
        $password = preg_replace('/\s+/', "", $password);
    }
    if (!function_exists("curl_init") || !preg_match('~^smtps?://~i', $smtpUrl)) {
        throw new RuntimeException("SMTP requires the PHP cURL extension and an SMTP URL.");
    }
    if ($password === false || $password === "" || !isFormEmail($sender)) {
        throw new RuntimeException("Set THARWA_SMTP_PASSWORD and use a valid Gmail address for the SMTP username.");
    }

    $smtp = curl_init($smtpUrl);
    if ($smtp === false || !curl_setopt_array($smtp, [
        CURLOPT_USERNAME => $sender,
        CURLOPT_PASSWORD => $password,
        CURLOPT_USE_SSL => CURLUSESSL_ALL,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CONNECTTIMEOUT => 5,
        CURLOPT_TIMEOUT => 15
    ])) {
        throw new RuntimeException("Could not configure the SMTP connection.");
    }
    return $smtp;
}

function runFormMailCommand(CurlHandle $smtp, array $options): void
{
    if (!curl_setopt_array($smtp, $options)) {
        throw new RuntimeException("Could not configure the SMTP request.");
    }

    $result = curl_exec($smtp);
    $response = curl_getinfo($smtp, CURLINFO_RESPONSE_CODE);
    if ($result === false || $response < 200 || $response >= 300) {
        $code = curl_errno($smtp);
        $reason = match ($code) {
            CURLE_COULDNT_RESOLVE_HOST => "The SMTP hostname could not be resolved.",
            CURLE_COULDNT_CONNECT, CURLE_OPERATION_TIMEDOUT => "The SMTP server could not be reached. Check the network and SMTP port.",
            CURLE_SSL_CONNECT_ERROR, CURLE_SSL_CACERT, CURLE_SSL_CACERT_BADFILE => "The secure SMTP connection failed. Check the server certificate and PHP's CA bundle.",
            67 => "SMTP sign-in was rejected. Check the Gmail address and app password.", // CURLE_LOGIN_DENIED is missing in some PHP builds.
            default => "The SMTP server did not accept the request."
        };
        throw new RuntimeException("$reason (cURL $code, SMTP $response)");
    }
}

function sendFormEmail(string $subject, string $replyTo, string $body): void
{
    $smtp = openFormMailConnection();
    $sender = getenv("THARWA_SMTP_USERNAME") ?: THARWA_FORM_EMAIL;
    $senderDomain = substr(strrchr($sender, "@"), 1);
    $messageId = bin2hex(random_bytes(16)) . "@" . $senderDomain;
    $lineBreak = "\r\n";
    $message = implode($lineBreak, [
        "Date: " . gmdate(DATE_RFC2822),
        "From: THARWA TRADING OPC Website <$sender>",
        "To: <" . THARWA_FORM_EMAIL . ">",
        "Reply-To: <$replyTo>",
        "Subject: $subject",
        "Message-ID: <$messageId>",
        "MIME-Version: 1.0",
        "Content-Type: text/plain; charset=UTF-8",
        "Content-Transfer-Encoding: base64",
        "",
        chunk_split(base64_encode($body), 76, $lineBreak)
    ]);

    $offset = 0;
    runFormMailCommand($smtp, [
        CURLOPT_MAIL_FROM => $sender,
        CURLOPT_MAIL_RCPT => [THARWA_FORM_EMAIL],
        CURLOPT_UPLOAD => true,
        CURLOPT_INFILESIZE => strlen($message),
        CURLOPT_READFUNCTION => static function ($handle, $stream, int $length) use ($message, &$offset): string {
            $chunk = substr($message, $offset, $length);
            $offset += strlen($chunk);
            return $chunk;
        }
    ]);
}

function submitForm(
    string $sql,
    array $parameters,
    string $subject,
    string $replyTo,
    string $emailBody,
    string $confirmation
): void {
    $database = null;
    $emailAccepted = false;

    try {
        $database = formDatabase();
        if ($database !== null) {
            $database->beginTransaction();
            $database->prepare($sql)->execute($parameters);
        }

        sendFormEmail($subject, $replyTo, $emailBody);
        $emailAccepted = true;

        if ($database !== null) {
            $database->commit();
        }
    } catch (RuntimeException $error) {
        if ($database !== null && $database->inTransaction()) {
            try {
                $database->rollBack();
            } catch (PDOException $rollbackError) {
                error_log("Form database rollback failed (SQLSTATE " . $rollbackError->getCode() . ").");
            }
        }
        $detail = $error instanceof PDOException
            ? "Database error (SQLSTATE " . $error->getCode() . ")."
            : $error->getMessage();
        error_log("THARWA form submission: " . $detail);

        // Once SMTP accepts the request, asking the visitor to retry can send a duplicate.
        if (!$emailAccepted) {
            sendResponse(
                false,
                "We couldn't send your submission. Please try again or use the contact details on this page.",
                503
            );
        }
    }

    sendResponse(true, $confirmation);
}
