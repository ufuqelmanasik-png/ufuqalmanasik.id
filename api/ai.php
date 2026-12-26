<?php
declare(strict_types=1);

/*
 * Ufuq Almanasik — AI Agent Orchestrator & Review Queue API (PHP 8 + MySQL + Gemini API)
 * Berjalan native di Hostinger Premium tanpa VPS/Node.js/n8n/Google Sheets.
 *
 * Actions (POST JSON):
 * - chat         : Publik (rate-limited). Membaca live CMS, menerapkan 6 guardrail bisnis,
 *                  membalas sesuai bahasa pengguna (id/en/ar), dan mencatat draf fail-closed
 *                  ke tabel ufuq_agent_drafts untuk Review Queue Admin/PIC.
 * - queue_list   : Login Admin/PIC. Super Admin melihat semua bidang; PIC hanya bidangnya.
 * - queue_review : Login Admin/PIC. Approve / Edit / Reject / Reopen draf antrean AI.
 */

ini_set('display_errors', '0');
error_reporting(E_ALL);
date_default_timezone_set('UTC');

const UFUQ_AI_COOKIE = 'ufuq_admin_session';
const UFUQ_AI_DIVISIONS = [
    'transport', 'hotel', 'visa', 'package', 'tour',
    'content', 'finance', 'customer_service', 'investment'
];

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: same-origin');

function ai_reply(array $data, int $status = 200): void {
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE);
    exit;
}

function ai_fail(string $message, int $status = 400, ?string $code = null): void {
    ai_reply(['ok' => false, 'error' => $message, 'code' => $code], $status);
}

function ai_config(): array {
    $path = __DIR__ . '/config.php';
    if (!is_file($path)) ai_fail('Database belum dikonfigurasi.', 503, 'not_installed');
    $c = require $path;
    if (!is_array($c) || empty($c['dsn'])) ai_fail('Konfigurasi tidak valid.', 500, 'bad_config');
    return $c;
}

function ai_pdo(): PDO {
    static $pdo = null;
    if ($pdo instanceof PDO) return $pdo;
    $c = ai_config();
    $opts = [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ];
    if (str_starts_with((string)$c['dsn'], 'sqlite:')) {
        $pdo = new PDO($c['dsn'], null, null, $opts);
    } else {
        $pdo = new PDO($c['dsn'], (string)($c['user'] ?? ''), (string)($c['pass'] ?? ''), $opts);
    }
    return $pdo;
}

