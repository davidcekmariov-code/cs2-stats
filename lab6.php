<?php
// ЛР6: сторінка з анкетою. GET показує форму, POST зберігає відповідь.
require_once __DIR__ . '/inc/functions.php';

$answer = readAnswer($_POST);
$error = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $error = checkAnswer($answer);
    if ($error === '') {
        try {
            $time = saveAnswer($answer);
            render('survey-done', ['title' => 'Анкету збережено', 'name' => $answer['name'], 'time' => $time]);
            exit;
        } catch (Exception $e) {
            http_response_code(500);
            $error = 'Не вдалося зберегти анкету: ' . $e->getMessage();
        }
    } else {
        http_response_code(400);
    }
}
render('survey-form', ['title' => 'Анкета гравця', 'answer' => $answer, 'error' => $error]);
