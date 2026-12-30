// ============================================================
// 1) قراءة السلة من ذاكرة المتصفح (localStorage) ملي كيتفتح الموقع
// ============================================================

// نعلنو على متغير سميتو cart (هو السلة)
let cart =

    // JSON.parse كترجع النص العادي للائحة (Array) ديال JavaScript
    JSON.parse(

        // localStorage.getItem كتجيب النص اللي كان مسجل تحت السمية "marujaCart"
        // إلا كانت أول زيارة وما كاين والو، كترجع null
        localStorage.getItem("marujaCart")

    )

    // || [] : إلا ما كانش شي سلة محفوظة (null)، عطي لائحة خاوية باش ما يطيحش الكود
    || [];


// ============================================================
// 2) الفلترة بالفئات (كلاسيك / دارك / كراميل / ...)
// ============================================================

// نعلنو على دالة (function) سميتها filterCategory، كتاخد جوج باراميترات:
// cat = الفئة المختارة (all, classic, dark...)
// btn = الزر اللي ضغط عليه المستخدم
function filterCategory(cat, btn) {

    // ندوّزو على جميع أزرار الفئات فـ الصفحة
    document.querySelectorAll(".category-btn")

        // لكل زر، نشيلو منو كلاس active (باش ما يبقاش مضوّي)
        .forEach(b => b.classList.remove("active"));

    // نزيدو كلاس active على الزر اللي ضغط عليه المستخدم (باش يولي مضوّي)
    btn.classList.add("active");

    // ندوّزو على جميع بطاقات المنتجات فـ الصفحة
    document.querySelectorAll(".product-card")

        // لكل بطاقة منتج:
        .forEach(card => {

            // إلا كنا فـ "الكل" (all) أو الفئة ديال البطاقة مطابقة للفئة المختارة
            if (cat === "all" || card.dataset.category === cat) {

                // نبينو البطاقة (نرجعوها للعرض العادي)
                card.style.display = "";

            } else {

                // وإلا نخبيو البطاقة
                card.style.display = "none";

            }

        });

} // نهاية دالة filterCategory


// ============================================================
// 3) إضافة منتج للسلة
// ============================================================

// دالة addToCart كتاخد الزر (btn) اللي ضغط عليه الزبون
function addToCart(btn) {

    // نجيبو رقم المنتج من خاصية data-id ونحولوه لرقم صحيح (int)
    const id = parseInt(btn.dataset.id);

    // نجيبو سمية المنتج من خاصية data-name
    const name = btn.dataset.name;

    // نجيبو الثمن من خاصية data-price ونحولوه لرقم فيه فاصلة (float)
    const price = parseFloat(btn.dataset.price);

    // نقلبو واش المنتج راه كاين من قبل فـ السلة (بمقارنة الـ id)
    const existing = cart.find(i => i.id === id);

    // إلا كان المنتج موجود من قبل
    if (existing) {

        // نزيدو غير الكمية ديالو بواحد
        existing.qty++;

    } else {

        // وإلا ما كانش، نزيدوه كمنتج جديد بالكمية 1
        cart.push({ id, name, price, qty: 1 });

    }

    // نحفظو السلة فـ localStorage
    saveCart();

    // نحدثو واجهة السلة (العداد + المجموع + اللائحة)
    updateCartUI();

    // نعرضو إشعار صغير (Toast) للزبون
    showToast(`${name} أضيف للسلة ✅`);

} // نهاية دالة addToCart


// ============================================================
// 4) حذف منتج من السلة
// ============================================================

// دالة removeFromCart كتاخد رقم المنتج (id)
function removeFromCart(id) {

    // نخليو غير المنتجات اللي ماشي هاد الـ id (يعني نحيدو المنتج المطلوب)
    cart = cart.filter(i => i.id !== id);

    // نحفظو التغيير فـ localStorage
    saveCart();

    // نحدثو واجهة السلة
    updateCartUI();

} // نهاية دالة removeFromCart


// ============================================================
// 5) زيادة أو نقصان الكمية
// ============================================================

// دالة changeQty كتاخد رقم المنتج (id) والفرق (delta = +1 أو -1)
function changeQty(id, delta) {

    // نقلبو على المنتج فـ السلة
    const item = cart.find(i => i.id === id);

    // إلا ما لقيناش المنتج، نخرجو من الدالة بلا ما نديرو والو
    if (!item) return;

    // نزيدو أو ننقصو الكمية حسب delta
    item.qty += delta;

    // إلا الكمية ولت 0 أو أقل
    if (item.qty <= 0) {

        // نحيدو المنتج كامل من السلة
        removeFromCart(id);

    } else {

        // وإلا نحفظو السلة ونحدثو الواجهة
        saveCart();
        updateCartUI();

    }

} // نهاية دالة changeQty


// ============================================================
// 6) حفظ السلة فـ localStorage
// ============================================================

