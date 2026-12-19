<?php
// Додаткове завдання ЛР8: отримуємо JSON від json.php через file_get_contents() і показуємо його таблицею.
// Звертаємося саме за адресою (http://...), щоб сервер виконав json.php і повернув результат, а не код файлу.
$scheme = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ? 'https' : 'http';
$folder = rtrim(str_replace('\\', '/', dirname($_SERVER['SCRIPT_NAME'])), '/');
$url = $scheme . '://' . $_SERVER['HTTP_HOST'] . $folder . '/json.php';

$json = @file_get_contents($url);
$answers = $json === false ? [] : (json_decode($json, true) ?: []);
function safe($value) { return htmlspecialchars((string)$value, ENT_QUOTES, 'UTF-8'); }
?>
<!doctype html><html lang="uk"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Перегляд анкет</title><link rel="stylesheet" href="style.css"></head>
<body><main class="wrap sec">
<h1>Збережені анкети</h1>
<p class="lead" style="margin:1rem 0">Дані отримано з json.php: <?= safe($url) ?></p>
<?php if ($json === false): ?>
<p class="muted">Не вдалося отримати дані з json.php.</p>
<?php elseif (!$answers): ?>
<p class="muted">Анкет поки немає. Заповніть анкету в розділі «Спільнота».</p>
<?php else: ?>
<div class="tbl-wrap"><table class="tbl"><thead>
<tr><th>Ім’я</th><th>Email</th><th>Режим</th><th>Карта</th><th>Роль</th><th>Ціль</th><th>Дата</th></tr></thead><tbody>
<?php foreach ($answers as $a): ?><tr>
<td><?= safe($a['name'] ?? '') ?></td><td><?= safe($a['email'] ?? '') ?></td>
<td><?= safe($a['mode'] ?? '') ?></td><td><?= safe($a['map'] ?? '') ?></td>
<td><?= safe($a['role'] ?? '') ?></td><td><?= safe($a['goal'] ?? '') ?></td><td><?= safe($a['submitted_at'] ?? '') ?></td>
</tr><?php endforeach; ?>
</tbody></table></div>
<?php endif; ?>
<p style="margin-top:1.5rem"><a class="lnk" href="index.html#community">← До розділу «Спільнота»</a></p>
</main></body></html>