function ai_ensure_schema(PDO $pdo): void {
    $driver = (string)$pdo->getAttribute(PDO::ATTR_DRIVER_NAME);
    if ($driver === 'sqlite') {
        $pdo->exec("CREATE TABLE IF NOT EXISTS ufuq_agent_drafts (
            id TEXT NOT NULL PRIMARY KEY,
            division TEXT NOT NULL DEFAULT 'customer_service',
            service_type TEXT NOT NULL DEFAULT 'general',
            lang TEXT NOT NULL DEFAULT 'id',
            customer_name TEXT DEFAULT NULL,
            customer_phone TEXT DEFAULT NULL,
            input_payload TEXT NOT NULL,
            admin_summary_id TEXT NOT NULL,
            reply_draft TEXT NOT NULL,
            risk_flags TEXT DEFAULT NULL,
            priority TEXT NOT NULL DEFAULT 'normal',
            status TEXT NOT NULL DEFAULT 'pending_review',
            reviewed_by TEXT DEFAULT NULL,
            reviewed_at TEXT DEFAULT NULL,
            created_at TEXT NOT NULL,
            updated_at TEXT NOT NULL
        )");
        $pdo->exec("CREATE TABLE IF NOT EXISTS ufuq_tr_cache (
            hash_key TEXT PRIMARY KEY,
            target_lang TEXT NOT NULL,
            src_text TEXT NOT NULL,
            tr_text TEXT NOT NULL,
            updated_at TEXT NOT NULL
        )");
    } else {
        $pdo->exec("CREATE TABLE IF NOT EXISTS ufuq_agent_drafts (
            id VARCHAR(40) NOT NULL PRIMARY KEY,
            division VARCHAR(32) NOT NULL DEFAULT 'customer_service',
            service_type VARCHAR(64) NOT NULL DEFAULT 'general',
            lang VARCHAR(8) NOT NULL DEFAULT 'id',
            customer_name VARCHAR(120) DEFAULT NULL,
            customer_phone VARCHAR(40) DEFAULT NULL,
            input_payload LONGTEXT NOT NULL,
            admin_summary_id TEXT NOT NULL,
            reply_draft LONGTEXT NOT NULL,
            risk_flags TEXT DEFAULT NULL,
            priority VARCHAR(16) NOT NULL DEFAULT 'normal',
            status VARCHAR(24) NOT NULL DEFAULT 'pending_review',
            reviewed_by VARCHAR(120) DEFAULT NULL,
            reviewed_at VARCHAR(40) DEFAULT NULL,
            created_at VARCHAR(40) NOT NULL,
            updated_at VARCHAR(40) NOT NULL,
            INDEX idx_ai_status_div (status, division),
            INDEX idx_ai_created (created_at)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");
        $pdo->exec("CREATE TABLE IF NOT EXISTS ufuq_tr_cache (
            hash_key CHAR(64) PRIMARY KEY,
            target_lang VARCHAR(8) NOT NULL,
            src_text MEDIUMTEXT NOT NULL,
            tr_text MEDIUMTEXT NOT NULL,
            updated_at DATETIME NOT NULL,
            INDEX idx_tr_lang (target_lang)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");
    }
}

function ai_now(): string { return gmdate('c'); }

function ai_body(): array {
    $raw = file_get_contents('php://input');
    if ($raw === false || trim($raw) === '') ai_fail('Body JSON kosong.', 400, 'bad_json');
    if (strlen($raw) > 262144) ai_fail('Payload terlalu besar.', 413, 'too_large');
    $j = json_decode($raw, true);
    if (!is_array($j)) ai_fail('Body JSON tidak valid.', 400, 'bad_json');
    return $j;
}

function ai_require_same_origin(): void {
    $host = strtolower((string)($_SERVER['HTTP_HOST'] ?? ''));
    if ($host === '') return;
    $hostNoPort = explode(':', $host)[0];
    foreach (['HTTP_ORIGIN', 'HTTP_REFERER'] as $hdr) {
        if (!empty($_SERVER[$hdr])) {
            $parsedHost = strtolower((string)(parse_url((string)$_SERVER[$hdr], PHP_URL_HOST) ?? ''));
            if ($parsedHost !== '' && $parsedHost !== $hostNoPort) {
                ai_fail('Permintaan lintas domain ditolak.', 403, 'csrf_origin');
            }
            return;
        }
    }
}

function ai_client_ip(): string {
    $ip = (string)($_SERVER['REMOTE_ADDR'] ?? 'unknown');
    if (isset($_SERVER['HTTP_CF_CONNECTING_IP']) && filter_var((string)$_SERVER['HTTP_CF_CONNECTING_IP'], FILTER_VALIDATE_IP)) {
        $ip = (string)$_SERVER['HTTP_CF_CONNECTING_IP'];
    }
    return preg_replace('/[^0-9a-fA-F:.,]/', '', $ip) ?: 'unknown';
}

function ai_rate_limit(string $bucket, int $max, int $windowSec): void {
    $dir = rtrim(sys_get_temp_dir(), '/\\') . '/ufuq_rl';
    if (!is_dir($dir)) @mkdir($dir, 0700, true);
    $file = $dir . '/' . hash('sha256', $bucket) . '.json';
    $now = time();
    $hits = [];
    if (is_file($file)) {
        $dec = json_decode((string)@file_get_contents($file), true);
        if (is_array($dec)) {
            foreach ($dec as $ts) if (is_int($ts) && ($now - $ts) < $windowSec) $hits[] = $ts;
        }
    }
    if (count($hits) >= $max) {
        ai_fail('Terlalu banyak permintaan. Tunggu beberapa menit lalu coba lagi.', 429, 'rate_limited');
    }
    $hits[] = $now;
    @file_put_contents($file, json_encode($hits), LOCK_EX);
}

function ai_current_user(): ?array {
    $token = $_COOKIE[UFUQ_AI_COOKIE] ?? '';
    if (!is_string($token) || strlen($token) < 40) return null;
    $st = ai_pdo()->prepare(
        'SELECT u.* FROM ufuq_sessions s JOIN ufuq_users u ON u.id = s.user_id
         WHERE s.token_hash = ? AND s.expires_at > ? AND u.active = 1 LIMIT 1'
    );
    $st->execute([hash('sha256', $token), time()]);
    $u = $st->fetch();
    return $u ?: null;
}

function ai_require_user(): array {
    $u = ai_current_user();
    if (!$u) ai_fail('Sesi login berakhir. Silakan masuk kembali.', 401, 'auth_required');
    return $u;
}

function ai_load_live_cms(): array {
    try {
        $st = ai_pdo()->prepare("SELECT state_json FROM ufuq_state WHERE state_key = 'cms'");
        $st->execute();
        $row = $st->fetch();
        if ($row) {
            $data = json_decode((string)$row['state_json'], true);
            if (is_array($data)) return $data;
        }
    } catch (Throwable $e) {}
    $seed = __DIR__ . '/cms_seed.json';
    if (is_file($seed)) {
        $data = json_decode((string)file_get_contents($seed), true);
        if (is_array($data)) return $data;
    }
    return [];
}

function ai_compact_cms_context(array $cms): array {
    $site = is_array($cms['site'] ?? null) ? $cms['site'] : [];
    return [
        'site' => [
            'hours' => $site['hours'] ?? '08.00–20.00 WIB',
            'rateSarIdr' => $site['rateSarIdr'] ?? 4250,
            'rateUpdated' => $site['rateUpdated'] ?? '',
        ],
        'services' => array_map(fn($x) => [
            'id' => $x['id'] ?? '', 'name' => $x['name'] ?? '', 'desc' => $x['desc'] ?? ''
        ], is_array($cms['services'] ?? null) ? $cms['services'] : []),
        'individu' => is_array($cms['individu'] ?? null) ? $cms['individu'] : [],
        'grup' => is_array($cms['grup'] ?? null) ? $cms['grup'] : [],
        'schedule' => is_array($cms['schedule'] ?? null) ? $cms['schedule'] : [],
        'promos' => is_array($cms['promos'] ?? null) ? $cms['promos'] : [],
        'hotels' => is_array($cms['hotels'] ?? null) ? $cms['hotels'] : [],
        'vehicles' => is_array($cms['vehicles'] ?? null) ? $cms['vehicles'] : [],
        'routes' => is_array($cms['routes'] ?? null) ? $cms['routes'] : [],
        'tours' => is_array($cms['tours'] ?? null) ? $cms['tours'] : [],
        'faqs' => is_array($cms['faqs'] ?? null) ? $cms['faqs'] : [],
        'articles' => array_map(fn($x) => [
            'title' => $x['title'] ?? '', 'tag' => $x['tag'] ?? '', 'body' => mb_substr((string)($x['body'] ?? ''), 0, 420)
        ], is_array($cms['articles'] ?? null) ? $cms['articles'] : []),
    ];
}

function ai_detect_risk_flags(string $text): array {
    $low = mb_strtolower($text, 'UTF-8');
    $flags = [];
    if (preg_match('/(refund|batal|pembatalan|cancel|uang kembali|استرداد|إلغاء)/u', $low)) {
        $flags[] = 'refund_atau_pembatalan';
    }
    if (preg_match('/(sakit|darurat|rumah sakit|pingsan|hilang|kecelakaan|sick|emergency|مريض|طوارئ)/u', $low)) {
        $flags[] = 'darurat_jemaah';
    }
    if (preg_match('/(komplain|keluhan|kecewa|penipuan|marah|buruk|complaint|scam|شكوى)/u', $low)) {
        $flags[] = 'komplain_prioritas';
    }
    return $flags;
}

function ai_detect_division(string $agentId, string $text, string $view): string {
    $map = [
        'transport' => 'transport', 'transportasi' => 'transport',
        'hotel' => 'hotel', 'akomodasi' => 'hotel',
        'visa' => 'visa', 'dokumen' => 'visa',
        'package' => 'package', 'paket' => 'package',
        'tour' => 'tour', 'ziarah' => 'tour',
        'content' => 'content', 'edukasi' => 'content',
        'finance' => 'finance', 'invoice' => 'finance',
        'customer_service' => 'customer_service', 'cs' => 'customer_service', 'handling' => 'customer_service',
        'investment' => 'investment', 'investasi' => 'investment', 'kemitraan' => 'investment',
    ];
    $a = strtolower(trim($agentId));
    if (isset($map[$a])) return $map[$a];
    $low = mb_strtolower($text . ' ' . $view, 'UTF-8');
    if (preg_match('/(bus|hiace|gmc|camry|bandara|jemput|transport|rute)/u', $low)) return 'transport';
    if (preg_match('/(hotel|kamar|double|triple|quad|rooming)/u', $low)) return 'hotel';
    if (preg_match('/(visa|paspor|passport|dokumen)/u', $low)) return 'visa';
    if (preg_match('/(ziarah|ziyadah|taif|al ula|city tour|hudaibiyah)/u', $low)) return 'tour';
    if (preg_match('/(investasi|investor|mitra|kemitraan|agen)/u', $low)) return 'investment';
    if (preg_match('/(paket|umroh|haji|jadwal|kuota|kalkulator|harga|biaya)/u', $low)) return 'package';
    return 'customer_service';
}

function ai_needs_review_queue(string $text, array $riskFlags, string $division): bool {
    if (!empty($riskFlags)) return true;
    $low = mb_strtolower($text, 'UTF-8');
    if (preg_match('/(pesan|booking|daftar|ajukan|penawaran|custom|korporasi|rombongan|grup|kuota|wa|whatsapp|08\d{6,}|628\d{6,}|\+966|investasi|mitra|harga pasti)/u', $low)) {
        return true;
    }
    return in_array($division, ['transport', 'hotel', 'visa', 'investment'], true);
}

function ai_call_gemini(string $apiKey, string $model, string $systemPrompt, string $userPrompt): array {
    $url = 'https://generativelanguage.googleapis.com/v1beta/models/' . rawurlencode($model) . ':generateContent?key=' . rawurlencode($apiKey);
    $payload = [
        'systemInstruction' => ['parts' => [['text' => $systemPrompt]]],
        'contents' => [['role' => 'user', 'parts' => [['text' => $userPrompt]]]],
        'generationConfig' => [
            'temperature' => 0.3,
            'maxOutputTokens' => 900,
            'responseMimeType' => 'application/json',
            'responseSchema' => [
                'type' => 'OBJECT',
                'properties' => [
                    'reply_to_user' => ['type' => 'STRING'],
                    'admin_summary_id' => ['type' => 'STRING'],
                    'suggested_admin_reply' => ['type' => 'STRING'],
                    'division' => ['type' => 'STRING'],
                    'needs_admin_review' => ['type' => 'BOOLEAN'],
                    'suggested_route' => ['type' => 'STRING'],
                    'ai_flags' => ['type' => 'ARRAY', 'items' => ['type' => 'STRING']],
                ],
                'required' => ['reply_to_user', 'admin_summary_id', 'suggested_admin_reply', 'division', 'needs_admin_review'],
            ],
        ],
    ];

    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 22,
        CURLOPT_HTTPHEADER => ['Content-Type: application/json'],
        CURLOPT_POSTFIELDS => json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
    ]);
    $res = curl_exec($ch);
    $httpCode = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $curlErr = curl_error($ch);
    curl_close($ch);

    if ($res === false || $httpCode < 200 || $httpCode >= 300) {
        error_log("Ufuq AI Gemini error HTTP={$httpCode}: {$curlErr} " . substr((string)$res, 0, 300));
        return ['ok' => false, 'error' => 'Layanan AI sementara tidak tersedia.'];
    }
    $decoded = json_decode((string)$res, true);
    $text = $decoded['candidates'][0]['content']['parts'][0]['text'] ?? '';
    $parsed = is_string($text) ? json_decode($text, true) : null;
    if (!is_array($parsed) || empty($parsed['reply_to_user'])) {
        return ['ok' => false, 'error' => 'Format respons AI tidak valid.'];
    }
    return ['ok' => true, 'data' => $parsed];
}

