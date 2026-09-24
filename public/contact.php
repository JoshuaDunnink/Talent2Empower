<?php
/**
 * Form handler for talent2empower.nl (Strato, PHP 8).
 *
 * Handles two kinds of posts:
 *  - the contact form on /contact/ (name, e-mail, audience, message, consent);
 *  - download requests for a lead magnet (name, e-mail, consent), identified by the hidden
 *    field "download" and listed in DOWNLOADS below.
 * Both are validated, sent as plain-text e-mail with PHP mail() and redirected to their
 * thank-you page. Nothing is stored on the server. No credentials live here: mail() uses
 * Strato's local mail transport. If mail() is disabled on the package, switch to Strato SMTP
 * (see README, "Contactformulier").
 */

declare(strict_types=1);

const MAIL_TO = 'info@talent2empower.nl';
// Strato only delivers mail whose sender is on the site's own domain.
const MAIL_FROM = 'info@talent2empower.nl';
const FORM_URL = '/contact/';
const THANKS_URL = '/contact/bedankt/';
// Humans need at least this many seconds to fill in a form; faster posts are bots.
const MIN_SECONDS = 3;

const AUDIENCES = [
    'ouders' => 'Ouder',
    'scholen' => 'School',
    'sport' => 'Sportvereniging',
    'watersport' => 'Watersportlessen',
    'fotografie' => 'Fotoshoot',
    'anders' => 'Anders',
];

// Lead magnets: form page, thank-you page (with the download link) and title for the mail.
const DOWNLOADS = [
    'checklist-ouders' => [
        'form' => '/checklist-ouders/',
        'thanks' => '/checklist-ouders/bedankt/',
        'title' => 'Checklist: signalen dat uw hoogbegaafde kind vastloopt',
    ],
];

function redirect(string $url): void
{
    header('Location: ' . $url, true, 303);
    exit;
}

/** @param array<string, string> $keep query parameters to carry back to the form */
function back_with_error(string $formUrl, string $code, array $keep = []): void
{
    $query = array_merge(['fout' => $code], $keep);
    redirect($formUrl . '?' . http_build_query($query) . '#formulier');
}

function field(string $name, int $maxLength): string
{
    $value = $_POST[$name] ?? '';
    if (!is_string($value)) {
        return '';
    }
    return mb_substr(trim($value), 0, $maxLength);
}

function send(string $subject, array $lines, string $replyTo): bool
{
    $encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
    $body = implode("\n", $lines);
    $headers = implode("\r\n", [
        'From: Talent2Empower website <' . MAIL_FROM . '>',
        'Reply-To: ' . $replyTo,
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
        'Content-Transfer-Encoding: 8bit',
    ]);
    return mail(MAIL_TO, $encodedSubject, $body, $headers, '-f' . MAIL_FROM);
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    redirect(FORM_URL);
}

$download = DOWNLOADS[field('download', 40)] ?? null;
$formUrl = $download['form'] ?? FORM_URL;
$thanksUrl = $download['thanks'] ?? THANKS_URL;

// Spam traps: the honeypot must stay empty and the form must not be sent instantly. Bots get
// the normal thank-you page so they learn nothing.
$honeypot = field('website', 200);
$startedAt = (int) field('t', 20);
if ($honeypot !== '' || ($startedAt > 0 && time() - $startedAt < MIN_SECONDS)) {
    redirect($thanksUrl);
}

$name = field('naam', 100);
$email = field('email', 200);
$consent = field('toestemming', 5) === 'ja';
$nameIsValid = $name !== '' && !preg_match('/[\r\n]/', $name);
$emailIsValid = filter_var($email, FILTER_VALIDATE_EMAIL) !== false;
$sentAt = date('d-m-Y H:i');

if ($download !== null) {
    if (!$nameIsValid || !$emailIsValid) {
        back_with_error($formUrl, 'velden');
    }
    if (!$consent) {
        back_with_error($formUrl, 'toestemming');
    }
    $ok = send("Download aangevraagd: {$download['title']}", [
        "Naam: {$name}",
        "E-mail: {$email}",
        "Download: {$download['title']}",
        '',
        '-- ',
        "Aangevraagd via talent2empower.nl{$formUrl} op {$sentAt}",
        'Akkoord met de privacyverklaring: ja',
    ], $email);
    // The download itself is on the thank-you page, so a failed notification mail must not
    // stop the visitor from getting it.
    redirect($thanksUrl);
}

$audience = field('voor', 20);
$message = field('bericht', 5000);
$keep = isset(AUDIENCES[$audience]) ? ['voor' => $audience] : [];
if (!$nameIsValid || !$emailIsValid || !isset(AUDIENCES[$audience]) || $message === '') {
    back_with_error($formUrl, 'velden', $keep);
}
if (!$consent) {
    back_with_error($formUrl, 'toestemming', $keep);
}

$label = AUDIENCES[$audience];
$ok = send("Nieuw bericht via de website ({$label})", [
    "Naam: {$name}",
    "E-mail: {$email}",
    "Onderwerp: {$label}",
    '',
    'Bericht:',
    $message,
    '',
    '-- ',
    "Verstuurd via talent2empower.nl/contact op {$sentAt}",
    'Akkoord met de privacyverklaring: ja',
], $email);

if (!$ok) {
    back_with_error($formUrl, 'verzenden', $keep);
}

redirect($thanksUrl);
