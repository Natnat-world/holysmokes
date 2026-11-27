<?php

if (PHP_SAPI !== "cli") {
    http_response_code(404);
    exit;
}

require_once __DIR__ . "/config.php";

try {
    runFormMailCommand(openFormMailConnection(), [
        CURLOPT_NOBODY => true,
        CURLOPT_CUSTOMREQUEST => "NOOP"
    ]);
    echo "SMTP sign-in verified." . PHP_EOL;
} catch (RuntimeException $error) {
    fwrite(STDERR, $error->getMessage() . PHP_EOL);
    exit(1);
}
