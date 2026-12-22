<?php
// ЛР6, бонус 2: уся логіка зібрана у функціях, а HTML лежить окремо в папці templates.
require_once __DIR__ . '/config.php';

// Екранує текст перед виведенням у HTML.
function safe($value) {
    return htmlspecialchars((string)$value, ENT_QUOTES, 'UTF-8');
}

// Підключає HTML-шаблон і передає йому змінні.
function render($template, $data = []) {
    extract($data);
    require __DIR__ . '/../templates/header.php';
    require __DIR__ . '/../templates/' . $template . '.php';
    require __DIR__ . '/../templates/footer.php';
}

// ===== Анкета =====

// Забирає з форми лише потрібні поля і обрізає їх до 120 символів.
function readAnswer($post) {
    $answer = [];
    foreach (SURVEY_FIELDS as $key => $label) {
        $value = is_string($post[$key] ?? null) ? trim($post[$key]) : '';
        $answer[$key] = (string)preg_replace('/^(.{0,120}).*$/us', '$1', $value);
    }
    return $answer;
}

// Повертає текст помилки або порожній рядок, якщо все гаразд.
function checkAnswer($answer) {
    if ($answer['name'] === '') return 'Вкажіть ім’я.';
    if (!filter_var($answer['email'], FILTER_VALIDATE_EMAIL)) return 'Вкажіть правильну email-адресу.';
    return '';
}

// ЛР6, бонус 3: підключення до бази даних через PDO. Таблиця створюється автоматично.
function db() {
    static $db = null;
    if ($db === null) {
        $db = new PDO(DB_DSN, DB_USER, DB_PASSWORD, [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        ]);
        $id = $db->getAttribute(PDO::ATTR_DRIVER_NAME) === 'mysql'
            ? 'INT AUTO_INCREMENT PRIMARY KEY'
            : 'INTEGER PRIMARY KEY AUTOINCREMENT';
        $db->exec("CREATE TABLE IF NOT EXISTS answers (
            id $id,
            name VARCHAR(255), email VARCHAR(255), mode VARCHAR(255), map VARCHAR(255),
            role VARCHAR(255), goal VARCHAR(255), submitted_at VARCHAR(20), file VARCHAR(100)
        )");
    }
    return $db;
}

// Зберігає анкету в базу даних і в окремий файл JSON у папці survey (основне завдання ЛР6).
// Повертає дату й час заповнення.
function saveAnswer($answer) {
    $answer['submitted_at'] = date('d.m.Y H:i:s');
    $file = 'answer_' . date('Y-m-d_H-i-s') . '_' . bin2hex(random_bytes(3)) . '.json';

    $query = db()->prepare('INSERT INTO answers (name, email, mode, map, role, goal, submitted_at, file)
        VALUES (:name, :email, :mode, :map, :role, :goal, :submitted_at, :file)');
    $query->execute($answer + ['file' => $file]);
    $id = (int)db()->lastInsertId();

    if (!is_dir(SURVEY_FOLDER)) mkdir(SURVEY_FOLDER, 0775, true);
    $json = json_encode($answer, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
    if (file_put_contents(SURVEY_FOLDER . '/' . $file, $json, LOCK_EX) === false) {
        deleteAnswer($id);
        throw new RuntimeException('Немає доступу до папки survey.');
    }
    return $answer['submitted_at'];
}

function allAnswers() {
    return db()->query('SELECT * FROM answers ORDER BY id DESC')->fetchAll();
}

// Видаляє анкету з бази разом з її файлом.
function deleteAnswer($id) {
    $query = db()->prepare('SELECT file FROM answers WHERE id = ?');
    $query->execute([$id]);
    $file = $query->fetchColumn();
    if ($file === false) return false;
    db()->prepare('DELETE FROM answers WHERE id = ?')->execute([$id]);
    $path = SURVEY_FOLDER . '/' . basename($file);
    if (is_file($path)) unlink($path);
    return true;
}

// ===== Адміністратор =====

function startSession() {
    session_set_cookie_params(['httponly' => true, 'samesite' => 'Lax']);
    session_start();
    // Секретний код форми: без нього чужий сайт не зможе видалити анкету від імені адміністратора.
    if (empty($_SESSION['token'])) $_SESSION['token'] = bin2hex(random_bytes(16));
}

function checkToken() {
    return is_string($_POST['token'] ?? null) && hash_equals($_SESSION['token'], $_POST['token']);
}

function isLocalhost() {
    return in_array($_SERVER['REMOTE_ADDR'] ?? '', ['127.0.0.1', '::1'], true);
}

function adminAccount() {
    return is_file(ADMIN_FILE) ? require ADMIN_FILE : null;
}

// Зберігає логін і хеш пароля. Сам пароль ніде не записується.
function createAdmin($login, $password) {
    $account = ['login' => $login, 'hash' => password_hash($password, PASSWORD_DEFAULT)];
    return file_put_contents(ADMIN_FILE, '<?php return ' . var_export($account, true) . ';', LOCK_EX) !== false;
}

// ЛР6, бонус 5: вхід адміністратора запам'ятовується у $_SESSION.
function loginAdmin($login, $password) {
    $account = adminAccount();
    if (!$account || !hash_equals($account['login'], $login) || !password_verify($password, $account['hash'])) {
        sleep(1); // сповільнює підбір пароля
        return false;
    }
    session_regenerate_id(true);
    $_SESSION['admin'] = $login;
    return true;
}

// ЛР6, бонус 6: експорт анкет у файл CSV (для Excel) або JSON.
function exportAnswers($format) {
    $columns = SURVEY_FIELDS + ['submitted_at' => 'Дата'];
    $name = 'answers_' . date('Y-m-d') . '.' . $format;
    header('Content-Disposition: attachment; filename="' . $name . '"');
    if ($format === 'json') {
        header('Content-Type: application/json; charset=utf-8');
        $rows = array_map(fn($row) => array_intersect_key($row, $columns), allAnswers());
        echo json_encode($rows, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
        return;
    }
    header('Content-Type: text/csv; charset=utf-8');
    echo "\xEF\xBB\xBF"; // позначка UTF-8, щоб Excel правильно показав українські літери
    $output = fopen('php://output', 'w');
    fputcsv($output, array_values($columns), ';', '"', '');
    foreach (allAnswers() as $row) {
        $cells = [];
        foreach ($columns as $key => $label) {
            // Апостроф не дає Excel виконати текст відповіді як формулу.
            $cells[] = preg_match('/^[=+\-@\t\r]/', $row[$key]) ? "'" . $row[$key] : $row[$key];
        }
        fputcsv($output, $cells, ';', '"', '');
    }
}
