<?php
declare(strict_types=1);
ini_set('display_errors', '0');
error_reporting(E_ALL);
header('Content-Type: text/html; charset=utf-8');
header('Cache-Control: no-store');
function h($v): string { return htmlspecialchars((string)$v, ENT_QUOTES, 'UTF-8'); }

$configFile = __DIR__ . '/config.php';
$config = null;
$error = '';
$success = '';
$values = ['host' => 'localhost', 'port' => '3306', 'name' => '', 'user' => ''];

if (is_file($configFile)) {
    // Re-running the installer is intentionally disabled after config is written.
    $success = 'Backend sudah terpasang. Installer dikunci karena config.php sudah ada.';
} elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $values = [
        'host' => trim((string)($_POST['host'] ?? 'localhost')),
        'port' => trim((string)($_POST['port'] ?? '3306')),
        'name' => trim((string)($_POST['name'] ?? '')),
        'user' => trim((string)($_POST['user'] ?? '')),
    ];
    $pass = (string)($_POST['pass'] ?? '');
    $host = $values['host'];
    $port = (int)$values['port'];
    $name = $values['name'];
    $user = $values['user'];
    if ($host === '' || $name === '' || $user === '' || $port < 1 || $port > 65535) {
        $error = 'Host, nama database, user, dan port wajib diisi dengan benar.';
    } elseif (!preg_match('/^[A-Za-z0-9_.-]+$/', $host) || !preg_match('/^[A-Za-z0-9_.-]+$/', $name)) {
        $error = 'Nama host/database tidak valid.';
    } else {
        try {
            $dsn = 'mysql:host=' . $host . ';port=' . $port . ';dbname=' . $name . ';charset=utf8mb4';
            $pdo = new PDO($dsn, $user, $pass, [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            ]);
            $sql = (string)file_get_contents(__DIR__ . '/schema.sql');
            foreach (preg_split('/;\s*(?:\r?\n|$)/', $sql) as $stmt) {
                $stmt = trim($stmt);
                if ($stmt === '') continue;
                $pdo->exec($stmt);
            }
            // Seed the CMS once, without overwriting existing state.
            $st = $pdo->prepare("SELECT version FROM ufuq_state WHERE state_key = 'cms'");
            $st->execute();
            if (!$st->fetch()) {
                $seedFile = __DIR__ . '/cms_seed.json';
                if (is_file($seedFile)) {
                    $seed = json_decode((string)file_get_contents($seedFile), true);
                    if (!is_array($seed)) throw new RuntimeException('cms_seed.json tidak valid.');
                    $pdo->prepare('INSERT INTO ufuq_state (state_key, state_json, version, updated_at) VALUES (?, ?, ?, ?)')
                        ->execute(['cms', json_encode($seed, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES), 1, gmdate('c')]);
                }
            }
            $php = "<?php\n// Dibuat oleh api/install.php. Jangan commit file ini.\nreturn " . var_export([
                'dsn' => $dsn,
                'user' => $user,
                'pass' => $pass,
            ], true) . ";\n";
            if (@file_put_contents($configFile, $php, LOCK_EX) === false) {
                throw new RuntimeException('Tidak dapat menulis api/config.php. Atur izin folder api atau buat config.php manual dari config.example.php.');
            }
            @chmod($configFile, 0640);
            @opcache_invalidate($configFile, true);
            $success = 'Instalasi database selesai. Sekarang buka situs dan buat Super Admin pertama. Setelah itu hapus/rename api/install.php.';
        } catch (Throwable $e) {
            $error = 'Instalasi gagal: ' . $e->getMessage();
        }
    }
}
?><!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Install Database — Ufuq Almanasik</title>
<style>
  body{margin:0;font-family:system-ui,-apple-system,Segoe UI,sans-serif;background:#f4f7f5;color:#173c33}
  main{max-width:620px;margin:40px auto;padding:0 16px}
  .card{background:#fff;border:1px solid #dce8e2;border-radius:16px;padding:22px;box-shadow:0 8px 30px rgba(0,0,0,.05)}
  h1{font-size:24px;margin:0 0 8px} p{line-height:1.6;color:#56716a}
  label{display:block;font-weight:650;font-size:13px;margin:14px 0 4px}
  input{width:100%;box-sizing:border-box;padding:11px 12px;border:1px solid #cbdcd4;border-radius:10px;font-size:15px}
  button{border:0;border-radius:10px;background:#0c5945;color:#fff;padding:12px 18px;font-size:15px;font-weight:700;margin-top:18px;cursor:pointer}
  .note{background:#eef8f4;border:1px solid #cce5db;border-radius:10px;padding:11px 13px;font-size:13px;margin:14px 0;line-height:1.55}
  .err{background:#fff0ef;border:1px solid #f0c3be;color:#9a2e24;border-radius:10px;padding:11px 13px;margin-top:14px;font-size:13px}
  .ok{background:#eaf8ef;border:1px solid #b8dfc5;color:#16623b;border-radius:10px;padding:13px;margin-top:14px;line-height:1.55}
  code{background:#eef4f1;padding:2px 5px;border-radius:4px}
  a{color:#0c5945;font-weight:650}
</style>
</head>
<body>
<main>
<div class="card">
<h1>Install Database Ufuq Almanasik</h1>
<p>Installer ini membuat tabel backend <code>ufuq_users</code>, <code>ufuq_sessions</code>, dan <code>ufuq_state</code> di database MySQL Hostinger, lalu menulis <code>api/config.php</code>.</p>
<div class="note"><b>Sebelum mulai:</b> buat database MySQL di hPanel Hostinger → <b>Databases</b>. Catat nama database, user, password, dan host. Jangan masukkan kredensial database ke <code>index.html</code> atau GitHub. Database kosong lebih baik.</div>
<?php if ($success !== ''): ?>
  <div class="ok"><?= h($success) ?></div>
  <p><a href="/">Kembali ke website →</a></p>
<?php else: ?>
  <?php if ($error !== ''): ?><div class="err"><?= h($error) ?></div><?php endif; ?>
  <form method="post" autocomplete="off">
    <label for="host">Database host</label><input id="host" name="host" value="<?= h($values['host']) ?>" required>
    <label for="port">Port</label><input id="port" name="port" value="<?= h($values['port'] ?: '3306') ?>" inputmode="numeric" required>
    <label for="name">Database name</label><input id="name" name="name" value="<?= h($values['name']) ?>" required placeholder="u123456789_ufuq">
    <label for="user">Database user</label><input id="user" name="user" value="<?= h($values['user']) ?>" required>
    <label for="pass">Database password</label><input id="pass" name="pass" type="password" required autocomplete="new-password">
    <button type="submit">Tes koneksi &amp; install</button>
  </form>
  <p class="note">Setelah berhasil, buka halaman utama dan buat akun Super Admin pertama. Installer otomatis terkunci setelah <code>api/config.php</code> ada. Jangan unggah <code>api/config.php</code> ke GitHub.</p>
<?php endif; ?>
</div>
</main>
</body>
</html>
