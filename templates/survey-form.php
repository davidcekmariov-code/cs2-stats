<p class="lead" style="margin:1rem 0">Розкажи, як ти граєш у CS2.</p>
<form class="card form" method="post" action="lab6.php" style="max-width:560px">
  <?php if ($error): ?><p class="form-err" role="alert"><?= safe($error) ?></p><?php endif; ?>
  <div class="field"><label for="name">Ім’я або нікнейм</label><input class="in" id="name" name="name" required maxlength="80" value="<?= safe($answer['name']) ?>"></div>
  <div class="field"><label for="email">Email</label><input class="in" id="email" name="email" type="email" required value="<?= safe($answer['email']) ?>"></div>
  <?php foreach (SURVEY_OPTIONS as $key => $options): ?>
  <div class="field"><label for="<?= $key ?>"><?= safe(SURVEY_FIELDS[$key]) ?></label>
    <select class="in" id="<?= $key ?>" name="<?= $key ?>">
      <?php foreach ($options as $option): ?><option<?= $answer[$key] === $option ? ' selected' : '' ?>><?= safe($option) ?></option><?php endforeach; ?>
    </select></div>
  <?php endforeach; ?>
  <div class="field"><label for="goal">Ігрова ціль</label><input class="in" id="goal" name="goal" required maxlength="120" value="<?= safe($answer['goal']) ?>"></div>
  <button class="btn" type="submit">Надіслати анкету</button>
</form>
