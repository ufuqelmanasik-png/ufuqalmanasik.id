<?php
declare(strict_types=1);

/*
 * Ufuq Almanasik backend API.
 * POST JSON: {"action":"..."} to this file.
 * Session cookie: HttpOnly, SameSite=Lax, Secure on HTTPS.
 */

ini_set('display_errors', '0');
error_reporting(E_ALL);
date_default_timezone_set('UTC');

const UFUQ_COOKIE = 'ufuq_admin_session';
const UFUQ_SESSION_TTL = 2592000; // 30 days
const UFUQ_MAX_STATE = 2500000; // JSON bytes
const UFUQ_MAX_BODY = 8388608; // 8 MB

const UFUQ_DIVISIONS = [
    'transport', 'hotel', 'visa', 'package', 'tour',
    'content', 'finance', 'customer_service', 'investment'
];

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: same-origin');

function ufuq_reply(array $data, int $status = 200): void {
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE);
    exit;
}

function ufuq_fail(string $message, int $status = 400, ?string $code = null): void {
    ufuq_reply(['ok' => false, 'error' => $message, 'code' => $code], $status);
}

function ufuq_config(): array {
    $path = __DIR__ . '/config.php';
    if (!is_file($path)) {
        ufuq_fail('Database belum dikonfigurasi. Jalankan api/install.php di browser.', 503, 'not_installed');
    }
    $c = require $path;
    if (!is_array($c) || empty($c['dsn'])) {
        ufuq_fail('Konfigurasi database tidak valid. Perbaiki api/config.php.', 500, 'bad_config');
    }
    return $c;
}

function ufuq_pdo(): PDO {
    static $pdo = null;
    if ($pdo instanceof PDO) return $pdo;
    $c = ufuq_config();
    $opts = [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ];
    try {
        if (str_starts_with((string)$c['dsn'], 'sqlite:')) {
            $pdo = new PDO($c['dsn'], null, null, $opts);
        } else {
            $pdo = new PDO($c['dsn'], (string)($c['user'] ?? ''), (string)($c['pass'] ?? ''), $opts);
        }
    } catch (Throwable $e) {
        error_log('Ufuq DB connection failed: ' . $e->getMessage());
        ufuq_fail('Koneksi database gagal. Periksa api/config.php dan database Hostinger.', 500, 'db_connection');
    }
    return $pdo;
}

function ufuq_is_sqlite(): bool {
    return ufuq_pdo()->getAttribute(PDO::ATTR_DRIVER_NAME) === 'sqlite';
}

function ufuq_now(): string {
    return gmdate('c');
}

function ufuq_body(): array {
    static $body = null;
    if ($body !== null) return $body;
    $raw = file_get_contents('php://input');
    if ($raw === false || trim($raw) === '') ufuq_fail('Body JSON kosong.', 400, 'bad_json');
    if (strlen($raw) > UFUQ_MAX_BODY) ufuq_fail('Payload terlalu besar.', 413, 'too_large');
    $j = json_decode($raw, true);
    if (!is_array($j)) ufuq_fail('Body JSON tidak valid.', 400, 'bad_json');
    $body = $j;
    return $body;
}

function ufuq_https(): bool {
    if (!empty($_SERVER['HTTPS']) && strtolower((string)$_SERVER['HTTPS']) !== 'off') return true;
    if (strtolower((string)($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '')) === 'https') return true;
    if ((string)($_SERVER['SERVER_PORT'] ?? '') === '443') return true;
    return false;
}

function ufuq_client_ip(): string {
    $ip = (string)($_SERVER['REMOTE_ADDR'] ?? 'unknown');
    if (isset($_SERVER['HTTP_CF_CONNECTING_IP']) && filter_var((string)$_SERVER['HTTP_CF_CONNECTING_IP'], FILTER_VALIDATE_IP)) {
        $ip = (string)$_SERVER['HTTP_CF_CONNECTING_IP'];
    }
    return preg_replace('/[^0-9a-fA-F:.,]/', '', $ip) ?: 'unknown';
}

function ufuq_require_same_origin(): void {
    $host = strtolower((string)($_SERVER['HTTP_HOST'] ?? ''));
    if ($host === '') return;
    $hostNoPort = explode(':', $host)[0];
    foreach (['HTTP_ORIGIN', 'HTTP_REFERER'] as $hdr) {
        if (!empty($_SERVER[$hdr])) {
            $parsedHost = strtolower((string)(parse_url((string)$_SERVER[$hdr], PHP_URL_HOST) ?? ''));
            if ($parsedHost !== '' && $parsedHost !== $hostNoPort) {
                ufuq_fail('Permintaan lintas domain ditolak.', 403, 'csrf_origin');
            }
            return;
        }
    }
}

function ufuq_rate_limit_path(string $bucket): string {
    $dir = rtrim(sys_get_temp_dir(), '/\\') . '/ufuq_rl';
    if (!is_dir($dir)) @mkdir($dir, 0700, true);
    return $dir . '/' . hash('sha256', $bucket) . '.json';
}

function ufuq_rate_limit_check(string $bucket, int $maxAttempts, int $windowSec, bool $recordHit = true): void {
    $file = ufuq_rate_limit_path($bucket);
    $now = time();
    $hits = [];
    if (is_file($file)) {
        $raw = @file_get_contents($file);
        $decoded = is_string($raw) ? json_decode($raw, true) : null;
        if (is_array($decoded)) {
            foreach ($decoded as $ts) {
                if (is_int($ts) && ($now - $ts) < $windowSec) $hits[] = $ts;
            }
        }
    }
    if (count($hits) >= $maxAttempts) {
        ufuq_fail('Terlalu banyak percobaan. Silakan tunggu beberapa menit lalu coba lagi.', 429, 'rate_limited');
    }
    if ($recordHit) {
        $hits[] = $now;
        @file_put_contents($file, json_encode($hits), LOCK_EX);
    }
}

function ufuq_rate_limit_clear(string $bucket): void {
    $file = ufuq_rate_limit_path($bucket);
    if (is_file($file)) @unlink($file);
}