function saveCart() {

    // localStorage.setItem = "سجّل لي هاد القيمة تحت هاد السمية"
    // "marujaCart" = السمية (المفتاح) اللي غادي نخزنو تحتها
    // JSON.stringify(cart) = كتحول اللائحة cart لنص عادي حيت localStorage كيفهم غير النص
    localStorage.setItem("marujaCart", JSON.stringify(cart));

} // نهاية دالة saveCart


// ============================================================
// 7) تحديث واجهة السلة (العداد + المنتجات + المجموع)
// ============================================================

function updateCartUI() {

    // نجيبو العنصر HTML اللي فيه لائحة المنتجات فـ السلة
    const cartItems = document.getElementById("cart-items");

    // نجيبو العنصر HTML اللي فيه المجموع الكلي
    const totalEl = document.getElementById("cart-total");

    // نجيبو العنصر HTML اللي فيه العداد الفوق (شحال من منتج)
    const countEl = document.getElementById("cart-count");

    // countEl.textContent = نحطو العدد الإجمالي ديال القطع
    // cart.reduce = كتجمع الكميات كاملة (qty) فـ رقم واحد
    countEl.textContent = cart.reduce((s, i) => s + i.qty, 0);

    // إلا السلة خاوية
    if (cart.length === 0) {

        // نعرضو رسالة "السلة فارغة" داخل السلة
        cartItems.innerHTML = `<div class="empty-cart">🛒 السلة فارغة</div>`;

    } else {

        // وإلا فيها منتجات، نبنيو HTML لكل منتج:
        cartItems.innerHTML = cart.map(item => `

            <div class="cart-item">

                <div>

                    <!-- سمية المنتج -->
                    <strong>${item.name}</strong><br>

                    <!-- الثمن × الكمية = المجموع ديال هاد المنتج -->
                    <small>${item.price} × ${item.qty} = ${item.price * item.qty} درهم</small>

                </div>

                <div style="display:flex;align-items:center;gap:5px">

                    <!-- زر النقصان (-) كينقص الكمية بواحد -->
                    <button class="remove-btn" onclick="changeQty(${item.id}, -1)">−</button>

                    <!-- الكمية الحالية -->
                    <span>${item.qty}</span>

                    <!-- زر الزيادة (+) كيزيد الكمية بواحد -->
                    <button class="remove-btn" style="background:#D8B27B;color:#3E2215" onclick="changeQty(${item.id}, 1)">+</button>

                </div>

            </div>

        `).join(""); // .join("") كتجمع كل البطاقات فـ نص واحد

    }

    // totalEl.textContent = نحطو المجموع الكلي
    // cart.reduce كتجمع (الثمن × الكمية) لكل منتج
    totalEl.textContent = cart.reduce((s, i) => s + i.price * i.qty, 0);

} // نهاية دالة updateCartUI


// ============================================================
// 8) فتح وإغلاق السلة الجانبية
// ============================================================

function toggleCart() {

    // classList.toggle("open") = تزيد/تشيل كلاس "open" على السلة الجانبية
    // ملي يكون فيها "open"، السلة كتزحف للشاشة
    document.getElementById("cart-sidebar").classList.toggle("open");

    // classList.toggle("active") = تزيد/تشيل كلاس "active" على الطبقة السوداء (Overlay)
    // باش نقدرو نسدو السلة ملي نضغطو برا
    document.getElementById("overlay").classList.toggle("active");

} // نهاية دالة toggleCart


// ============================================================
// 9) فتح نافذة تأكيد الطلب (Modal)
// ============================================================

function openCheckout() {

    // إلا السلة خاوية
    if (cart.length === 0) {

        // نطلعو تنبيه للزبون
        alert("🛒 السلة فارغة!");

        // ونخرجو من الدالة (ما نفتحوش النافذة)
        return;

    }

    // نحسبو المجموع الكلي
    const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

    // نحطو المجموع داخل النافذة (Modal)
    document.getElementById("modal-total").textContent = total;

    // نزيدو كلاس active باش نفتحو النافذة
    document.getElementById("checkout-modal").classList.add("active");

} // نهاية دالة openCheckout


// ============================================================
// 10) إغلاق نافذة تأكيد الطلب
// ============================================================

function closeModal() {

    // نشيلو كلاس active باش نسدو النافذة
    document.getElementById("checkout-modal").classList.remove("active");

} // نهاية دالة closeModal


// ============================================================
// 11) تأكيد الطلب وإرسالو لـ PHP (order.php)
// ============================================================

