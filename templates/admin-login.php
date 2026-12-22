<p class="lead" style="margin:1rem 0"><?= $setup ? 'Перший запуск: придумайте логін і пароль адміністратора.' : 'Увійдіть, щоб переглянути відповіді на анкету.' ?></p>
<form class="card form" method="post" action="admin.php" style="max-width:420px">
  <?php if ($error): ?><p class="form-err" role="alert"><?= safe($error) ?></p><?php endif; ?>
  <input type="hidden" name="token" value="<?= safe($_SESSION['token']) ?>">
  <input type="hidden" name="action" value="<?= $setup ? 'setup' : 'login' ?>">
  <div class="field"><label for="login">Логін</label><input class="in" id="login" name="login" required maxlength="40" autocomplete="username"></div>
  <div class="field"><label for="password">Пароль</label><input class="in" id="password" name="password" type="password" required<?= $setup ? ' minlength="8"' : '' ?> autocomplete="<?= $setup ? 'new-password' : 'current-password' ?>"></div>
  <button class="btn" type="submit"><?= $setup ? 'Створити адміністратора' : 'Увійти' ?></button>
</form>
