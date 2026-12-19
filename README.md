# CS2 Stats

Навчальний сайт зі статистикою CS2 (лабораторні роботи 1–8). Усі гравці, команди та цифри вигадані для демонстрації.

Сайт онлайн: https://davidcekmariov-code.github.io/cs2-stats/

## Що де лежить

| Лабораторна | Що зроблено | Файли |
|---|---|---|
| ЛР1–ЛР5 | Головна, гравці, матчі, карти, анкета з реєстрацією | `index.html`, `players.html`, `matches.html`, `maps.html`, `survey.html`, `script.js`, `style.css` |
| ЛР6 | Анкета зберігається на сервері у файлах JSON | `lab6.php`, папка `survey/` |
| ЛР7 | Випадковий жарт з `jokes.txt` через XMLHttpRequest; анкета надсилається через XMLHttpRequest | `jokes.txt`, `api/save-survey.php`, розділ «Спільнота» у `script.js` |
| ЛР7, бонус | Таблиця з `lab.vntu.org/api-server/lab7.php` через jQuery, кнопка оновлення, сортування за `name` і `affiliation` | `api/lab7.php`, розділ «Спільнота» у `script.js` |
| ЛР8 | PHP отримує JSON з `lab.vntu.org/api-server/lab8.php`, `json_decode()`, усі записи про людей в одній таблиці | `lab8.php` |
| ЛР8, бонус | `json.php` віддає анкети з ЛР6 у форматі JSON, `preview.php` отримує їх через `file_get_contents()` і будує таблицю | `json.php`, `preview.php` |

## Запуск з PHP

GitHub Pages показує лише статичні файли і не виконує PHP. Жарти, сторінки й дизайн там працюють, а збереження анкети й PHP-сторінки працюють лише на сервері з PHP:

1. Встановіть XAMPP.
2. Скопіюйте вміст репозиторію в `C:\xampp\htdocs\cs2stats`.
3. У XAMPP Control Panel натисніть Start біля Apache.
4. Відкрийте http://localhost/cs2stats/ і в меню виберіть «Спільнота».

Навчальний сервер `lab.vntu.org` під час виконання роботи відповідав «502 Bad Gateway», тому таблиці з API показують повідомлення про недоступність сервера. Коли сервер запрацює, дані з'являться без змін у коді.
