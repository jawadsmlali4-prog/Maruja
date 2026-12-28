let cart = JSON.parse(localStorage.getItem("marujaCart")) || [];

function filterCategory(cat, btn) {
    document.querySelectorAll(".category-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    document.querySelectorAll(".product-card").forEach(card => {
        if (cat === "all" || card.dataset.category === cat) {
            card.style.display = "";
        } else {
            card.style.display = "none";
        }
    });
}

function addToCart(btn) {
    const id = parseInt(btn.dataset.id);
    const name = btn.dataset.name;
    const price = parseFloat(btn.dataset.price);

    const existing = cart.find(i => i.id === id);
    if (existing) {
        existing.qty++;
    } else {
        cart.push({ id, name, price, qty: 1 });
    }
    saveCart();
    updateCartUI();
    showToast(`${name} أضيف للسلة ✅`);
}

function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    saveCart();
    updateCartUI();
}

function changeQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) removeFromCart(id);
    else {
        saveCart();
        updateCartUI();
    }
}

function saveCart() {
    localStorage.setItem("marujaCart", JSON.stringify(cart));
}

function updateCartUI() {
    const cartItems = document.getElementById("cart-items");
    const totalEl = document.getElementById("cart-total");
    const countEl = document.getElementById("cart-count");

    countEl.textContent = cart.reduce((s, i) => s + i.qty, 0);

    if (cart.length === 0) {
        cartItems.innerHTML = `<div class="empty-cart">🛒 السلة فارغة</div>`;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong><br>
                    <small>${item.price} × ${item.qty} = ${item.price * item.qty} درهم</small>
                </div>
                <div style="display:flex;align-items:center;gap:5px">
                    <button class="remove-btn" onclick="changeQty(${item.id}, -1)">−</button>
                    <span>${item.qty}</span>
                    <button class="remove-btn" style="background:#D8B27B;color:#3E2215" onclick="changeQty(${item.id}, 1)">+</button>
                </div>
            </div>
        `).join("");
    }

    totalEl.textContent = cart.reduce((s, i) => s + i.price * i.qty, 0);
}

function toggleCart() {
    document.getElementById("cart-sidebar").classList.toggle("open");
    document.getElementById("overlay").classList.toggle("active");
}

function openCheckout() {
    if (cart.length === 0) {
        alert("🛒 السلة فارغة!");
        return;
    }
    const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
    document.getElementById("modal-total").textContent = total;
    document.getElementById("checkout-modal").classList.add("active");
}

function closeModal() {
    document.getElementById("checkout-modal").classList.remove("active");
}

async function confirmOrder() {
    const name = document.getElementById("customer-name").value.trim();
    if (!name) {
        alert("⚠️ دخل الاسم ديالك أولاً");
        return;
    }

    try {
        const res = await fetch("order.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                customer_name: name,
                items: cart
            })
        });

        const data = await res.json();

        if (data.success) {
            alert(`✅ تم حفظ طلبك!\nرقم الطلب: #${data.order_id}\nالمجموع: ${data.total} درهم\n\nشكراً 🍫`);
            cart = [];
            saveCart();
            updateCartUI();
            closeModal();
            toggleCart();
        } else {
            alert("❌ " + data.message);
        }
    } catch (e) {
        alert("❌ خطأ في الاتصال بالخادم. تأكد من XAMPP.");
    }
}

function showToast(msg) {
    const t = document.createElement("div");
    t.textContent = msg;
    t.style.cssText = `
        position:fixed;bottom:20px;right:20px;background:#3E2215;
        color:#F8F4EC;padding:12px 20px;border-radius:10px;
        z-index:3000;box-shadow:0 4px 15px rgba(0,0,0,0.3);
        border-right:4px solid #C8102E;
    `;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2000);
}

document.addEventListener("DOMContentLoaded", () => {
    const video = document.getElementById("hero-video");
    if (video) {
        video.muted = true;
        const tryPlay = () => {
            video.play().catch(() => {
                document.body.addEventListener("click", () => {
                    video.play().catch(()=>{});
                }, { once: true });
            });
        };
        tryPlay();
    }
});

updateCartUI();