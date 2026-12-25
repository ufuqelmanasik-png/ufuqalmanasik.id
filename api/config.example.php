<?php
// Salin menjadi config.php bila instalasi lewat api/install.php tidak dipakai.
// Jangan unggah config.php berisi password/API key ke repositori/GitHub.
return [
  'dsn'  => 'mysql:host=localhost;dbname=NAMA_DATABASE;charset=utf8mb4',
  'user' => 'NAMA_USER_DATABASE',
  'pass' => 'PASSWORD_DATABASE',

  // Opsional: Aktifkan Asisten AI Gemini (api/ai.php)
  'gemini_api_key' => '',                      // Isi API Key dari Google AI Studio
  'gemini_model'   => 'gemini-3.5-flash-lite', // Model default cepat & hemat
  'notify_email'   => '',                      // Opsional: email Admin untuk notifikasi draf prioritas
];
