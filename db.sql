-- إنشاء قاعدة البيانات
CREATE DATABASE IF NOT EXISTS maruja_shop
CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE maruja_shop;

-- جدول المنتجات
CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    weight VARCHAR(20) DEFAULT '350g',
    price DECIMAL(10,2) NOT NULL,
    image VARCHAR(255) DEFAULT NULL
);

-- جدول الطلبات
CREATE TABLE orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    customer_name VARCHAR(100) NOT NULL,
    total DECIMAL(10,2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- جدول تفاصيل الطلب
CREATE TABLE order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id)
);

-- إدخال المنتجات
INSERT INTO products (name, weight, price, image) VALUES
('Maruja Classic',  '350g', 25.00, 'https://via.placeholder.com/250x180/C8102E/FFFFFF?text=Maruja+Classic'),
('Maruja Noisette', '350g', 30.00, 'https://via.placeholder.com/250x180/3E2215/D8B27B?text=Maruja+Noisette'),
('Maruja Dark',     '350g', 28.00, 'https://via.placeholder.com/250x180/D8B27B/3E2215?text=Maruja+Dark'),
('Maruja Caramel',  '350g', 32.00, 'https://via.placeholder.com/250x180/F8F4EC/C8102E?text=Maruja+Caramel'),
('Maruja Coque',    '350g', 27.00, 'https://via.placeholder.com/250x180/C8102E/3E2215?text=Maruja+Coque'),
('Maruja Amande',   '350g', 35.00, 'https://via.placeholder.com/250x180/3E2215/C8102E?text=Maruja+Amande');