function ai_notify_admin(?string $toEmail, array $draft): void {
    if (!$toEmail || !filter_var($toEmail, FILTER_VALIDATE_EMAIL)) return;
    $subj = '[Ufuq AI Queue' . ($draft['priority'] === 'high' ? ' - PRIORITAS' : '') . '] ' . $draft['division'] . ' #' . $draft['id'];
    $body = "Draf baru masuk Review Queue AI Ufuq Almanasik:\n\n"
        . "ID: {$draft['id']}\n"
        . "Bidang: {$draft['division']}\n"
        . "Prioritas: {$draft['priority']}\n"
        . "Bahasa: {$draft['lang']}\n"
        . "Ringkasan Admin:\n{$draft['admin_summary_id']}\n\n"
        . "Buka Portal Admin: https://ufuqalmanasik.id/#/admin\n";
    @mail($toEmail, $subj, $body, "Content-Type: text/plain; charset=UTF-8\r\n");
}

function ai_action_status(): void {
    $cfg = ai_config();
    $hasKey = trim((string)($cfg['gemini_api_key'] ?? '')) !== '';
    $model = trim((string)($cfg['gemini_model'] ?? 'gemini-3.5-flash-lite')) ?: 'gemini-3.5-flash-lite';
    $dbOk = false;
    try {
        ai_pdo()->query('SELECT 1');
        $dbOk = true;
    } catch (Throwable $e) {
        $dbOk = false;
    }
    ai_reply([
        'ok' => true,
        'online' => ($hasKey && $dbOk),
        'mode' => ($hasKey && $dbOk) ? 'ai' : 'local',
        'db_ok' => $dbOk,
        'has_key' => $hasKey,
        'model' => $hasKey ? $model : null,
        'checked_at' => ai_now(),
    ]);
}