function ufuq_normalize_phone(string $phone): string {
    return preg_replace('/\D+/', '', $phone) ?? '';
}

function ufuq_normalize_email(string $email): string {
    return strtolower(trim($email));
}

function ufuq_id(string $prefix = 'u-'): string {
    return $prefix . bin2hex(random_bytes(6));
}

function ufuq_user_out(array $u): array {
    return [
        'id' => (string)$u['id'],
        'name' => (string)$u['name'],
        'email' => (string)$u['email'],
        'role' => (string)$u['role'],
        'division' => (string)($u['division'] ?? ''),
        'active' => (bool)(int)$u['active'],
        'createdAt' => (string)($u['created_at'] ?? ''),
    ];
}

function ufuq_users_all(): array {
    $rows = ufuq_pdo()->query('SELECT * FROM ufuq_users ORDER BY created_at ASC, email ASC')->fetchAll();
    return array_map('ufuq_user_out', $rows);
}

function ufuq_current_user(): ?array {
    $token = $_COOKIE[UFUQ_COOKIE] ?? '';
    if (!is_string($token) || strlen($token) < 40) return null;
    $st = ufuq_pdo()->prepare(
        'SELECT u.* FROM ufuq_sessions s JOIN ufuq_users u ON u.id = s.user_id
         WHERE s.token_hash = ? AND s.expires_at > ? AND u.active = 1 LIMIT 1'
    );
    $st->execute([hash('sha256', $token), time()]);
    $u = $st->fetch();
    return $u ?: null;
}

function ufuq_session_create(string $userId): void {
    $pdo = ufuq_pdo();
    $pdo->prepare('DELETE FROM ufuq_sessions WHERE expires_at < ?')->execute([time()]);
    $token = bin2hex(random_bytes(32));
    $expires = time() + UFUQ_SESSION_TTL;
    $pdo->prepare('INSERT INTO ufuq_sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)')
        ->execute([hash('sha256', $token), $userId, $expires]);
    setcookie(UFUQ_COOKIE, $token, [
        'expires' => $expires,
        'path' => '/',
        'secure' => ufuq_https(),
        'httponly' => true,
        'samesite' => 'Lax',
    ]);
}

function ufuq_session_destroy(): void {
    $token = $_COOKIE[UFUQ_COOKIE] ?? '';
    if (is_string($token) && $token !== '') {
        ufuq_pdo()->prepare('DELETE FROM ufuq_sessions WHERE token_hash = ?')->execute([hash('sha256', $token)]);
    }
    setcookie(UFUQ_COOKIE, '', [
        'expires' => time() - 3600,
        'path' => '/',
        'secure' => ufuq_https(),
        'httponly' => true,
        'samesite' => 'Lax',
    ]);
}

function ufuq_require_user(): array {
    $u = ufuq_current_user();
    if (!$u) ufuq_fail('Sesi login berakhir. Silakan masuk kembali.', 401, 'auth_required');
    if (!(int)$u['active']) ufuq_fail('Akun nonaktif.', 401, 'inactive');
    return $u;
}

function ufuq_require_super(): array {
    $u = ufuq_require_user();
    if ($u['role'] !== 'super_admin') ufuq_fail('Hanya Super Admin yang dapat melakukan aksi ini.', 403, 'forbidden');
    return $u;
}

function ufuq_verify_password(string $password, string $stored): bool {
    if (str_starts_with($stored, 'pbkdf2$')) {
        $parts = explode('$', $stored);
        if (count($parts) !== 4 || $parts[1] !== '150000') return false;
        $calc = hash_pbkdf2('sha256', $password, $parts[2], 150000, 64);
        return hash_equals($parts[3], $calc);
    }
    return password_verify($password, $stored);
}

function ufuq_state_read(string $key): array {
    $st = ufuq_pdo()->prepare('SELECT state_json, version FROM ufuq_state WHERE state_key = ?');
    $st->execute([$key]);
    $row = $st->fetch();
    if (!$row) return ['data' => null, 'version' => 0];
    $data = json_decode((string)$row['state_json'], true);
    return ['data' => $data, 'version' => (int)$row['version']];
}

function ufuq_state_save(string $key, $data, ?int $expected = null): int {
    $json = json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE);
    if ($json === false) ufuq_fail('Data tidak dapat disimpan sebagai JSON.', 400, 'json_encode');
    if (strlen($json) > UFUQ_MAX_STATE) ufuq_fail('Data terlalu besar untuk disimpan.', 413, 'too_large');

    $pdo = ufuq_pdo();
    $pdo->beginTransaction();
    try {
        $lock = ufuq_is_sqlite() ? '' : ' FOR UPDATE';
        $st = $pdo->prepare('SELECT version FROM ufuq_state WHERE state_key = ?' . $lock);
        $st->execute([$key]);
        $row = $st->fetch();
        $current = $row ? (int)$row['version'] : 0;
        if ($expected !== null && $expected !== $current) {
            $pdo->rollBack();
            ufuq_fail('Data berubah di perangkat lain. Muat ulang data terbaru.', 409, 'conflict');
        }
        if ($row) {
            $new = $current + 1;
            $pdo->prepare('UPDATE ufuq_state SET state_json = ?, version = ?, updated_at = ? WHERE state_key = ?')
                ->execute([$json, $new, ufuq_now(), $key]);
        } else {
            $new = 1;
            $pdo->prepare('INSERT INTO ufuq_state (state_key, state_json, version, updated_at) VALUES (?, ?, ?, ?)')
                ->execute([$key, $json, $new, ufuq_now()]);
        }
        $pdo->commit();
        return $new;
    } catch (Throwable $e) {
        if ($pdo->inTransaction()) $pdo->rollBack();
        throw $e;
    }
}

