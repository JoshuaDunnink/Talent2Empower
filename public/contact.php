<?php
/**
 * Contact form handler for talent2empower.nl (Strato, PHP 8).
 *
 * Validates the POST from /contact/, sends it as plain-text e-mail with PHP mail() and
 * redirects to the thank-you page. Nothing is stored on the server. No credentials live here:
 * mail() uses Strato's local mail transport. If mail() is disabled on the package, switch to
 * Strato SMTP (see README, "Contactformulier").
 */

declare(strict_types=1);

const MAIL_TO = 'info@talent2empower.nl';
// Strato only delivers mail whose sender is on the site's own domain.
const MAIL_FROM = 'info@talent2empower.nl';
const FORM_URL = '/contact/';
const THANKS_URL = '/contact/bedankt/';
// Humans need at least this many seconds to fill in the form; faster posts are bots.
const MIN_SECONDS = 3;

const AUDIENCES = [
    'ouders' => 'Ouder',
    'scholen' => 'School',
    'sport' => 'Sportvereniging',
    'anders' => 'Anders',
];

function redirect(string $url): void
{
    header('Location: ' . $url, true, 303);
    exit;
}

function back_with_error(string $code, string $audience): void
{
    $query = ['fout' => $code];
    if (isset(AUDIENCES[$audience])) {
        $query['voor'] = $audience;
    }
    redirect(FORM_URL . '?' . http_build_query($query) . '#formulier');
}

function field(string $name, int $maxLength): string
{
    $value = $_POST[$name] ?? '';
    if (!is_string($value)) {
        return '';
    }
    return mb_substr(trim($value), 0, $maxLength);
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    redirect(FORM_URL);
}

// Spam traps: the honeypot must stay empty and the form must not be sent instantly. Bots get
// the normal thank-you page so they learn nothing.
$honeypot = field('website', 200);
$startedAt = (int) field('t', 20);
if ($honeypot !== '' || ($startedAt > 0 && time() - $startedAt < MIN_SECONDS)) {
    redirect(THANKS_URL);
}

$name = field('naam', 100);
$email = field('email', 200);
$audience = field('voor', 20);
$message = field('bericht', 5000);
$consent = field('toestemming', 5) === 'ja';

$nameIsValid = $name !== '' && !preg_match('/[\r\n]/', $name);
$emailIsValid = filter_var($email, FILTER_VALIDATE_EMAIL) !== false;
if (!$nameIsValid || !$emailIsValid || !isset(AUDIENCES[$audience]) || $message === '') {
    back_with_error('velden', $audience);
}
if (!$consent) {
    back_with_error('toestemming', $audience);
}

$label = AUDIENCES[$audience];
$subject = '=?UTF-8?B?' . base64_encode("Nieuw bericht via de website ({$label})") . '?=';
$body = implode("\n", [
    "Naam: {$name}",
    "E-mail: {$email}",
    "Onderwerp: {$label}",
    '',
    'Bericht:',
    $message,
    '',
    '-- ',
    'Verstuurd via talent2empower.nl/contact op ' . date('d-m-Y H:i'),
    'Akkoord met de privacyverklaring: ja',
]);
$headers = implode("\r\n", [
    'From: Talent2Empower website <' . MAIL_FROM . '>',
    'Reply-To: ' . $email,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
]);

if (!mail(MAIL_TO, $subject, $body, $headers, '-f' . MAIL_FROM)) {
    back_with_error('verzenden', $audience);
}

redirect(THANKS_URL);
