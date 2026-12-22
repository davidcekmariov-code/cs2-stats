<?php
// ЛР8: отримуємо JSON з двох джерел, перетворюємо його на об'єкти PHP
// і зводимо всі записи про людей в один масив, який виводимо HTML-таблицею.
// Сервер lab.vntu.org з методички не працює, тому з дозволу викладача взято:
//   1) відкритий REST API з інтернету — JSONPlaceholder (тестові люди);
//   2) власний файл data/lab8.json (вигадані тренери та аналітики).
// lab8.php            — окрема сторінка;
// lab8.php?part=table — лише таблиця (її підвантажує розділ «Спільнота»).
header('Content-Type: text/html; charset=utf-8');
$onlyTable = ($_GET['part'] ?? '') === 'table';

// Отримує текст за адресою: через cURL, а якщо його немає, через file_get_contents().
function loadUrl($url) {
    if (!function_exists('curl_init')) return @file_get_contents($url);
    $curl = curl_init($url);
    curl_setopt_array($curl, [CURLOPT_RETURNTRANSFER => true, CURLOPT_CONNECTTIMEOUT => 8, CURLOPT_TIMEOUT => 15]);
    $text = curl_exec($curl);
    $status = (int)curl_getinfo($curl, CURLINFO_HTTP_CODE);
    return $status === 200 ? $text : false;
}

function safe($value) {
    return htmlspecialchars((string)$value, ENT_QUOTES, 'UTF-8');
}

// 1. Отримуємо JSON з обох джерел.
$sources = [
    'REST API' => loadUrl('https://jsonplaceholder.typicode.com/users'),
    'Власний файл' => file_get_contents(__DIR__ . '/data/lab8.json'),
];

$people = [];
$errors = [];
foreach ($sources as $title => $json) {
    // 2. json_decode() без другого параметра повертає об'єкти PHP.
    $data = $json === false ? null : json_decode($json);
    if ($data === null) {
        $errors[] = 'Не вдалося отримати дані: ' . $title . '.';
        continue;
    }
    // API віддає один масив людей, а у файлі їх кілька (coaches, analysts).
    $groups = is_array($data) ? [$data] : array_values(get_object_vars($data));

    // 3. Додаємо всіх людей в один спільний масив $people.
    foreach ($groups as $group) {
        foreach ($group as $person) {
            $people[] = [
                'name' => $person->name,
                'affiliation' => $person->company->name ?? $person->affiliation ?? '—',
                'city' => $person->address->city ?? $person->city ?? '—',
                'email' => $person->email ?? '—',
                'source' => $title,
            ];
        }
    }
}

ob_start();
foreach ($errors as $error) echo '<p class="muted">' . safe($error) . '</p>';
?>
<p class="muted">Знайдено записів: <?= count($people) ?></p>
<div class="tbl-wrap"><table class="tbl"><thead>
<tr><th>#</th><th>Ім’я</th><th>Команда / компанія</th><th>Місто</th><th>Email</th><th>Джерело</th></tr></thead><tbody>
<?php foreach ($people as $i => $person): ?>
<tr><td><?= $i + 1 ?></td><?php foreach ($person as $value): ?><td><?= safe($value) ?></td><?php endforeach; ?></tr>
<?php endforeach; ?>
</tbody></table></div>
<?php
$table = ob_get_clean();
if ($onlyTable) {
    echo $table;
    exit;
}
?>
<!doctype html><html lang="uk"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ЛР8 — REST API та JSON</title><link rel="stylesheet" href="style.css"></head>
<body><main class="wrap sec">
<h1>Зовнішні дані (ЛР8)</h1>
<p class="lead" style="margin:1rem 0">PHP отримав JSON з відкритого REST API і з власного файлу, перетворив його функцією json_decode() і зібрав усіх людей в одну таблицю.</p>
<?= $table ?>
<p style="margin-top:1.5rem"><a class="lnk" href="index.html#community">← До розділу «Спільнота»</a></p>
</main></body></html>
