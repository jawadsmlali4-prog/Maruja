<div align="center">

# 🍫 Mini Boutique Maruja — متجر Maruja الإلكتروني

### مشروع تطوير ويب متكامل (Full-Stack Mini E-Commerce)  
**HTML5 • CSS3 • Tailwind • JavaScript • PHP • MySQL**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![PHP](https://img.shields.io/badge/PHP-777BB4?style=for-the-badge&logo=php&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

</div>

---

## 🎬 فيديو العرض (Demo)

<div align="center">

<!-- الفيديو الرئيسي للمشروع -->
<video src="scrin.mp4" poster="images/logo.png" controls autoplay loop muted playsinline width="100%" style="border-radius: 16px; border: 3px solid #D8B27B; box-shadow: 0 10px 30px rgba(0,0,0,0.25);">
    متصفحك لا يدعم تشغيل الفيديو — افتح الملف <b>scrin.mp4</b> مباشرة.
</video>

> 📽️ **ملاحظة:** الفيديو متوفر فـ المجلد الرئيسي باسم `scrin.mp4` (وإلا وضعتيه فـ `images/scrin.mp4` بدّل المسار فوق).  
> 💡 إلا بغيتي الفيديو يشتغل أوتوماتيك فـ GitHub بلا ما تضغط Play، حوّلو لـ GIF سميه `scrin.gif` وخلي:

```html
<img src="scrin.gif" alt="عرض تجريبي للمتجر" width="100%" style="border-radius:16px; border:3px solid #D8B27B;" />
```

</div>

---

## 📖 نظرة عامة على المشروع

**Mini Boutique Maruja** هو متجر إلكتروني مصغّر متكامل (Full-Stack) لبيع منتجات **Maruja (350g)**، صُمم بهوية بصرية مغربية فاخرة تعتمد على الألوان:

| اللون | الكود | الاستعمال |
|---|---|---|
| 🔴 الأحمر | `#C8102E` | الأزرار، الأسعار، العناصر النشطة |
| 🟤 البني | `#3E2215` | الخلفيات الداكنة، العناوين، النافبار |
| 🟡 الذهبي | `#D8B27B` | الحدود، التأثيرات، اللمسات الفاخرة |
| ⚪ الكريمي | `#F8F4EC` | خلفية الصفحة |

المشروع كيجمع بين **واجهة أمامية عصرية وتفاعلية** (Tailwind + JS + localStorage) و **خلفية خادمية آمنة** (PHP + MySQL) مع **لوحة تحكم للطلبات**.

---

## ✨ المميزات الرئيسية

### 🎨 الواجهة الأمامية (Frontend)
- 🎬 **Hero Video ديناميكي** كيشتغل أوتوماتيك على الحاسوب والهاتف (`autoplay`, `loop`, `muted`, `playsinline`).
- 🖼️ **شعار و صور منتجات محلية** من مجلد `images/`.
- 🏷️ **فلترة فورية بالفئات** (كلاسيك، بالبندق، دارك، كراميل، باللوز) بـ JavaScript.
- ✨ **تأثيرات Hover سحرية على بطاقات المنتجات:**
  - لمعة ضوئية كتدوز على البطاقة (Shine Sweep)
  - ارتفاع وتكبير ثلاثي الأبعاد (3D Lift)
  - تكبير الصورة مع دوران خفيف
  - تكبير الثمن وتغيّر اللون
- 🛒 **سلة جانبية (Sidebar Cart):** إضافة، حذف، تعديل الكمية، وحساب المجموع تلقائياً.
- 💾 **حفظ السلة فـ `localStorage`:** كتبقى محفوظة حتى بعد إغلاق المتصفح.
- 📱 **تصميم متجاوب 100% (Responsive)** مع جميع الشاشات.
- 🔔 **إشعارات Toast** عند إضافة منتج للسلة.
- 🏆 **قسم "لماذا نحن؟"** فاخر مع بطاقات تفاعلية وأرقام ثقة.

### ⚙️ الواجهة الخلفية (Backend)
- 🧩 **`products.php`** → إرجاع قائمة المنتجات بصيغة JSON.
- 💳 **`order.php`** → استقبال الطلب وحفظه فـ MySQL باستعمال **Prepared Statements** للحماية من SQL Injection.
- 📋 **`orders.php`** → إرجاع جميع الطلبات + تفاصيلها بصيغة JSON.
- 🛡️ **تحقق من البيانات (Validation)** قبل الحفظ.

### 🗄️ قاعدة البيانات (MySQL)
- 3 جداول مترابطة بعلاقات **Foreign Keys**:
  - `products` : المنتجات
  - `orders` : الطلبات (الاسم، المجموع، التاريخ)
  - `order_items` : تفاصيل كل طلب (المنتج، الكمية، الثمن)
- استعمال `utf8mb4` لدعم اللغة العربية بشكل كامل.

### 📊 لوحة الطلبات (Admin)
- صفحة **`admin.html`** كتعرض:
  - عدد الطلبات الإجمالي
  - مجموع المبيعات
  - جميع الطلبات مع اسم الزبون، التاريخ، تفاصيل المنتجات والكميات، والمجموع.

---

## 🛠️ التقنيات المستعملة

| المجال | التقنية | الدور |
|---|---|---|
| الهيكل | **HTML5** | بناء الصفحات |
| التصميم | **CSS3 + Tailwind CSS** | التنسيق المتجاوب والحديث |
| الخطوط والأيقونات | **Google Fonts (Tajawal) + Font Awesome** | واجهة عربية أنيقة |
| التفاعل | **Vanilla JavaScript (ES6+)** | السلة، الفلترة، `fetch`، Modal |
| التخزين المؤقت | **localStorage** | حفظ السلة عند المستخدم |
| الخادم | **PHP 8+ (mysqli)** | معالجة الطلبات والمنتجات |
| قاعدة البيانات | **MySQL / MariaDB** | تخزين المنتجات والطلبات |
| البيئة | **XAMPP (Apache + MySQL)** | تشغيل المشروع محلياً |

---

## 📂 هيكل المشروع

```text
maruja-shop/
│
├── 🎬 scrin.mp4              # فيديو العرض التجريبي للمشروع
├── 📄 README.md              # هذا الملف
│
├── 🖥️ index.html             # الواجهة الرئيسية للمتجر
├── 🎨 style.css              # الأنماط المخصصة + تأثيرات Hover
├── ⚙️ script.js              # منطق السلة، الفلترة، تأكيد الطلب
├── 📊 admin.html             # لوحة عرض الطلبات
│
├── 🔌 config.php             # الاتصال بقاعدة البيانات MySQL
├── 📦 products.php           # API جلب المنتجات (JSON)
├── 💾 order.php              # API حفظ الطلب الجديد
├── 📋 orders.php             # API جلب جميع الطلبات (JSON)
├── 🗄️ db.sql                 # ملف إنشاء قاعدة البيانات والبيانات الأولية
│
└── 📁 images/
    ├── logo.png              # شعار المتجر
    ├── produi-1.png          # Maruja Classic
    ├── produi-2.png          # Maruja Noisette
    ├── produi-3.png          # Maruja Dark
    ├── produi-4.png          # Maruja Caramel
    ├── produi-5.png          # Maruja Coque
    ├── produi-6.png          # Maruja Amande
    └── hero.mp4              # فيديو الهيدر (أو: تسوقي الآن.mp4)
```

---

## 🚀 خطوات التشغيل (Installation)

### 1️⃣ المتطلبات
- تثبيت **XAMPP** (أو WAMP / MAMP) مع **Apache** و **MySQL**.
- متصفح حديث (Chrome / Edge / Firefox).

### 2️⃣ وضع المشروع فـ مكانه
انسخ مجلد `maruja-shop` داخل:
```text
C:\xampp\htdocs\maruja-shop\
```

### 3️⃣ تشغيل الخادم
- افتح **XAMPP Control Panel**
- شغّل **Apache** ▶️
- شغّل **MySQL** ▶️

### 4️⃣ استيراد قاعدة البيانات
1. افتح: `http://localhost/phpmyadmin`
2. أنشئ قاعدة بيانات جديدة باسم **`maruja_shop`** (أو استورد مباشرة)
3. اضغط على تبويب **Import / استيراد**
4. اختر الملف **`db.sql`** ← اضغط **Go / تنفيذ**

> ⚠️ إذا كانت الجداول القديمة موجودة، احذفها أولاً من **Operations → Drop the database** ثم أعد الاستيراد.

### 5️⃣ فتح المتجر
```text
http://localhost/maruja-shop/
```

### 6️⃣ فتح لوحة الطلبات
```text
http://localhost/maruja-shop/admin.html
```

---

## 🗄️ مخطط قاعدة البيانات (Database Schema)

```sql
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
```

### 🔗 العلاقات
- `orders` **1 → N** `order_items` (طلب واحد فيه عدة منتجات)
- `products` **1 → N** `order_items` (منتج واحد يقدر يتكرر فـ عدة طلبات)

---

## 🔄 دورة حياة الطلب (Order Flow)

```text
[المستخدم] يضيف منتجات للسلة
       │
       ▼
[JavaScript] يخزن السلة فـ localStorage + يحدث العداد والمجموع
       │
       ▼
[المستخدم] يضغط "تأكيد الطلب" → يدخل الاسم فـ Modal
       │
       ▼
[JS fetch POST] ──► order.php (JSON: customer_name + items)
       │
       ▼
[PHP] يتحقق من البيانات ← يحسب المجموع
       │
       ▼
[MySQL] INSERT INTO orders  ──►  يرجع order_id
       │
       ▼
[MySQL] INSERT INTO order_items (لكل منتج)
       │
       ▼
[PHP] يرجع JSON {success: true, order_id, total}
       │
       ▼
[JS] يعرض رسالة نجاح ✅ + يفرغ السلة
       │
       ▼
[admin.html] تجيب الطلبات من orders.php وتعرضها فـ جدول
```

---

## 🔐 الأمان والحماية

- ✅ استعمال **Prepared Statements** (`prepare` + `bind_param`) فـ `order.php` للحماية من **SQL Injection**.
- ✅ استعمال `htmlspecialchars()` فـ عرض الطلبات لمنع **XSS**.
- ✅ التحقق من المدخلات (الاسم غير فارغ، السلة غير فارغة) فـ الواجهة والخادم.
- ✅ ترميز `utf8mb4` لدعم العربية والأحرف الخاصة.

---

## 🧪 اختبار المشروع (Test Cases)

| # | العملية | النتيجة المتوقعة |
|---|---|---|
| 1 | إضافة منتج للسلة | العداد يزيد + إشعار Toast |
| 2 | تحديث الصفحة | السلة باقية محفوظة (`localStorage`) |
| 3 | حذف منتج من السلة | المجموع يتحدث تلقائياً |
| 4 | الفلترة بـ "دارك" | تبان غير منتجات دارك |
| 5 | تأكيد الطلب بدون اسم | تنبيه: "دخل الاسم" |
| 6 | تأكيد الطلب مع اسم | حفظ فـ MySQL + رقم طلب جديد |
| 7 | فتح `admin.html` | الطلب يبان مع تفاصيله والمجموع |

---

## 👩‍💻 إعداد المشروع

- **المجال:** تطوير الويب (HTML, CSS, JS, PHP, SQL)
- **المدة:** مسابقة/مشروع تكويني
- **الهدف:** بناء متجر إلكتروني مصغّر متكامل (Full-Stack) قابل للعرض والتقييم

---

<div align="center">

### 🍫 Maruja Shop — جودة 350g، طعم لا يُقاوم!

**صُنع بشغف ❤️ لمشروع تطوير الويب**

</div>
