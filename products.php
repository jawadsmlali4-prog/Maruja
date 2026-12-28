<?php
header('Content-Type: application/json; charset=utf-8');
require_once 'config.php';

$sql = "SELECT id, name, weight, price, image FROM products ORDER BY id";
$result = $conn->query($sql);

$products = [];

if ($result && $result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        $products[] = $row;
    }
}

echo json_encode($products, JSON_UNESCAPED_UNICODE);
$conn->close();
?>