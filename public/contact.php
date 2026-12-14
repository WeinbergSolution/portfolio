<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

$siteEmail = 'Pascalgiercke@gmail.com';

function respond(int $status, bool $success): void
{
    http_response_code($status);
    echo json_encode(['success' => $success]);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, false);
}

$contentType = strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '', 2)[0]));
if ($contentType !== 'application/json') {
    respond(415, false);
}

$body = file_get_contents('php://input', false, null, 0, 40001);
if ($body === false || strlen($body) > 40000) {
    respond(413, false);
}
$data = json_decode($body, true);
if (json_last_error() !== JSON_ERROR_NONE) {
    respond(400, false);
}

if (!is_array($data) || ($data['privacy'] ?? false) !== true) {
    respond(422, false);
}

if (!empty($data['website'])) {
    respond(422, false);
}

$name = is_string($data['name'] ?? null) ? trim($data['name']) : '';
$email = is_string($data['email'] ?? null) ? trim($data['email']) : '';
$message = is_string($data['message'] ?? null) ? trim($data['message']) : '';

if ($name === '' || strlen($name) > 480 || $message === '' || strlen($message) > 16000
    || strlen($email) > 254 || strpbrk($email, "\r\n") !== false
    || filter_var($email, FILTER_VALIDATE_EMAIL) === false
) {
    respond(422, false);
}

$body = "Name: $name\r\nE-Mail: $email\r\n\r\n$message";
$headers = [
    'From' => 'Portfolio <no-reply@pascalweinberg.developerakademie.net>',
    'Reply-To' => $email,
    'MIME-Version' => '1.0',
    'Content-Type' => 'text/plain; charset=UTF-8',
    'Content-Transfer-Encoding' => 'quoted-printable',
];

$accepted = function_exists('mail') && @mail(
    $siteEmail,
    'Neue Nachricht vom Portfolio',
    quoted_printable_encode($body),
    $headers
);
respond($accepted ? 200 : 503, $accepted);

