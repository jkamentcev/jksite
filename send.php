<?php
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
function reply($code, $message) {
    http_response_code($code);
    echo json_encode(['message' => $message], JSON_UNESCAPED_UNICODE);
    exit;
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') reply(405, 'Метод не поддерживается.');
if (!empty($_POST['website'])) reply(400, 'Не удалось отправить заявку.');
$service = $_POST['service'] ?? '';
$description = $_POST['description'] ?? '';
$contact = $_POST['contact'] ?? '';
if (!is_string($service) || !is_string($description) || !is_string($contact)) reply(400, 'Проверьте поля.');
$allowed = ['Разработка или поддержка сайта','Плагин для WordPress','API-интеграция','Парсинг и импорт','Другое'];
if (!in_array($service, $allowed, true) || trim($description) === '' || trim($contact) === '' || strlen($description)>12000 || strlen($contact)>600) reply(400, 'Проверьте описание и контакт.');
session_start();
if (time() - ($_SESSION['last_send'] ?? 0) < 60) reply(429, 'Повторите через минуту.');
$_SESSION['last_send'] = time();
$body = "Тип задачи: $service\nКонтакт: $contact\n\n$description";
$subject = '=?UTF-8?B?'.base64_encode('Новая заявка с jk-site.ru').'?=';
$headers = "From: website@jk-site.ru\r\nMIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8";
if (!mail('jeka_kam@mail.ru', $subject, $body, $headers)) reply(503, 'Почта временно недоступна. Напишите в Telegram.');
reply(200, 'Заявка принята к отправке.');