function ufuq_seed_cms_if_empty(): void {
    $cur = ufuq_state_read('cms');
    if ($cur['version'] > 0) return;
    $seedFile = __DIR__ . '/cms_seed.json';
    if (!is_file($seedFile)) return;
    $seed = json_decode((string)file_get_contents($seedFile), true);
    if (is_array($seed)) ufuq_state_save('cms', $seed, null);
}

function ufuq_enforce_order_division(array $o): array {
    $svc = strtolower((string)($o['service'] ?? ''));
    $pkg = strtolower((string)($o['pkg'] ?? ''));
    $hay = $svc . ' ' . $pkg;
    $isInvest = (bool)preg_match('/(investasi|investor|kemitraan|ekspansi)/', $hay);
    if (!$isInvest && preg_match('/(transport|sewa kendaraan|kendaraan|hiace|gmc|camry|staria|coaster|bus ac|shuttle|bandara)/', $hay)) {
        $o['division'] = 'transport';
    } elseif ($isInvest) {
        $o['division'] = 'investment';
    }
    return $o;
}

function ufuq_bootstrap_payload(?array $user = null): array {
    $pdo = ufuq_pdo();
    $hasSuper = (int)$pdo->query("SELECT COUNT(*) FROM ufuq_users WHERE role = 'super_admin'")->fetchColumn() > 0;
    $cms = ufuq_state_read('cms');
    $ord = ufuq_state_read('orders');
    $drafts = ufuq_state_read('drafts');

    $users = [];
    $orders = [];
    $draftList = [];
    if ($user) {
        if ($user['role'] === 'super_admin') {
            $users = ufuq_users_all();
        } else {
            $users = [ufuq_user_out($user)];
        }
        $rawOrders = is_array($ord['data']) ? $ord['data'] : [];
        $orders = array_map(fn($o) => is_array($o) ? ufuq_enforce_order_division($o) : $o, $rawOrders);
        $draftList = is_array($drafts['data']) ? $drafts['data'] : [];
    }

    $publicUpdates = [];
    if (is_array($drafts['data'])) {
        foreach ($drafts['data'] as $d) {
            if (is_array($d) && ($d['status'] ?? '') === 'approved' && ($d['targetPage'] ?? '') === 'investasi') {
                $publicUpdates[] = [
                    'id' => (string)($d['id'] ?? ''),
                    'category' => (string)($d['category'] ?? 'Kerja Sama Indonesia–Saudi'),
                    'title' => (string)($d['title'] ?? ''),
                    'body' => (string)($d['body'] ?? ''),
                    'fromDivision' => (string)($d['fromDivision'] ?? 'investment'),
                    'ts' => (string)($d['ts'] ?? ''),
                ];
            }
        }
    }

    return [
        'ok' => true,
        'has_super_admin' => $hasSuper,
        'user' => $user ? ufuq_user_out($user) : null,
        'users' => $users,
        'cms' => is_array($cms['data']) ? $cms['data'] : null,
        'orders' => $orders,
        'drafts' => $draftList,
        'public_updates' => $publicUpdates,
        'versions' => [
            'cms' => $cms['version'],
            'orders' => $ord['version'],
            'drafts' => $drafts['version'],
        ],
    ];
}

/* ================= ACTIONS ================= */

function ufuq_action_bootstrap(): void {
    ufuq_reply(ufuq_bootstrap_payload(ufuq_current_user()));
}

function ufuq_action_setup(): void {
    $in = ufuq_body();
    $pdo = ufuq_pdo();
    if ((int)$pdo->query("SELECT COUNT(*) FROM ufuq_users WHERE role = 'super_admin'")->fetchColumn() > 0) {
        ufuq_fail('Super Admin sudah ada. Silakan login.', 409, 'already_setup');
    }
    $name = trim((string)($in['name'] ?? ''));
    $email = ufuq_normalize_email((string)($in['email'] ?? ''));
    $password = (string)($in['password'] ?? '');
    if ($name === '' || mb_strlen($name) > 100) ufuq_fail('Nama wajib diisi.', 400, 'bad_name');
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) ufuq_fail('Email tidak valid.', 400, 'bad_email');
    if (strlen($password) < 8) ufuq_fail('Password minimal 8 karakter.', 400, 'weak_password');

    $id = ufuq_id('u-');
    $hash = password_hash($password, PASSWORD_DEFAULT);
    $pdo->prepare('INSERT INTO ufuq_users (id, name, email, password_hash, role, division, active, created_at) VALUES (?, ?, ?, ?, ?, ?, 1, ?)')
        ->execute([$id, $name, $email, $hash, 'super_admin', null, ufuq_now()]);
    ufuq_seed_cms_if_empty();
    ufuq_session_create($id);
    $st = $pdo->prepare('SELECT * FROM ufuq_users WHERE id = ?'); $st->execute([$id]); $u = $st->fetch();
    ufuq_reply(ufuq_bootstrap_payload($u ?: null));
}

function ufuq_action_login(): void {
    $in = ufuq_body();
    $email = ufuq_normalize_email((string)($in['email'] ?? ''));
    $password = (string)($in['password'] ?? '');
    if ($email === '' || $password === '') ufuq_fail('Isi email dan password.', 400, 'bad_input');
    $rlBucket = 'login:' . ufuq_client_ip() . ':' . $email;
    ufuq_rate_limit_check($rlBucket, 10, 900, false);
    $st = ufuq_pdo()->prepare('SELECT * FROM ufuq_users WHERE email = ? LIMIT 1');
    $st->execute([$email]);
    $u = $st->fetch();
    if (!$u || !(int)$u['active'] || !ufuq_verify_password($password, (string)$u['password_hash'])) {
        ufuq_rate_limit_check($rlBucket, 10, 900, true);
        ufuq_fail('Email atau password salah.', 401, 'bad_credentials');
    }
    ufuq_rate_limit_clear($rlBucket);
    if (str_starts_with((string)$u['password_hash'], 'pbkdf2$')) {
        $newHash = password_hash($password, PASSWORD_DEFAULT);
        ufuq_pdo()->prepare('UPDATE ufuq_users SET password_hash = ? WHERE id = ?')->execute([$newHash, $u['id']]);
    }
    ufuq_session_create((string)$u['id']);
    ufuq_reply(ufuq_bootstrap_payload($u));
}

