@echo off
setlocal
cd /d "%~dp0" || exit /b 1

powershell.exe -NoProfile -Command ^
    "$ErrorActionPreference = 'Stop';" ^
    "$php = (Get-Command php.exe -CommandType Application -ErrorAction SilentlyContinue | Select-Object -First 1).Source;" ^
    "if (-not $php) { $php = 'C:\xampp\php\php.exe' };" ^
    "if (-not (Test-Path -LiteralPath $php -PathType Leaf)) { throw 'PHP was not found. Install XAMPP or add php.exe to PATH.' };" ^
    "if ('curl' -notin (& $php -m)) { throw 'Enable the PHP cURL extension to send email from the forms.' };" ^
    "if ([string]::IsNullOrWhiteSpace($env:THARWA_SMTP_PASSWORD)) {" ^
    "    $sender = if ($env:THARWA_SMTP_USERNAME) { $env:THARWA_SMTP_USERNAME } else { 'nathanielpadillo9@gmail.com' };" ^
    "    Write-Host ('Create a Gmail app password for ' + $sender + ' at https://myaccount.google.com/apppasswords');" ^
    "    $appPassword = Read-Host 'Paste the app password here. Your input is hidden' -AsSecureString;" ^
    "    try { $env:THARWA_SMTP_PASSWORD = [Net.NetworkCredential]::new('', $appPassword).Password } finally { $appPassword.Dispose() };" ^
    "    if (-not $env:THARWA_SMTP_PASSWORD) { throw 'Enter the Gmail app password to enable email delivery.' }" ^
    "};" ^
    "Write-Host 'Checking the email connection...';" ^
    "& $php -d display_errors=stderr api/check-mail.php;" ^
    "if ($LASTEXITCODE -ne 0) { throw 'Correct the email setup above and run Start THARWA.cmd again.' };" ^
    "Write-Host 'Open http://127.0.0.1:8000/ in your browser.';" ^
    "Write-Host 'Keep this window open while testing. Press Ctrl+C to stop the server.';" ^
    "& $php -d display_errors=0 -S 127.0.0.1:8000;" ^
    "if ($LASTEXITCODE -ne 0) { throw 'PHP could not run the local site on port 8000. Check the PHP output above.' }"
if errorlevel 1 pause