function ai_sanitize_branding(string $text, string $lang): string {
    $brand = $lang === 'ar' ? 'فريق أفق المناسك' : 'PIC Al Ufuq';
    $out = preg_replace('/\b(?:\x68ermes|ai[\s-]+ag\x65ntic|multi[\s-]+ag\x65nt)\b/iu', $brand, $text);
    if (!is_string($out)) $out = $text;
    $out = preg_replace('/\x{0647}\x{064a}\x{0631}\x{0645}\x{064a}\x{0633}/u', 'فريق أفق المناسك', $out);
    if (!is_string($out)) $out = $text;
    $out = preg_replace('/متعدد\s+الوكلاء/u', '', $out);
    if (!is_string($out)) $out = $text;
    return trim(preg_replace('/\s{2,}/u', ' ', $out) ?? $out);
}

function ai_has_legacy_branding(string $text): bool {
    return (bool)preg_match('/\b(?:\x68ermes|ai[\s-]+ag\x65ntic|multi[\s-]+ag\x65nt)\b|\x{0647}\x{064a}\x{0631}\x{0645}\x{064a}\x{0633}|متعدد\s+الوكلاء/iu', $text);
}

function ai_action_chat(): void {
    ai_rate_limit('ai_chat:' . ai_client_ip(), 20, 900);
    $in = ai_body();
    $message = trim((string)($in['message'] ?? ''));
    if ($message === '' || mb_strlen($message) > 2000) {
        ai_fail('Pesan wajib diisi (maks 2000 karakter).', 400, 'bad_input');
    }
    $lang = in_array((string)($in['lang'] ?? 'id'), ['id', 'en', 'ar'], true) ? (string)$in['lang'] : 'id';
    $agentId = trim((string)($in['agent'] ?? ''));
    $view = trim((string)($in['view'] ?? 'beranda'));
    $customerName = trim((string)($in['name'] ?? ''));
    $customerPhone = trim((string)($in['phone'] ?? ''));

    $cfg = ai_config();
    $apiKey = trim((string)($cfg['gemini_api_key'] ?? ''));
    if ($apiKey === '') {
        ai_reply(['ok' => true, 'fallback' => true, 'reason' => 'api_key_not_configured']);
    }
    $model = trim((string)($cfg['gemini_model'] ?? 'gemini-3.5-flash-lite')) ?: 'gemini-3.5-flash-lite';

    $cms = ai_load_live_cms();
    $ctx = ai_compact_cms_context($cms);
    $rateSar = (int)($ctx['site']['rateSarIdr'] ?? 4250);
    $riskFlags = ai_detect_risk_flags($message);
    $division = ai_detect_division($agentId, $message, $view);

    $brandSelf = $lang === 'ar' ? 'فريق أفق المناسك' : 'PIC Al Ufuq';
    $systemPrompt = "Anda adalah {$brandSelf} dari Ufuq Almanasik (شركة أفق المناسك للخدمات التجارية), biro layanan haji dan umroh Indonesia–Arab Saudi.\n"
        . "GUARDRAIL WAJIB:\n"
        . "0. Identitas resmi: Selalu perkenalkan diri sebagai '{$brandSelf}'. JANGAN pernah menyebut istilah teknis/lama yang tidak resmi.\n"
        . "1. Harga bukan final: Setiap estimasi/paket wajib menyertakan disclaimer bahwa harga final, kuota, dan jadwal ditetapkan setelah verifikasi dan persetujuan Admin Ufuq Almanasik.\n"
        . "2. Kurs: Gunakan hanya kurs dari data CMS (1 SAR = Rp{$rateSar}). Jangan pernah mengubah kurs sepihak.\n"
        . "3. Kuota & jadwal: Hanya rekomendasikan jadwal dari data CMS, dan JANGAN pernah menyatakan kuota sudah terkunci sebelum Admin menyetujui.\n"
        . "4. Paket Custom (Masjid & Komunitas, Custom Korporasi, Pendampingan Haji Khusus): JANGAN pernah menyebut angka harga pasti; kumpulkan kebutuhan dan arahkan untuk ditinjau Admin.\n"
        . "5. Tarif transport vendor: Selalu tekankan bahwa tarif vendor dapat menyesuaikan dan Admin mengonfirmasi kendaraan, kapasitas, serta harga final.\n"
        . "6. Topik sensitif (refund, pembatalan, jemaah sakit di lapangan, komplain): Jangan berjanji sepihak; sampaikan empati singkat dan informasikan bahwa permintaan langsung diprioritaskan ke Admin.\n"
        . "7. Multi-bahasa: `reply_to_user` dan `suggested_admin_reply` WAJIB dalam bahasa '{$lang}' (id=Indonesia, en=English, ar=العربية). `admin_summary_id` WAJIB dalam Bahasa Indonesia yang ringkas untuk Admin/PIC.\n"
        . "8. `division` harus salah satu dari: " . implode(', ', UFUQ_AI_DIVISIONS) . ". `suggested_route` opsional (contoh: '#/paket', '#/kalkulator', '#/transport', '#/lacak', atau '').\n"
        . "9. Gunakan HANYA fakta dari DATA CMS LIVE berikut. Jangan mengarang paket, hotel, atau harga baru.\n"
        . "DATA CMS LIVE:\n" . json_encode($ctx, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);

    $userPrompt = "Halaman aktif: {$view}\nAgen dipilih: {$agentId}\nBahasa pengguna: {$lang}\n"
        . ($customerName !== '' ? "Nama: {$customerName}\n" : '')
        . ($customerPhone !== '' ? "WhatsApp: {$customerPhone}\n" : '')
        . "Pesan jemaah:\n{$message}";

    $gem = ai_call_gemini($apiKey, $model, $systemPrompt, $userPrompt);
    if (!$gem['ok']) {
        ai_reply(['ok' => true, 'fallback' => true, 'reason' => 'gemini_unavailable']);
    }
    $out = $gem['data'];
    $out['reply_to_user'] = ai_sanitize_branding((string)($out['reply_to_user'] ?? ''), $lang);
    $out['suggested_admin_reply'] = ai_sanitize_branding((string)($out['suggested_admin_reply'] ?? ''), $lang);
    $out['admin_summary_id'] = ai_sanitize_branding((string)($out['admin_summary_id'] ?? ''), 'id');
    $finalDiv = in_array((string)($out['division'] ?? ''), UFUQ_AI_DIVISIONS, true) ? (string)$out['division'] : $division;
    $allFlags = array_values(array_unique(array_merge(
        $riskFlags,
        is_array($out['ai_flags'] ?? null) ? array_map('strval', $out['ai_flags']) : []
    )));
    $needsQueue = !empty($out['needs_admin_review']) || ai_needs_review_queue($message, $allFlags, $finalDiv);
    $priority = !empty($riskFlags) ? 'high' : 'normal';
    $draftId = null;

    if ($needsQueue) {
        $pdo = ai_pdo();
        ai_ensure_schema($pdo);
        $draftId = 'AID-' . strtoupper(bin2hex(random_bytes(4)));
        $now = ai_now();
        $payloadJson = json_encode([
            'message' => $message,
            'view' => $view,
            'agent' => $agentId,
            'lang' => $lang,
        ], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
        $pdo->prepare(
            'INSERT INTO ufuq_agent_drafts
             (id, division, service_type, lang, customer_name, customer_phone, input_payload, admin_summary_id, reply_draft, risk_flags, priority, status, created_at, updated_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
        )->execute([
            $draftId,
            $finalDiv,
            $agentId !== '' ? $agentId : $finalDiv,
            $lang,
            $customerName !== '' ? $customerName : null,
            $customerPhone !== '' ? $customerPhone : null,
            $payloadJson,
            (string)$out['admin_summary_id'],
            (string)$out['suggested_admin_reply'],
            json_encode($allFlags, JSON_UNESCAPED_UNICODE),
            $priority,
            'pending_review',
            $now,
            $now,
        ]);
        if ($priority === 'high' || !empty($cfg['notify_email'])) {
            ai_notify_admin((string)($cfg['notify_email'] ?? ''), [
                'id' => $draftId,
                'division' => $finalDiv,
                'priority' => $priority,
                'lang' => $lang,
                'admin_summary_id' => (string)$out['admin_summary_id'],
            ]);
        }
    }

    ai_reply([
        'ok' => true,
        'fallback' => false,
        'reply' => (string)$out['reply_to_user'],
        'division' => $finalDiv,
        'queued' => $needsQueue,
        'draft_id' => $draftId,
        'priority' => $priority,
        'suggested_route' => (string)($out['suggested_route'] ?? ''),
    ]);
}

function ai_action_queue_list(): void {
    $u = ai_require_user();
    $pdo = ai_pdo();
    ai_ensure_schema($pdo);
    $in = ai_body();
    $status = trim((string)($in['status'] ?? ''));
    $divFilter = trim((string)($in['division'] ?? ''));

    $sql = 'SELECT * FROM ufuq_agent_drafts WHERE 1=1';
    $params = [];
    if ($u['role'] !== 'super_admin') {
        $sql .= ' AND division = ?';
        $params[] = (string)($u['division'] ?? 'customer_service');
    } elseif ($divFilter !== '' && in_array($divFilter, UFUQ_AI_DIVISIONS, true)) {
        $sql .= ' AND division = ?';
        $params[] = $divFilter;
    }
    if (in_array($status, ['pending_review', 'approved', 'rejected'], true)) {
        $sql .= ' AND status = ?';
        $params[] = $status;
    }
    $sql .= " ORDER BY CASE WHEN priority = 'high' THEN 0 ELSE 1 END, created_at DESC LIMIT 100";

    $st = $pdo->prepare($sql);
    $st->execute($params);
    $rows = $st->fetchAll();
    foreach ($rows as &$r) {
        $r['input'] = json_decode((string)$r['input_payload'], true) ?: [];
        $r['risk_flags'] = json_decode((string)($r['risk_flags'] ?? '[]'), true) ?: [];
        unset($r['input_payload']);
    }
    ai_reply(['ok' => true, 'items' => $rows]);
}

function ai_action_queue_review(): void {
    ai_require_same_origin();
    $u = ai_require_user();
    $pdo = ai_pdo();
    ai_ensure_schema($pdo);
    $in = ai_body();
    $id = trim((string)($in['id'] ?? ''));
    $decision = trim((string)($in['decision'] ?? ''));
    $editedReply = array_key_exists('reply_draft', $in) ? trim((string)$in['reply_draft']) : null;

    if ($id === '' || !in_array($decision, ['approved', 'rejected', 'pending_review'], true)) {
        ai_fail('Parameter review tidak valid.', 400, 'bad_input');
    }
    $st = $pdo->prepare('SELECT * FROM ufuq_agent_drafts WHERE id = ? LIMIT 1');
    $st->execute([$id]);
    $row = $st->fetch();
    if (!$row) ai_fail('Draf tidak ditemukan.', 404, 'not_found');
    if ($u['role'] !== 'super_admin' && (string)$row['division'] !== (string)($u['division'] ?? '')) {
        ai_fail('Anda tidak memiliki akses ke bidang ini.', 403, 'forbidden');
    }
    $now = ai_now();
    $newReply = ($editedReply !== null && $editedReply !== '') ? $editedReply : (string)$row['reply_draft'];
    $pdo->prepare(
        'UPDATE ufuq_agent_drafts SET status = ?, reply_draft = ?, reviewed_by = ?, reviewed_at = ?, updated_at = ? WHERE id = ?'
    )->execute([$decision, $newReply, (string)$u['name'], $now, $now, $id]);

    ai_reply(['ok' => true, 'id' => $id, 'status' => $decision, 'reviewed_by' => (string)$u['name'], 'reviewed_at' => $now]);
}


function ai_call_gemini_translate(string $apiKey, string $model, string $targetLang, array $texts): array {
    $langName = $targetLang === 'ar' ? 'Modern Standard Arabic (العربية الفصحى المهنية)' : 'natural professional English';
    $sys = "You are a professional translator for Ufuq Almanasik (شركة أفق المناسك للخدمات التجارية), a Hajj, Umrah, travel, and Indonesia-Saudi Arabia business investment platform.\n"
         . "Translate each Indonesian/mixed string in the input JSON array into {$langName}.\n"
         . "Rules:\n"
         . "1. Return JSON object {\"translations\": [...]} with the EXACT same number of elements and exact same order as input.\n"
         . "2. Keep brand names (Ufuq Almanasik, Makkah, Madinah, Jeddah, Vision 2030, MISA, GASTAT, SPA, PEP, AirAsia), currency codes (Rp, IDR, SAR, USD, MYR), numbers, dates, and CR codes intact. Translate 'PIC Al Ufuq' as 'فريق أفق المناسك' in Arabic and keep 'PIC Al Ufuq' in English.\n"
         . "3. Keep translations concise so they fit cleanly in UI buttons, cards, and headings.\n"
         . "4. Do NOT add explanations or extra commentary.";
    $userPrompt = json_encode(array_values($texts), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    $url = 'https://generativelanguage.googleapis.com/v1beta/models/' . rawurlencode($model) . ':generateContent?key=' . rawurlencode($apiKey);
    $payload = [
        'systemInstruction' => ['parts' => [['text' => $sys]]],
        'contents' => [['role' => 'user', 'parts' => [['text' => $userPrompt]]]],
        'generationConfig' => [
            'temperature' => 0.1,
            'maxOutputTokens' => 4096,
            'responseMimeType' => 'application/json',
            'responseSchema' => [
                'type' => 'OBJECT',
                'properties' => [
                    'translations' => ['type' => 'ARRAY', 'items' => ['type' => 'STRING']],
                ],
                'required' => ['translations'],
            ],
        ],
    ];
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 25,
        CURLOPT_HTTPHEADER => ['Content-Type' => 'application/json'],
        CURLOPT_POSTFIELDS => json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
    ]);
    $res = curl_exec($ch);
    $httpCode = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $curlErr = curl_error($ch);
    curl_close($ch);
    if ($res === false || $httpCode < 200 || $httpCode >= 300) {
        error_log("Ufuq AI Translate error HTTP={$httpCode}: {$curlErr}");
        return ['ok' => false, 'error' => 'Layanan terjemahan AI sementara tidak tersedia.'];
    }
    $decoded = json_decode((string)$res, true);
    $raw = $decoded['candidates'][0]['content']['parts'][0]['text'] ?? '';
    $parsed = is_string($raw) ? json_decode($raw, true) : null;
    if (!is_array($parsed) || !isset($parsed['translations']) || !is_array($parsed['translations'])) {
        return ['ok' => false, 'error' => 'Format hasil terjemahan tidak valid.'];
    }
    return ['ok' => true, 'translations' => $parsed['translations']];
}

function ai_action_translate_batch(): void {
    ai_require_same_origin();
    ai_rate_limit('translate', 60, 300);
    $in = ai_body();
    $target = strtolower(trim((string)($in['target'] ?? '')));
    if (!in_array($target, ['en', 'ar'], true)) {
        ai_fail('Bahasa target harus en atau ar.', 400, 'bad_lang');
    }
    $rawTexts = $in['texts'] ?? [];
    if (!is_array($rawTexts) || !count($rawTexts)) {
        ai_reply(['ok' => true, 'target' => $target, 'translations' => new stdClass(), 'cached' => 0, 'translated' => 0]);
    }
    $unique = [];
    foreach ($rawTexts as $t) {
        if (!is_string($t)) continue;
        $s = trim($t);
        if ($s === '' || mb_strlen($s) > 1200) continue;
        $unique[$s] = hash('sha256', $target . '|' . $s);
        if (count($unique) >= 45) break;
    }
    if (!count($unique)) {
        ai_reply(['ok' => true, 'target' => $target, 'translations' => new stdClass(), 'cached' => 0, 'translated' => 0]);
    }

    $pdo = ai_pdo();
    ai_ensure_schema($pdo);

    $hashes = array_values($unique);
    $placeholders = implode(',', array_fill(0, count($hashes), '?'));
    $st = $pdo->prepare("SELECT hash_key, tr_text FROM ufuq_tr_cache WHERE hash_key IN ({$placeholders})");
    $st->execute($hashes);
    $cachedMap = [];
    foreach ($st->fetchAll() as $row) {
        $cachedMap[(string)$row['hash_key']] = (string)$row['tr_text'];
    }

    $result = [];
    $missing = [];
    foreach ($unique as $src => $h) {
        if (isset($cachedMap[$h]) && $cachedMap[$h] !== '' && !ai_has_legacy_branding($cachedMap[$h])) {
            $result[$src] = $cachedMap[$h];
        } else {
            $missing[] = $src;
        }
    }

    $translatedCount = 0;
    if (count($missing)) {
        $cfg = ai_config();
        $apiKey = trim((string)($cfg['gemini_api_key'] ?? ''));
        $primaryModel = trim((string)($cfg['gemini_model'] ?? 'gemini-2.5-flash-lite')) ?: 'gemini-2.5-flash-lite';
        if ($apiKey !== '') {
            $models = array_values(array_unique([$primaryModel, 'gemini-2.5-flash-lite', 'gemini-2.0-flash']));
            $gem = ['ok' => false];
            foreach ($models as $m) {
                $gem = ai_call_gemini_translate($apiKey, $m, $target, $missing);
                if (!empty($gem['ok']) && is_array($gem['translations'])) break;
            }
            if (!empty($gem['ok']) && is_array($gem['translations'])) {
                $isSqlite = (string)$pdo->getAttribute(PDO::ATTR_DRIVER_NAME) === 'sqlite';
                $ins = $pdo->prepare($isSqlite
                    ? 'INSERT OR REPLACE INTO ufuq_tr_cache (hash_key, target_lang, src_text, tr_text, updated_at) VALUES (?, ?, ?, ?, ?)'
                    : 'INSERT INTO ufuq_tr_cache (hash_key, target_lang, src_text, tr_text, updated_at) VALUES (?, ?, ?, ?, NOW()) ON DUPLICATE KEY UPDATE tr_text = VALUES(tr_text), updated_at = NOW()');
                $nowStr = ai_now();
                foreach ($missing as $idx => $src) {
                    $tr = isset($gem['translations'][$idx]) ? ai_sanitize_branding(trim((string)$gem['translations'][$idx]), $target) : '';
                    if ($tr !== '') {
                        $result[$src] = $tr;
                        $translatedCount++;
                        try {
                            $isSqlite
                                ? $ins->execute([$unique[$src], $target, $src, $tr, $nowStr])
                                : $ins->execute([$unique[$src], $target, $src, $tr]);
                        } catch (Throwable $e) {}
                    }
                }
            }
        }
    }

    ai_reply([
        'ok' => true,
        'target' => $target,
        'translations' => count($result) ? $result : new stdClass(),
        'cached' => count($unique) - count($missing),
        'translated' => $translatedCount,
    ]);
}

try {
    if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
        ai_fail('Gunakan POST JSON ke api/ai.php.', 405, 'method_not_allowed');
    }
    $in = ai_body();
    $action = (string)($in['action'] ?? '');
    switch ($action) {
        case 'status': ai_action_status(); break;
        case 'chat': ai_action_chat(); break;
        case 'queue_list': ai_action_queue_list(); break;
        case 'queue_review': ai_action_queue_review(); break;
        case 'translate_batch': ai_action_translate_batch(); break;
        default: ai_fail('Aksi AI tidak dikenal.', 400, 'bad_action');
    }
} catch (Throwable $e) {
    error_log('Ufuq AI error: ' . $e->getMessage());
    ai_fail('Kesalahan server AI.', 500, 'server_error');
}