function ufuq_action_logout(): void {
    ufuq_session_destroy();
    ufuq_reply(['ok' => true]);
}

function ufuq_action_save_state(): void {
    $in = ufuq_body();
    $action = (string)($in['action'] ?? '');
    $keys = ['save_cms' => 'cms', 'save_orders' => 'orders', 'save_drafts' => 'drafts'];
    if (!isset($keys[$action])) ufuq_fail('Aksi tidak dikenal.', 400, 'bad_action');
    $key = $keys[$action];
    if ($key === 'cms') ufuq_require_super();
    else ufuq_require_user();
    if (!array_key_exists('data', $in)) ufuq_fail('Data tidak disertakan.', 400, 'bad_input');
    $expected = array_key_exists('expected_version', $in) ? (int)$in['expected_version'] : null;
    if ($key === 'orders' && !array_is_list($in['data'])) ufuq_fail('Data order harus berupa daftar.', 400, 'bad_input');
    if ($key === 'drafts' && !array_is_list($in['data'])) ufuq_fail('Data draft harus berupa daftar.', 400, 'bad_input');
    $version = ufuq_state_save($key, $in['data'], $expected);
    ufuq_reply(['ok' => true, 'version' => $version]);
}

function ufuq_action_save_transport_catalog(): void {
    $u = ufuq_require_user();
    if ($u['role'] !== 'super_admin' && (string)($u['division'] ?? '') !== 'transport') {
        ufuq_fail('Hanya Super Admin atau PIC Transportasi yang dapat memperbarui katalog & tarif transportasi.', 403, 'forbidden');
    }
    $in = ufuq_body();
    $rawVehicles = $in['vehicles'] ?? null;
    $rawRoutes = $in['routes'] ?? null;
    $rawPrices = $in['transportPrices'] ?? null;
    $rawMeta = $in['transportMeta'] ?? null;
    if (!is_array($rawVehicles) || !is_array($rawRoutes) || !is_array($rawPrices)) {
        ufuq_fail('Data kendaraan, rute, dan tarif transportasi wajib disertakan.', 400, 'bad_input');
    }
    $vehicles = [];
    foreach ($rawVehicles as $v) {
        if (!is_array($v)) continue;
        $vid = strtoupper(trim((string)($v['id'] ?? '')));
        $vname = trim((string)($v['name'] ?? ''));
        $vpax = max(1, min(100, (int)($v['pax'] ?? 4)));
        if ($vid === '' || !preg_match('/^[A-Z0-9-]{2,24}$/', $vid) || $vname === '') continue;
        $item = ['id' => $vid, 'name' => mb_substr($vname, 0, 120), 'pax' => $vpax];
        if (!empty($v['_custom'])) $item['_custom'] = true;
        if (isset($v['_i18n']) && is_array($v['_i18n'])) $item['_i18n'] = $v['_i18n'];
        $vehicles[] = $item;
    }
    $routes = [];
    foreach ($rawRoutes as $r) {
        if (!is_array($r)) continue;
        $rid = strtoupper(trim((string)($r['id'] ?? '')));
        $rname = trim((string)($r['name'] ?? ''));
        if ($rid === '' || !preg_match('/^[A-Z0-9-]{2,24}$/', $rid) || $rname === '') continue;
        $item = ['id' => $rid, 'name' => mb_substr($rname, 0, 180)];
        if (!empty($r['_custom'])) $item['_custom'] = true;
        if (isset($r['_i18n']) && is_array($r['_i18n'])) $item['_i18n'] = $r['_i18n'];
        $routes[] = $item;
    }
    $prices = [];
    foreach ($rawPrices as $k => $val) {
        $ks = trim((string)$k);
        $n = (int)$val;
        if ($ks !== '' && preg_match('/^[A-Z0-9-]{2,24}-[A-Z0-9-]{2,24}$/i', $ks) && $n > 0) {
            $prices[$ks] = $n;
        }
    }
    $meta = [];
    if (is_array($rawMeta)) {
        foreach (['seasonLabel', 'validUntil', 'inclusions', 'priceListNote', 'quoteTerms'] as $mk) {
            if (isset($rawMeta[$mk]) && is_string($rawMeta[$mk])) {
                $meta[$mk] = mb_substr(trim($rawMeta[$mk]), 0, 1200);
            }
        }
    }
    $meta['updatedBy'] = (string)$u['name'];
    $meta['updatedAt'] = ufuq_now();

    $pdo = ufuq_pdo();
    $pdo->beginTransaction();
    try {
        $lock = ufuq_is_sqlite() ? '' : ' FOR UPDATE';
        $st = $pdo->prepare('SELECT state_json, version FROM ufuq_state WHERE state_key = ?' . $lock);
        $st->execute(['cms']);
        $row = $st->fetch();
        $cms = $row ? json_decode((string)$row['state_json'], true) : null;
        if (!is_array($cms)) {
            $seedFile = __DIR__ . '/cms_seed.json';
            $cms = is_file($seedFile) ? (json_decode((string)file_get_contents($seedFile), true) ?: []) : [];
        }
        $cms['vehicles'] = $vehicles;
        $cms['routes'] = $routes;
        $cms['transportPrices'] = $prices;
        $cms['transportMeta'] = $meta;
        $cms['updatedAt'] = ufuq_now();
        $json = json_encode($cms, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE);
        if ($json === false || strlen($json) > UFUQ_MAX_STATE) {
            $pdo->rollBack();
            ufuq_fail('Data katalog transportasi terlalu besar.', 413, 'too_large');
        }
        if ($row) {
            $ver = (int)$row['version'] + 1;
            $pdo->prepare('UPDATE ufuq_state SET state_json = ?, version = ?, updated_at = ? WHERE state_key = ?')
                ->execute([$json, $ver, ufuq_now(), 'cms']);
        } else {
            $ver = 1;
            $pdo->prepare('INSERT INTO ufuq_state (state_key, state_json, version, updated_at) VALUES (?, ?, ?, ?)')
                ->execute(['cms', $json, $ver, ufuq_now()]);
        }
        $pdo->commit();
        ufuq_reply(['ok' => true, 'version' => $ver, 'transport' => ['vehicles' => $vehicles, 'routes' => $routes, 'transportPrices' => $prices, 'transportMeta' => $meta]]);
    } catch (Throwable $e) {
        if ($pdo->inTransaction()) $pdo->rollBack();
        throw $e;
    }
}

