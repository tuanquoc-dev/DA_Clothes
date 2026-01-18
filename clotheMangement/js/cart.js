let CART = null;

/* =========================
   LOAD CART
========================= */
async function loadCart() {
    try {
        const res = await api.get("/carts/me");
        CART = res.data;
        renderCart();
    } catch (e) {
        console.error("LOAD CART ERROR", e);
        handleAuthError(e);
    }
}

/* =========================
   RENDER CART
========================= */
function renderCart() {

    const tbody = document.getElementById("cartBody");
    const emptyCart = document.getElementById("emptyCart");
    const totalEl = document.getElementById("cartTotal");

    if (!tbody || !CART) return;

    tbody.innerHTML = "";

    if (!CART.items || CART.items.length === 0) {
        emptyCart?.classList.remove("d-none");
        if (totalEl) totalEl.innerText = "0 ₫";
        return;
    }

    emptyCart?.classList.add("d-none");

    let total = 0;

    CART.items.forEach(item => {
        const subtotal = item.price * item.quantity;
        total += subtotal;

        tbody.innerHTML += `
            <tr>
                <td>${item.product.name}</td>
                <td>${formatMoney(item.price)}</td>
                <td>
                    <input type="number"
                           min="1"
                           value="${item.quantity}"
                           class="form-control form-control-sm"
                           onchange="updateQty(${item.product.id}, this.value)">
                </td>
                <td>${formatMoney(subtotal)}</td>
                <td>
                    <button class="btn btn-sm btn-danger"
                            onclick="removeItem(${item.product.id})">
                        Xóa
                    </button>
                </td>
            </tr>
        `;
    });

    if (totalEl) totalEl.innerText = formatMoney(total);
}

/* =========================
   ADD TO CART
========================= */
window.addToCart = async function (productId) {

    if (!localStorage.getItem("token")) {
        alert("Bạn chưa đăng nhập");
        return;
    }

    try {
        await api.post("/carts/items", {
            productId: productId,
            quantity: 1
        });

        alert("Đã thêm vào giỏ hàng");
        loadCart();

    } catch (e) {
        console.error("ADD TO CART ERROR", e);
        handleAuthError(e);
    }
};

/* =========================
   UPDATE QUANTITY
========================= */
async function updateQty(productId, quantity) {

    quantity = Number(quantity);
    if (quantity <= 0) return;

    try {
        await api.post("/carts/items", {
            productId: productId,
            quantity: quantity
        });

        loadCart();

    } catch (e) {
        console.error("UPDATE QTY ERROR", e);
        handleAuthError(e);
    }
}

/* =========================
   REMOVE ITEM (SET QTY = -CURRENT)
========================= */
async function removeItem(productId) {

    const item = CART.items.find(i => i.product.id === productId);
    if (!item) return;

    try {
        await api.delete("/carts/items", {
            productId: productId,
            quantity: -item.quantity
        });

        loadCart();

    } catch (e) {
        console.error("REMOVE ITEM ERROR", e);
        handleAuthError(e);
    }
}

/* =========================
   CHECKOUT
========================= */
async function checkout() {

    if (!confirm("Xác nhận thanh toán?")) return;

    try {
        const res = await api.post("/carts/checkout");
        alert("Thanh toán thành công");
        console.log("ORDER:", res.data);

        CART = null;
        loadCart();

    } catch (e) {
        console.error("CHECKOUT ERROR", e);
        handleAuthError(e);
    }
}

/* =========================
   AUTH ERROR HANDLER
========================= */
function handleAuthError(e) {
    if (e.response?.status === 401) {
        alert("Phiên đăng nhập đã hết hạn");
        localStorage.removeItem("token");
        window.location.href = "/login.html";
    } else {
        alert(e.response?.data || "Có lỗi xảy ra");
    }
}

/* =========================
   UTILS
========================= */
function formatMoney(number) {
    return new Intl.NumberFormat("vi-VN").format(number) + " ₫";
}

/* =========================
   INIT
========================= */
document.addEventListener("DOMContentLoaded", () => {
    if (localStorage.getItem("token")) {
        loadCart();
    }
});
