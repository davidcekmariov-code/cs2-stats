<?php
// ЛР8: отримуємо JSON з навчального REST API, перетворюємо його на об'єкти PHP
// і зводимо всі записи про людей в один масив, який виводимо HTML-таблицею.
// lab8.php           — окрема сторінка;
// lab8.php?part=table — лише таблиця (її підвантажує розділ «Спільнота»).
header('Content-Type: text/html; charset=utf-8');
$onlyTable = ($_GET['part'] ?? '') === 'table';

$url = 'http://lab.vntu.org/api-server/lab8.php?' . http_build_query(['user' => 'student', 'pass' => 'p@ssw0rd']);

// 1. Отримуємо JSON: спершу через cURL, а якщо його немає, через file_get_contents().
$json = false;
if (function_exists('curl_init')) {
    $curl = curl_init($url);
    curl_setopt_array($curl, [CURLOPT_RETURNTRANSFER => true, CURLOPT_CONNECTTIMEOUT => 8, CURLOPT_TIMEOUT => 15]);
    $json = curl_exec($curl);
    $status = (int)curl_getinfo($curl, CURLINFO_HTTP_CODE);
    curl_close($curl);
    if ($status !== 200) $json = false;
} else {
    $json = @file_get_contents($url);
}

$error = '';
$people = [];
if ($json === false) {
    $error = 'Не вдалося отримати дані: сервер lab.vntu.org не відповідає. Спробуйте пізніше.';
} else {
    // 2. json_decode() без другого параметра повертає об'єкти PHP.
    $data = json_decode($json);
    if (json_last_error() !== JSON_ERROR_NONE) {
        $error = 'Помилка JSON: ' . json_last_error_msg();
    } else {
        // 3. Записи можуть лежати в різних вкладених масивах. Обходимо все рекурсивно
        //    і кожен об'єкт з полем імені додаємо в один спільний масив $people.
        $collect = function ($value) use (&$collect, &$people) {
            if (is_object($value)) {
                $fields = get_object_vars($value);
                if (isset($fields['name']) || isset($fields['first_name'])) {
                    $people[] = $fields;
                    return;
                }
                foreach ($fields as $child) $collect($child);
            } elseif (is_array($value)) {
                foreach ($value as $child) $collect($child);
            }
        };
        $collect($data);
        if (!$people) $error = 'API відповів, але записів про людей у відповіді немає.';
    }
}

// Усі назви полів, що трапляються в записах, стають колонками таблиці.
$columns = [];
foreach ($people as $person) {
    foreach (array_keys($person) as $key) {
        if (!in_array($key, $columns, true)) $columns[] = $key;
    }
}
function safe($value) {
    if (is_array($value) || is_object($value)) $value = json_encode($value, JSON_UNESCAPED_UNICODE);
    return htmlspecialchars((string)$value, ENT_QUOTES, 'UTF-8');
}

ob_start(); ?>
<?php if ($error): ?>
<p class="muted"><?= safe($error) ?></p>
<?php else: ?>
<p class="muted">Знайдено записів: <?= count($people) ?></p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>#</th>
<?php foreach ($columns as $column): ?><th><?= safe($column) ?></th><?php endforeach; ?>
</tr></thead><tbody>
<?php foreach ($people as $i => $person): ?><tr><td><?= $i + 1 ?></td>
<?php foreach ($columns as $column): ?><td><?= safe($person[$column] ?? '—') ?></td><?php endforeach; ?>
</tr><?php endforeach; ?>
</tbody></table></div>
<?php endif; ?>
<?php
$table = ob_get_clean();
if ($onlyTable) {
    if ($error) http_response_code(502);
    echo $table;
    exit;
}
?>
<!doctype html><html lang="uk"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ЛР8 — REST API та JSON</title><link rel="stylesheet" href="style.css"></head>
<body><main class="wrap sec">
<h1>Зовнішні дані (ЛР8)</h1>
<p class="lead" style="margin:1rem 0">PHP отримав JSON з lab.vntu.org, перетворив його функцією json_decode() і зібрав усі записи про людей в одну таблицю.</p>
<?= $table ?>
<p style="margin-top:1.5rem"><a class="lnk" href="index.html#community">← До розділу «Спільнота»</a></p>
</main></body></html>
