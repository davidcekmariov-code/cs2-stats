<?php
header('Content-Type: application/json; charset=utf-8');
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['message' => 'Дозволено лише POST-запит.'], JSON_UNESCAPED_UNICODE);
    exit;
}
$name = trim($_POST['name'] ?? '');
$email = trim($_POST['email'] ?? '');
if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['message' => 'Вкажіть ім’я та правильну email-адресу.'], JSON_UNESCAPED_UNICODE);
    exit;
}
$answer = [
    'name' => $name,
    'email' => $email,
    'mode' => trim($_POST['mode'] ?? ''),
    'map' => trim($_POST['map'] ?? ''),
    'role' => trim($_POST['role'] ?? ''),
    'goal' => trim($_POST['goal'] ?? ''),
    'submitted_at' => date('d.m.Y H:i:s')
];
$folder = dirname(__DIR__) . '/survey';
if (!is_dir($folder) && !mkdir($folder, 0775, true)) {
    http_response_code(500);
    echo json_encode(['message' => 'Не вдалося створити папку для відповідей.'], JSON_UNESCAPED_UNICODE);
    exit;
}
$file = $folder . '/answer_' . date('Y-m-d_H-i-s') . '_' . bin2hex(random_bytes(3)) . '.json';
$saved = file_put_contents($file, json_encode($answer, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT), LOCK_EX);
if ($saved === false) {
    http_response_code(500);
    echo json_encode(['message' => 'Не вдалося зберегти анкету. Перевір права запису папки survey.'], JSON_UNESCAPED_UNICODE);
    exit;
}
echo json_encode(['message' => 'Дякуємо! Анкету успішно збережено на сервері.'], JSON_UNESCAPED_UNICODE);
