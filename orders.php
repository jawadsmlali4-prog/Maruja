<?php
header('Content-Type: application/json; charset=utf-8');
require_once 'config.php';

$ordersResult = $conn->query("SELECT * FROM orders ORDER BY created_at DESC");
$orders = [];

if ($ordersResult) {
    while ($o = $ordersResult->fetch_assoc()) {
        $oid = (int)$o['id'];
        $itemsResult = $conn->query("
            SELECT p.name, oi.quantity, oi.price
            FROM order_items oi
            LEFT JOIN products p ON p.id = oi.product_id
            WHERE oi.order_id = $oid
        ");
        $items = [];
        if ($itemsResult) {
            while ($it = $itemsResult->fetch_assoc()) {
                $items[] = $it;
            }
        }
        $o['items'] = $items;
        $orders[] = $o;
    }
}

echo json_encode($orders, JSON_UNESCAPED_UNICODE);
$conn->close();
?>