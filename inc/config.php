<?php
// Налаштування серверної частини (ЛР6).
date_default_timezone_set('Europe/Kyiv');

// База даних. За замовчуванням SQLite: один файл, окремий сервер не потрібен.
// Для MySQL впишіть, наприклад: 'mysql:host=localhost;dbname=cs2stats;charset=utf8mb4', логін і пароль.
const DB_DSN = 'sqlite:' . __DIR__ . '/../storage/survey.sqlite';
const DB_USER = null;
const DB_PASSWORD = null;

const SURVEY_FOLDER = __DIR__ . '/../survey';
// Логін і хеш пароля адміністратора. Файл створює admin.php під час першого запуску на localhost.
const ADMIN_FILE = __DIR__ . '/../storage/admin.php';

const SURVEY_FIELDS = ['name' => 'Ім’я', 'email' => 'Email', 'mode' => 'Режим', 'map' => 'Карта', 'role' => 'Роль', 'goal' => 'Ціль'];
const SURVEY_OPTIONS = [
    'mode' => ['Змагальний', 'Прем’єр', 'Напарники', 'Deathmatch'],
    'map' => ['Mirage', 'Dust II', 'Inferno', 'Nuke', 'Ancient'],
    'role' => ['AWPer', 'Rifler', 'Entry', 'Support', 'IGL'],
];
