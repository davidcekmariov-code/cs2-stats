<?php
// ЛР6: приймаємо анкету методом POST і зберігаємо її у файлі JSON.
date_default_timezone_set('Europe/Kyiv');

$answers = [
    'name' => trim($_POST['name'] ?? ''),
    'email' => trim($_POST['email'] ?? ''),
    'mode' => trim($_POST['mode'] ?? ''),
    'map' => trim($_POST['map'] ?? ''),
    'role' => trim($_POST['role'] ?? ''),
    'goal' => trim($_POST['goal'] ?? ''),
    'submitted_at' => date('d.m.Y H:i:s')
];

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: index.html#community');
    exit;
}
if ($answers['name'] === '' || !filter_var($answers['email'], FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    exit('Перевірте ім’я та email.');
}

$folder = __DIR__ . '/survey';
if (!is_dir($folder)) {
    mkdir($folder, 0775, true);
}
$file = $folder . '/answer_' . date('Y-m-d_H-i-s') . '_' . bin2hex(random_bytes(3)) . '.json';
file_put_contents($file, json_encode($answers, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT), LOCK_EX);

echo '<!doctype html><html lang="uk"><meta charset="utf-8"><title>Відповідь збережено</title>';
echo '<body style="font:16px Arial;max-width:700px;margin:50px auto;padding:20px">';
echo '<h1>Дякуємо, ' . htmlspecialchars($answers['name'], ENT_QUOTES, 'UTF-8') . '!</h1>';
echo '<p>Анкету збережено. Дата й час: ' . htmlspecialchars($answers['submitted_at'], ENT_QUOTES, 'UTF-8') . '</p>';
echo '<p><a href="index.html#community">Повернутися до анкети</a> · <a href="index.html">На головну</a></p></body></html>';