function ufuq_action_save_division_catalog(): void {
    $u = ufuq_require_user();
    $in = ufuq_body();
    $div = trim((string)($in['division'] ?? ''));
    if (!in_array($div, ['hotel', 'tour', 'package'], true)) {
        ufuq_fail('Bidang katalog tidak didukung.', 400, 'bad_division');
    }
    if ($u['role'] !== 'super_admin' && (string)($u['division'] ?? '') !== $div) {
        ufuq_fail('Hanya Super Admin atau PIC bidang terkait yang dapat memperbarui katalog ini.', 403, 'forbidden');
    }

    $patch = [];
    if ($div === 'hotel') {
        $raw = $in['hotels'] ?? null;
        if (!is_array($raw)) ufuq_fail('Data katalog hotel wajib disertakan.', 400, 'bad_input');
        $list = [];
        foreach ($raw as $h) {
            if (!is_array($h)) continue;
            $name = trim((string)($h['name'] ?? ''));
            if ($name === '') continue;
            $city = strtolower(trim((string)($h['city'] ?? 'makkah'))) === 'madinah' ? 'madinah' : 'makkah';
            $id = trim((string)($h['id'] ?? ''));
            if ($id === '' || !preg_match('/^[A-Za-z0-9_-]{2,40}$/', $id)) $id = 'h-' . substr(md5($city . $name . count($list)), 0, 8);
            $item = [
                'id' => $id,
                'city' => $city,
                'name' => mb_substr($name, 0, 140),
                'star' => max(1, min(5, (int)($h['star'] ?? 4))),
                'distance' => mb_substr(trim((string)($h['distance'] ?? '')), 0, 120),
                'note' => mb_substr(trim((string)($h['note'] ?? '')), 0, 240),
                'double' => max(0, (int)($h['double'] ?? 0)),
                'triple' => max(0, (int)($h['triple'] ?? 0)),
                'quad' => max(0, (int)($h['quad'] ?? 0)),
            ];
            if (!empty($h['_custom'])) $item['_custom'] = true;
            if (isset($h['_i18n']) && is_array($h['_i18n'])) $item['_i18n'] = $h['_i18n'];
            $list[] = $item;
        }
        $patch['hotels'] = $list;
    } elseif ($div === 'tour') {
        $raw = $in['tours'] ?? null;
        if (!is_array($raw)) ufuq_fail('Data katalog city tour wajib disertakan.', 400, 'bad_input');
        $list = [];
        foreach ($raw as $t) {
            if (!is_array($t)) continue;
            $name = trim((string)($t['name'] ?? ''));
            if ($name === '') continue;
            $id = trim((string)($t['id'] ?? ''));
            if ($id === '' || !preg_match('/^[A-Za-z0-9_-]{2,40}$/', $id)) $id = 't-' . substr(md5($name . count($list)), 0, 8);
            $item = [
                'id' => $id,
                'name' => mb_substr($name, 0, 160),
                'price' => max(0, (int)($t['price'] ?? 0)),
            ];
            if (!empty($t['_custom'])) $item['_custom'] = true;
            if (isset($t['_i18n']) && is_array($t['_i18n'])) $item['_i18n'] = $t['_i18n'];
            $list[] = $item;
        }
        $patch['tours'] = $list;
    } elseif ($div === 'package') {
        $raw = $in['schedule'] ?? null;
        if (!is_array($raw)) ufuq_fail('Data jadwal keberangkatan & kuota wajib disertakan.', 400, 'bad_input');
        $list = [];
        foreach ($raw as $s) {
            if (!is_array($s)) continue;
            $pkg = trim((string)($s['pkg'] ?? ''));
            $date = trim((string)($s['date'] ?? ''));
            if ($pkg === '' && $date === '') continue;
            $id = trim((string)($s['id'] ?? ''));
            if ($id === '' || !preg_match('/^[A-Za-z0-9_-]{2,40}$/', $id)) $id = 'sc-' . substr(md5($pkg . $date . count($list)), 0, 8);
            $quota = max(0, (int)($s['quota'] ?? 45));
            $seat = max(0, min($quota > 0 ? $quota : 999, (int)($s['seat'] ?? $quota)));
            $item = [
                'id' => $id,
                'pkg' => mb_substr($pkg, 0, 160),
                'date' => mb_substr($date, 0, 60),
                'quota' => $quota,
                'seat' => $seat,
                'quad' => max(0, (int)($s['quad'] ?? 0)),
                'triple' => max(0, (int)($s['triple'] ?? 0)),
                'double' => max(0, (int)($s['double'] ?? 0)),
            ];
            if (!empty($s['_custom'])) $item['_custom'] = true;
            $list[] = $item;
        }
        $patch['schedule'] = $list;
    }

    $pdo = ufuq_pdo();
    $pdo->beginTransaction();
    try {
        $lock = ufuq_is_sqlite() ? '' : ' FOR UPDATE';
        $st = $pdo->prepare('SELECT state_json, version FROM ufuq_state WHERE state_key = ?' . $lock);
        $st->execute(['cms']);
        $row = $st->fetch();
        $cms = $row ? json_decode((string)$row['state_json'], true) : null;
        if (!is_array($cms)) {
            $seedFile = __DIR__ . '/cms_seed.json';
            $cms = is_file($seedFile) ? (json_decode((string)file_get_contents($seedFile), true) ?: []) : [];
        }
        foreach ($patch as $k => $v) {
            $cms[$k] = $v;
        }
        $cms['updatedAt'] = ufuq_now();
        $json = json_encode($cms, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE);
        if ($json === false || strlen($json) > UFUQ_MAX_STATE) {
            $pdo->rollBack();
            ufuq_fail('Data katalog bidang terlalu besar.', 413, 'too_large');
        }
        if ($row) {
            $ver = (int)$row['version'] + 1;
            $pdo->prepare('UPDATE ufuq_state SET state_json = ?, version = ?, updated_at = ? WHERE state_key = ?')
                ->execute([$json, $ver, ufuq_now(), 'cms']);
        } else {
            $ver = 1;
            $pdo->prepare('INSERT INTO ufuq_state (state_key, state_json, version, updated_at) VALUES (?, ?, ?, ?)')
                ->execute(['cms', $json, $ver, ufuq_now()]);
        }
        $pdo->commit();
        ufuq_reply(['ok' => true, 'version' => $ver, 'division' => $div, 'data' => $patch]);
    } catch (Throwable $e) {
        if ($pdo->inTransaction()) $pdo->rollBack();
        throw $e;
    }
}

