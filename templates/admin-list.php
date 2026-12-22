<p class="lead" style="margin:1rem 0">Ви увійшли як <?= safe($_SESSION['admin']) ?>. Анкет у базі: <?= count($answers) ?>.</p>
<?php if ($notice): ?><p role="status" style="margin-bottom:1rem"><?= safe($notice) ?></p><?php endif; ?>
<div class="row" style="margin-bottom:1rem">
  <a class="btn" href="admin.php?export=csv">Експорт у CSV</a>
  <a class="btn btn-ghost" href="admin.php?export=json">Експорт у JSON</a>
  <form method="post" action="admin.php">
    <input type="hidden" name="token" value="<?= safe($_SESSION['token']) ?>">
    <button class="btn btn-ghost" name="action" value="logout">Вийти</button>
  </form>
</div>
<?php if (!$answers): ?>
<p class="muted">Анкет поки немає.</p>
<?php else: ?>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Дата</th>
<?php foreach (SURVEY_FIELDS as $label): ?><th><?= safe($label) ?></th><?php endforeach; ?><th></th></tr></thead><tbody>
<?php foreach ($answers as $answer): ?>
<tr><td><?= safe($answer['submitted_at']) ?></td>
<?php foreach (SURVEY_FIELDS as $key => $label): ?><td><?= safe($answer[$key]) ?></td><?php endforeach; ?>
<td><form method="post" action="admin.php" onsubmit="return confirm('Видалити цю анкету?')">
  <input type="hidden" name="token" value="<?= safe($_SESSION['token']) ?>">
  <input type="hidden" name="id" value="<?= (int)$answer['id'] ?>">
  <button class="btn btn-ghost btn-sm" name="action" value="delete">Видалити</button>
</form></td></tr>
<?php endforeach; ?>
</tbody></table></div>
<?php endif; ?>
