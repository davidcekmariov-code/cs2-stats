<?php
// Додаткове завдання ЛР8: віддаємо збережені анкети як JSON.
header('Content-Type: application/json; charset=utf-8');
$files = glob(__DIR__ . '/survey/*.json') ?: [];
$answers = [];
foreach ($files as $file) {
    $item = json_decode(file_get_contents($file), true);
    if (is_array($item)) $answers[] = $item;
}
echo json_encode($answers, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
