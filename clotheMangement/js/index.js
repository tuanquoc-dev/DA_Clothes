document.addEventListener("DOMContentLoaded", () => {
    loadProducts();
});

function loadProducts() {
    api.get("/products")
        .then(res => renderProducts(res.data))
        .catch(err => console.error("Load product error:", err));
}

function renderProducts(products) {
    const container = document.getElementById("productList");
    container.innerHTML = "";

    products.forEach(p => {
        const imageUrl = p.image?.startsWith("http")
            ? p.image
            : `http://localhost:8080/images/${p.image}`;

        container.innerHTML += `
            <div class="col">
                <div class="card h-100 shadow-sm">
                    <img src="${imageUrl}"
                         class="card-img-top"
                         style="height:220px; object-fit:cover">

                    <div class="card-body d-flex flex-column gap-2">
                        <h6>${p.name}</h6>

                        <p class="text-danger fw-bold">
                            ${Number(p.price).toLocaleString()} ₫
                        </p>

                        <div>
                            <small>Màu:</small>
                            <strong>${p.color}</strong>
                        </div>

                        <div>
                            <small>Size:</small>
                            <strong>${p.size}</strong>
                        </div>

                        <small class="text-muted">
                            Tồn kho: ${p.quantity}
                        </small>

                        <input type="number"
                               id="qty-${p.id}"
                               class="form-control form-control-sm"
                               min="1"
                               max="${p.quantity}"
                               value="1">

                        <button class="btn btn-outline-primary mt-auto"
                                onclick="addToCart(${p.id})">
                            Thêm vào giỏ
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
}



function addToCart(productId) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const item = cart.find(p => p.id === productId);
    if (item) {
        item.quantity++;
    } else {
        cart.push({ id: productId, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Đã thêm vào giỏ hàng");
}
