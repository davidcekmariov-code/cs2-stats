<?php
// ЛР6, бонуси 4–6: відповіді всіх користувачів, вхід за логіном і паролем, експорт і видалення.
require_once __DIR__ . '/inc/functions.php';
startSession();

$action = $_POST['action'] ?? '';
$error = '';
$hasAdmin = adminAccount() !== null;

if ($action !== '' && !checkToken()) {
    $error = 'Сторінка застаріла. Спробуйте ще раз.';
    $action = '';
}

// Перший запуск: пароль можна задати лише з цього ж комп'ютера.
if (!$hasAdmin && !isLocalhost()) {
    http_response_code(403);
    render('admin-closed', ['title' => 'Адмін']);
    exit;
}

$login = is_string($_POST['login'] ?? null) ? trim($_POST['login']) : '';
$password = is_string($_POST['password'] ?? null) ? $_POST['password'] : '';
if ($action === 'setup' && !$hasAdmin) {
    if ($login === '' || strlen($password) < 8) $error = 'Вкажіть логін і пароль щонайменше з 8 символів.';
    elseif (!createAdmin($login, $password)) $error = 'Немає доступу до папки storage.';
    else $hasAdmin = true;
}
if ($hasAdmin && $error === '' && ($action === 'setup' || $action === 'login')) {
    if (loginAdmin($login, $password)) {
        header('Location: admin.php');
        exit;
    }
    $error = 'Невірний логін або пароль.';
}
if ($action === 'logout') {
    $_SESSION = [];
    session_destroy();
    header('Location: admin.php');
    exit;
}

if (empty($_SESSION['admin'])) {
    render('admin-login', ['title' => 'Вхід адміністратора', 'setup' => !$hasAdmin, 'error' => $error]);
    exit;
}

// Далі код виконується лише для адміністратора, який увійшов.
try {
    if ($action === 'delete') {
        $_SESSION['notice'] = deleteAnswer((int)($_POST['id'] ?? 0)) ? 'Анкету видалено.' : 'Такої анкети вже немає.';
        header('Location: admin.php');
        exit;
    }
    $export = $_GET['export'] ?? '';
    if ($export === 'csv' || $export === 'json') {
        exportAnswers($export);
        exit;
    }
    $notice = $_SESSION['notice'] ?? $error;
    unset($_SESSION['notice']);
    render('admin-list', ['title' => 'Відповіді на анкету', 'answers' => allAnswers(), 'notice' => $notice]);
} catch (PDOException $e) {
    http_response_code(500);
    exit('Помилка бази даних: ' . safe($e->getMessage()));
}