function ufuq_action_create_order(): void {
    $in = ufuq_body();
    $order = $in['order'] ?? null;
    if (!is_array($order)) ufuq_fail('Order tidak valid.', 400, 'bad_order');
    $id = trim((string)($order['id'] ?? ''));
    $name = trim((string)($order['name'] ?? ''));
    $phone = trim((string)($order['phone'] ?? ''));
    $service = trim((string)($order['service'] ?? ''));
    if (!preg_match('/^[A-Za-z0-9_-]{4,40}$/', $id)) ufuq_fail('Nomor pengajuan tidak valid.', 400, 'bad_id');
    if ($name === '' || $phone === '' || $service === '') ufuq_fail('Data pesanan belum lengkap.', 400, 'bad_order');
    // Paksa status awal aman di sisi server agar tidak bisa dimanipulasi klien publik
    $order['id'] = $id;
    $order['name'] = $name;
    $order['phone'] = $phone;
    $order['service'] = $service;
    $order = ufuq_enforce_order_division($order);
    $order['status'] = 'pending';
    $order['contoh'] = false;
    if (empty($order['ts'])) $order['ts'] = ufuq_now();
    if (isset($order['invoice']) && is_array($order['invoice'])) {
        $order['invoice']['paid'] = 0;
        $invStatus = (string)($order['invoice']['status'] ?? 'draft');
        $order['invoice']['status'] = ($invStatus === 'unpaid') ? 'unpaid' : 'draft';
    }
    $json = json_encode($order, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE);
    if ($json === false || strlen($json) > 250000) ufuq_fail('Data pesanan terlalu besar.', 413, 'too_large');

    $pdo = ufuq_pdo();
    $pdo->beginTransaction();
    try {
        $lock = ufuq_is_sqlite() ? '' : ' FOR UPDATE';
        $st = $pdo->prepare('SELECT state_json, version FROM ufuq_state WHERE state_key = ?' . $lock);
        $st->execute(['orders']);
        $row = $st->fetch();
        $orders = $row ? json_decode((string)$row['state_json'], true) : [];
        if (!is_array($orders)) $orders = [];
        foreach ($orders as $o) {
            if (is_array($o) && isset($o['id']) && strcasecmp((string)$o['id'], $id) === 0) {
                $pdo->rollBack();
                ufuq_fail('Nomor pengajuan bentrok. Silakan kirim ulang.', 409, 'duplicate_order');
            }
        }
        array_unshift($orders, $order);
        $jsonAll = json_encode($orders, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE);
        if ($jsonAll === false || strlen($jsonAll) > UFUQ_MAX_STATE) {
            $pdo->rollBack();
            ufuq_fail('Data terlalu besar untuk disimpan.', 413, 'too_large');
        }
        if ($row) {
            $ver = (int)$row['version'] + 1;
            $pdo->prepare('UPDATE ufuq_state SET state_json = ?, version = ?, updated_at = ? WHERE state_key = ?')
                ->execute([$jsonAll, $ver, ufuq_now(), 'orders']);
        } else {
            $ver = 1;
            $pdo->prepare('INSERT INTO ufuq_state (state_key, state_json, version, updated_at) VALUES (?, ?, ?, ?)')
                ->execute(['orders', $jsonAll, $ver, ufuq_now()]);
        }
        $pdo->commit();
        ufuq_reply(['ok' => true, 'order' => $order, 'version' => $ver]);
    } catch (Throwable $e) {
        if ($pdo->inTransaction()) $pdo->rollBack();
        throw $e;
    }
}

function ufuq_action_track(): void {
    ufuq_rate_limit_check('track:' . ufuq_client_ip(), 25, 900, true);
    $in = ufuq_body();
    $id = strtoupper(trim((string)($in['id'] ?? '')));
    $phone = ufuq_normalize_phone((string)($in['phone'] ?? ''));
    if ($id === '' || $phone === '') ufuq_fail('Isi nomor pengajuan dan nomor WhatsApp.', 400, 'bad_input');
    $state = ufuq_state_read('orders');
    $orders = is_array($state['data']) ? $state['data'] : [];
    foreach ($orders as $o) {
        if (!is_array($o)) continue;
        if (strtoupper((string)($o['id'] ?? '')) === $id && ufuq_normalize_phone((string)($o['phone'] ?? '')) === $phone) {
            ufuq_reply(['ok' => true, 'order' => $o]);
        }
    }
    ufuq_fail('Pesanan tidak ditemukan. Periksa nomor pengajuan dan nomor WhatsApp.', 404, 'not_found');
}

