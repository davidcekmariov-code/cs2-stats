<?php
// ЛР7, бонус: проксі до навчального API.
// Браузер не дає сторінці напряму звертатися до іншого сайту по HTTP (CORS і «змішаний вміст»),
// тому jQuery просить дані тут, а PHP сам забирає їх із lab.vntu.org.
header('Content-Type: application/json; charset=utf-8');
$url = 'http://lab.vntu.org/api-server/lab7.php';

$curl = curl_init($url);
curl_setopt_array($curl, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_CONNECTTIMEOUT => 8,
    CURLOPT_TIMEOUT => 15,
]);
$json = curl_exec($curl);
$status = (int)curl_getinfo($curl, CURLINFO_HTTP_CODE);
curl_close($curl);

if ($json === false || $status !== 200 || json_decode($json) === null) {
    http_response_code(502);
    echo json_encode(['message' => 'Сервер lab.vntu.org недоступний (код ' . $status . ').'], JSON_UNESCAPED_UNICODE);
    exit;
}
echo $json;
