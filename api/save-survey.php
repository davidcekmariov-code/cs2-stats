<?php
// ЛР7: приймає анкету, надіслану через XMLHttpRequest, і відповідає у форматі JSON.
require_once dirname(__DIR__) . '/inc/functions.php';
header('Content-Type: application/json; charset=utf-8');

function answerJson($code, $message) {
    http_response_code($code);
    echo json_encode(['ok' => $code === 200, 'message' => $message], JSON_UNESCAPED_UNICODE);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') answerJson(405, 'Дозволено лише POST-запит.');
$answer = readAnswer($_POST);
$error = checkAnswer($answer);
if ($error !== '') answerJson(400, $error);
try {
    $time = saveAnswer($answer);
} catch (Exception $e) {
    answerJson(500, 'Не вдалося зберегти анкету: ' . $e->getMessage());
}
answerJson(200, 'Дякуємо! Анкету збережено ' . $time . '.');
