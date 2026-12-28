<?php
header('Content-Type: application/json; charset=utf-8');
require_once 'config.php';

// ===== قراءة البيانات من JavaScript =====
$data = json_decode(file_get_contents("php://input"), true);

if (!$data || empty($data['items'])) {
    echo json_encode(["success" => false, "message" => "السلة فارغة"]);
    exit;
}

$customerName = trim($data['customer_name'] ?? 'زائر');
$items = $data['items'];

// ===== حساب المجموع =====
$total = 0;
foreach ($items as $item) {
    $total += $item['price'] * $item['qty'];
}

// ===== حفظ الطلب =====
$stmt = $conn->prepare("INSERT INTO orders (customer_name, total) VALUES (?, ?)");
$stmt->bind_param("sd", $customerName, $total);
$stmt->execute();
$orderId = $conn->insert_id;

// ===== حفظ تفاصيل الطلب =====
$stmt2 = $conn->prepare("INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)");
foreach ($items as $item) {
    $stmt2->bind_param("iiid", $orderId, $item['id'], $item['qty'], $item['price']);
    $stmt2->execute();
}

echo json_encode([
    "success" => true,
    "message" => "تم حفظ الطلب بنجاح",
    "order_id" => $orderId,
    "total" => $total
]);

$conn->close();
?>