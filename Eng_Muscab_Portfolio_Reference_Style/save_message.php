<?php
require __DIR__ . '/config.php';
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { header('Location: index.php#contact'); exit; }
$name = trim($_POST['name'] ?? ''); $email = trim($_POST['email'] ?? ''); $message = trim($_POST['message'] ?? '');
if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || $message === '') { http_response_code(400); exit('Please enter a valid name, email and message.'); }
$stmt = $pdo->prepare('INSERT INTO messages (name,email,message) VALUES (:name,:email,:message)');
$stmt->execute(['name'=>$name,'email'=>$email,'message'=>$message]);
header('Location: index.php?sent=1#contact'); exit;
