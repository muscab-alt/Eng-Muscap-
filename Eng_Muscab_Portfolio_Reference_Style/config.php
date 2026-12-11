<?php
// XAMPP local database settings
$host = 'localhost'; $dbname = 'eng_muscab_portfolio'; $user = 'root'; $pass = '';
try { $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $user, $pass, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]); }
catch (PDOException $e) { http_response_code(500); exit('Database connection failed. Import database.sql and check config.php.'); }
