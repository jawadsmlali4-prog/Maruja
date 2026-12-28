<?php
// ===== إعدادات الاتصال =====
$host = "localhost";
$user = "root";       // المستخدم الافتراضي فـ XAMPP
$pass = "";           // كلمة السر فارغة فـ XAMPP
$dbname = "maruja_shop";

// ===== الاتصال =====
$conn = new mysqli($host, $user, $pass, $dbname);

// ===== التحقق =====
if ($conn->connect_error) {
    die("فشل الاتصال بقاعدة البيانات: " . $conn->connect_error);
}

// ===== دعم اللغة العربية =====
$conn->set_charset("utf8mb4");
?>