function ufuq_action_users(): void {
    $me = ufuq_require_super();
    $in = ufuq_body();
    $action = (string)($in['action'] ?? '');
    $pdo = ufuq_pdo();
    $activeSuperCount = (int)$pdo->query("SELECT COUNT(*) FROM ufuq_users WHERE role = 'super_admin' AND active = 1")->fetchColumn();

    if ($action === 'user_create') {
        $name = trim((string)($in['name'] ?? ''));
        $email = ufuq_normalize_email((string)($in['email'] ?? ''));
        $password = (string)($in['password'] ?? '');
        $role = (string)($in['role'] ?? 'pic');
        $division = (string)($in['division'] ?? '');
        if ($name === '') ufuq_fail('Nama wajib diisi.', 400, 'bad_name');
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) ufuq_fail('Email tidak valid.', 400, 'bad_email');
        if (strlen($password) < 8) ufuq_fail('Password minimal 8 karakter.', 400, 'weak_password');
        if (!in_array($role, ['super_admin', 'pic'], true)) ufuq_fail('Peran tidak valid.', 400, 'bad_role');
        if ($role === 'pic' && !in_array($division, UFUQ_DIVISIONS, true)) ufuq_fail('Pilih bidang untuk PIC.', 400, 'bad_division');
        if ($role === 'super_admin') $division = null;
        try {
            $pdo->prepare('INSERT INTO ufuq_users (id, name, email, password_hash, role, division, active, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
                ->execute([ufuq_id('u-'), $name, $email, password_hash($password, PASSWORD_DEFAULT), $role, $division, !empty($in['active']) ? 1 : 0, ufuq_now()]);
        } catch (PDOException $e) {
            if ((string)$e->getCode() === '23000') ufuq_fail('Email sudah dipakai.', 409, 'duplicate_email');
            throw $e;
        }
        ufuq_reply(['ok' => true, 'users' => ufuq_users_all()]);
    }

    $id = trim((string)($in['id'] ?? ''));
    $row = null;
    if ($id !== '') {
        $st = $pdo->prepare('SELECT * FROM ufuq_users WHERE id = ?'); $st->execute([$id]); $row = $st->fetch() ?: null;
    }
    if (!$row) ufuq_fail('Pengguna tidak ditemukan.', 404, 'not_found');

    if ($action === 'user_update') {
        $name = trim((string)($in['name'] ?? ''));
        $email = ufuq_normalize_email((string)($in['email'] ?? ''));
        $role = (string)($in['role'] ?? 'pic');
        $division = (string)($in['division'] ?? '');
        $active = !empty($in['active']);
        if ($name === '') ufuq_fail('Nama wajib diisi.', 400, 'bad_name');
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) ufuq_fail('Email tidak valid.', 400, 'bad_email');
        if (!in_array($role, ['super_admin', 'pic'], true)) ufuq_fail('Peran tidak valid.', 400, 'bad_role');
        if ($role === 'pic' && !in_array($division, UFUQ_DIVISIONS, true)) ufuq_fail('Pilih bidang untuk PIC.', 400, 'bad_division');
        if ($role === 'super_admin') $division = null;
        if ($row['id'] === $me['id'] && ($role !== 'super_admin' || !$active)) ufuq_fail('Anda tidak dapat menurunkan atau menonaktifkan akun sendiri.', 400, 'self_change');
        if ($row['role'] === 'super_admin' && $row['active'] && $activeSuperCount <= 1 && ($role !== 'super_admin' || !$active)) ufuq_fail('Minimal satu Super Admin aktif harus ada.', 409, 'last_superadmin');
        try {
            $st = $pdo->prepare('SELECT id FROM ufuq_users WHERE email = ? AND id <> ?'); $st->execute([$email, $id]);
            if ($st->fetch()) ufuq_fail('Email sudah dipakai.', 409, 'duplicate_email');
            $password = (string)($in['password'] ?? '');
            if ($password !== '') {
                if (strlen($password) < 8) ufuq_fail('Password minimal 8 karakter.', 400, 'weak_password');
                $pdo->prepare('UPDATE ufuq_users SET name = ?, email = ?, role = ?, division = ?, active = ?, password_hash = ? WHERE id = ?')
                    ->execute([$name, $email, $role, $division, $active ? 1 : 0, password_hash($password, PASSWORD_DEFAULT), $id]);
                $pdo->prepare('DELETE FROM ufuq_sessions WHERE user_id = ?')->execute([$id]);
                if ($id === $me['id']) ufuq_session_create($id);
            } else {
                $pdo->prepare('UPDATE ufuq_users SET name = ?, email = ?, role = ?, division = ?, active = ? WHERE id = ?')
                    ->execute([$name, $email, $role, $division, $active ? 1 : 0, $id]);
                if (!$active) {
                    $pdo->prepare('DELETE FROM ufuq_sessions WHERE user_id = ?')->execute([$id]);
                }
            }
        } catch (PDOException $e) {
            if ((string)$e->getCode() === '23000') ufuq_fail('Email sudah dipakai.', 409, 'duplicate_email');
            throw $e;
        }
        ufuq_reply(['ok' => true, 'users' => ufuq_users_all()]);
    }

    if ($action === 'user_delete') {
        if ($row['id'] === $me['id']) ufuq_fail('Anda tidak dapat menghapus akun sendiri.', 400, 'self_delete');
        if ($row['role'] === 'super_admin' && $activeSuperCount <= 1) ufuq_fail('Minimal satu Super Admin aktif harus ada.', 409, 'last_superadmin');
        $pdo->beginTransaction();
        $pdo->prepare('DELETE FROM ufuq_sessions WHERE user_id = ?')->execute([$id]);
        $pdo->prepare('DELETE FROM ufuq_users WHERE id = ?')->execute([$id]);
        $pdo->commit();
        ufuq_reply(['ok' => true, 'users' => ufuq_users_all()]);
    }

    ufuq_fail('Aksi pengguna tidak dikenal.', 400, 'bad_action');
}