// async = باش نقدرو نستعملو await (نستناو رد الخادم)
async function confirmOrder() {

    // نجيبو الاسم اللي دخل الزبون فـ الخانة
    // .value = القيمة اللي مكتوبة
    // .trim() = نشيلو الفراغات من الأول والآخر
    const name = document.getElementById("customer-name").value.trim();

    // إلا الاسم خاوي
    if (!name) {

        // نطلعو تنبيه
        alert("⚠️ دخل الاسم ديالك أولاً");

        // ونخرجو
        return;

    }

    // try = نحاولو نرسلو الطلب، وإلا طاح شي خطأ نلقطوه فـ catch
    try {

        // fetch = كتصيفط طلب للخادم
        // "order.php" = الملف اللي غادي يعالج الطلب
        const res = await fetch("order.php", {

            // method: "POST" = طريقة الإرسال (كنرسلو بيانات)
            method: "POST",

            // headers = نقولو للخادم أن البيانات JSON
            headers: { "Content-Type": "application/json" },

            // body = البيانات اللي كنرسلو (محولة لنص JSON)
            body: JSON.stringify({

                // سمية الزبون
                customer_name: name,

                // لائحة المنتجات فـ السلة
                items: cart

            })

        });

        // نقراو الرد اللي رجع من PHP ونحولوه لـ JSON
        const data = await res.json();

        // إلا PHP قال success = true (الطلب تسجل بنجاح)
        if (data.success) {

            // نعرضو رسالة نجاح فيها رقم الطلب والمجموع
            alert(`✅ تم حفظ طلبك!\nرقم الطلب: #${data.order_id}\nالمجموع: ${data.total} درهم\n\nشكراً 🍫`);

            // نفرغو السلة (نرجعوها لائحة خاوية)
            cart = [];

            // نحفظو السلة الفارغة فـ localStorage
            saveCart();

            // نحدثو الواجهة
            updateCartUI();

            // نسدو نافذة تأكيد الطلب
            closeModal();

            // نسدو السلة الجانبية
            toggleCart();

        } else {

            // إلا PHP رجع خطأ، نعرضو الرسالة ديالو
            alert("❌ " + data.message);

        }

    } catch (e) {

        // إلا ما قدرناش نتواصلو مع الخادم (XAMPP مطفي مثلاً)
        alert("❌ خطأ في الاتصال بالخادم. تأكد من XAMPP.");

    }

} // نهاية دالة confirmOrder


// ============================================================
// 12) إشعار صغير (Toast) ملي يزيد منتج
// ============================================================

// دالة showToast كتاخد الرسالة (msg)
function showToast(msg) {

    // نصاوبو عنصر div جديد فـ الصفحة
    const t = document.createElement("div");

    // نحطو فيه النص ديال الرسالة
    t.textContent = msg;

    // نعطيوه تنسيق CSS مباشر (بلا ملف CSS):
    t.style.cssText = `

        position:fixed;       /* ثابت فـ الشاشة */
        bottom:20px;          /* 20px من التحت */
        right:20px;           /* 20px من اليمين */
        background:#3E2215;   /* اللون البني */
        color:#F8F4EC;        /* لون النص كريمي */
        padding:12px 20px;    /* الحشوة الداخلية */
        border-radius:10px;   /* الحواف مدورة */
        z-index:3000;         /* فوق كلشي */
        box-shadow:0 4px 15px rgba(0,0,0,0.3); /* ظل */
        border-right:4px solid #C8102E; /* خط أحمر على اليمين */

    `;

    // نضيفو الإشعار للصفحة (فـ body)
    document.body.appendChild(t);

    // setTimeout = بعد 2000 ميلي ثانية (2 ثواني) نمسحو الإشعار
    setTimeout(() => t.remove(), 2000);

} // نهاية دالة showToast


// ============================================================
// 13) تشغيل الفيديو أوتوماتيك (خاصة فـ الهاتف)
// ============================================================

// DOMContentLoaded = كيتنفذ ملي الصفحة تكمل التحميل
document.addEventListener("DOMContentLoaded", () => {

    // نجيبو الفيديو من HTML
    const video = document.getElementById("hero-video");

    // إلا لقينا الفيديو
    if (video) {

        // خاص الفيديو يكون muted (بلا صوت) باش المتصفحات يسمحو بالتشغيل الأوتوماتيكي
        video.muted = true;

        // دالة صغيرة نحاولو نشغلو الفيديو
        const tryPlay = () => {

            // video.play() = أمر تشغيل الفيديو
            // .catch = إلا المتصفح منع التشغيل، نديرو هادشي:
            video.play().catch(() => {

                // ملي المستخدم يضغط فـ أي بلاصة فـ الصفحة، نشغلو الفيديو
                // { once: true } = غير مرة واحدة
                document.body.addEventListener("click", () => {

                    // نحاولو نشغلو من جديد
                    video.play().catch(()=>{});

                }, { once: true });

            });

        };

        // ننفذو المحاولة
        tryPlay();

    }

});


// ============================================================
// 14) تشغيل أولي ملي كيتفتح الموقع
// ============================================================

// نحدثو واجهة السلة باش تبان الكميات المحفوظة من قبل
updateCartUI();