function ufuq_action_migrate_local(): void {
    $in = ufuq_body();
    $pdo = ufuq_pdo();
    if ((int)$pdo->query("SELECT COUNT(*) FROM ufuq_users WHERE role = 'super_admin'")->fetchColumn() > 0) {
        ufuq_fail('Migrasi lokal hanya bisa dilakukan sebelum Super Admin database dibuat.', 409, 'already_setup');
    }
    $legacy = $in['legacy'] ?? null;
    if (!is_array($legacy)) ufuq_fail('Data lokal tidak dikirim.', 400, 'bad_migration');
    $users = $legacy['users'] ?? null;
    if (!is_array($users) || count($users) < 1 || count($users) > 1000) ufuq_fail('Data pengguna lokal tidak valid.', 400, 'bad_migration');
    $hasSuper = false;
    foreach ($users as $u) {
        if (is_array($u) && ($u['role'] ?? '') === 'super_admin') { $hasSuper = true; break; }
    }
    if (!$hasSuper) ufuq_fail('Data lokal harus memiliki minimal satu Super Admin.', 400, 'bad_migration');

    $idMap = [];
    $pdo->beginTransaction();
    try {
        foreach ($users as $u) {
            if (!is_array($u) || empty($u['email']) || empty($u['name'])) continue;
            $email = ufuq_normalize_email((string)$u['email']);
            if (!filter_var($email, FILTER_VALIDATE_EMAIL)) continue;
            $role = ($u['role'] ?? '') === 'super_admin' ? 'super_admin' : 'pic';
            $division = $role === 'pic' && in_array((string)($u['division'] ?? ''), UFUQ_DIVISIONS, true) ? (string)$u['division'] : null;
            $oldId = (string)($u['id'] ?? '');
            $newId = preg_match('/^[A-Za-z0-9_-]{3,40}$/', $oldId) ? $oldId : ufuq_id('u-');
            $st = $pdo->prepare('SELECT id FROM ufuq_users WHERE id = ? OR email = ?'); $st->execute([$newId, $email]);
            if ($st->fetch()) continue;
            $hash = '';
            if (!empty($u['password_hash'])) {
                $hash = (string)$u['password_hash'];
            } elseif (!empty($u['salt']) && !empty($u['hash'])) {
                $salt = (string)$u['salt'];
                $h = (string)$u['hash'];
                if (!preg_match('/^[a-f0-9]{32,64}$/i', $salt) || !preg_match('/^[a-f0-9]{64}$/i', $h)) continue;
                $hash = 'pbkdf2$150000$' . $salt . '$' . $h;
            }
            if ($hash === '') continue;
            $created = ufuq_now();
            if (!empty($u['createdAt'])) {
                $ts = strtotime((string)$u['createdAt']);
                if ($ts !== false) $created = gmdate('c', $ts);
            }
            $active = array_key_exists('active', $u) ? (!empty($u['active']) ? 1 : 0) : 1;
            $pdo->prepare('INSERT INTO ufuq_users (id, name, email, password_hash, role, division, active, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
                ->execute([$newId, trim((string)$u['name']), $email, $hash, $role, $division, $active, $created]);
            $idMap[$oldId] = $newId;
        }
        if ((int)$pdo->query("SELECT COUNT(*) FROM ufuq_users WHERE role = 'super_admin'")->fetchColumn() < 1) {
            $pdo->rollBack();
            ufuq_fail('Tidak ada Super Admin valid yang bisa dimigrasikan.', 400, 'bad_migration');
        }
        $pdo->commit();
    } catch (Throwable $e) {
        if ($pdo->inTransaction()) $pdo->rollBack();
        throw $e;
    }

    if (array_key_exists('cms', $legacy) && is_array($legacy['cms'])) ufuq_state_save('cms', $legacy['cms'], null);
    if (array_key_exists('orders', $legacy) && is_array($legacy['orders'])) ufuq_state_save('orders', $legacy['orders'], null);
    if (array_key_exists('drafts', $legacy) && is_array($legacy['drafts'])) ufuq_state_save('drafts', $legacy['drafts'], null);
    ufuq_seed_cms_if_empty();

    $authUser = null;
    $wantsAuth = (string)($in['legacy_user_id'] ?? '');
    if ($wantsAuth !== '' && isset($idMap[$wantsAuth])) {
        $st = $pdo->prepare('SELECT * FROM ufuq_users WHERE id = ?'); $st->execute([$idMap[$wantsAuth]]);
        $cand = $st->fetch();
        if ($cand && (int)$cand['active']) { ufuq_session_create((string)$cand['id']); $authUser = $cand; }
    }
    ufuq_reply(ufuq_bootstrap_payload($authUser));
}

/* ================= DISPATCH ================= */

try {
    if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
        ufuq_fail('Gunakan POST JSON ke api/index.php.', 405, 'method_not_allowed');
    }
    $input = ufuq_body();
    $action = (string)($input['action'] ?? '');
    if ($action !== 'bootstrap' && $action !== 'track') {
        ufuq_require_same_origin();
    }
    switch ($action) {
        case 'bootstrap': ufuq_action_bootstrap(); break;
        case 'setup': ufuq_action_setup(); break;
        case 'login': ufuq_action_login(); break;
        case 'logout': ufuq_action_logout(); break;
        case 'save_cms':
        case 'save_orders':
        case 'save_drafts': ufuq_action_save_state(); break;
        case 'save_transport_catalog': ufuq_action_save_transport_catalog(); break;
        case 'save_division_catalog': ufuq_action_save_division_catalog(); break;
        case 'create_order': ufuq_action_create_order(); break;
        case 'track': ufuq_action_track(); break;
        case 'user_create':
        case 'user_update':
        case 'user_delete': ufuq_action_users(); break;
        case 'migrate_local': ufuq_action_migrate_local(); break;
        default: ufuq_fail('Aksi tidak dikenal.', 400, 'bad_action');
    }
} catch (PDOException $e) {
    error_log('Ufuq API PDO error: ' . $e->getMessage());
    ufuq_fail('Kesalahan database. Periksa konfigurasi atau tabel database.', 500, 'db_error');
} catch (Throwable $e) {
    error_log('Ufuq API error: ' . $e->getMessage());
    ufuq_fail('Kesalahan server.', 500, 'server_error');
}
