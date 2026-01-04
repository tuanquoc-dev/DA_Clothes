function loadOrders() {
  document.getElementById("page-title").innerText = "Order Management";

  api
    .get("/orders")
    .then((res) => {
      document.getElementById("content-area").innerHTML = `
            ${orderSearchHTML()}
            <div id="orderTable">
                ${renderOrderTable(res.data)}
            </div>
            ${orderDetailModalHTML()}
        `;
    })
    .catch(() => alert("Cannot load orders"));
}

function searchOrders() {
  const status = document.getElementById("searchStatus").value.trim();
  const userId = document.getElementById("searchUserId").value;
  const date = document.getElementById("searchDate").value;

  let request;

  if (status) {
    request = api.get("/orders/search/status", {
      params: { status },
    });
  } else if (userId) {
    request = api.get(`/orders/search/user/${userId}`);
  } else if (date) {
    request = api.get("/orders/search/date", {
      params: { date },
    });
  } else {
    loadOrders();
    return;
  }

  request
    .then((res) => {
      document.getElementById("orderTable").innerHTML = renderOrderTable(
        res.data
      );
    })
    .catch((err) => {
      console.error(err);
      alert("Search failed");
    });
}

function renderOrderTable(orders) {
  let html = `
        <table class="table table-bordered align-middle">
            <thead class="table-dark">
                <tr>
                    <th>ID</th>
                    <th>User</th>
                    <th>Date</th>
                    <th>Address</th>
                    <th>Status</th>
                    <th width="180">Action</th>
                </tr>
            </thead>
            <tbody>
    `;

  orders.forEach((o) => {
    html += `
            <tr>
                <td>${o.id}</td>
                <td>${o.user?.username || ""}</td>
                <td>${o.orderDate ? new Date(o.orderDate).toLocaleDateString() : ""}</td>
                <td>${o.address}</td>
                <td>${o.status}</td>
                <td>
                    <button class="btn btn-info btn-sm"
                        onclick="loadOrderDetail(${o.id})">
                        Detail
                    </button>
                    <button class="btn btn-danger btn-sm"
                        onclick="deleteOrder(${o.id})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
  });

  return html + "</tbody></table>";
}

function orderSearchHTML() {
  return `
        <div class="row mb-3">
            <div class="col-md-3">
                    <select id="searchStatus" class="form-select">
                        <option></option>
                        <option>NEW</option>
                        <option>DONE</option>
                        <option>SHIPPED</option>
                        <option>CANCELED</option>
                    </select>
            </div>

            <div class="col-md-3">
                <input id="searchUserId" class="form-control"
                       placeholder="User ID">
            </div>

            <div class="col-md-3">
                <input type="date" id="searchDate" class="form-control">
            </div>

            <div class="col-md-3 d-grid">
                <button class="btn btn-primary"
                        onclick="searchOrders()">
                    Search
                </button>
            </div>
        </div>
    `;
}

function deleteOrder(id) {
  if (!confirm("Delete this order?")) return;

  api
    .delete(`/orders/${id}`)
    .then(() => loadOrders())
    .catch(() => alert("Delete failed"));
}

function loadOrderDetail(orderId) {
  api
    .get(`/orderDetails/orders/${orderId}`)
    .then((res) => {
      document.getElementById("orderDetailContent").innerHTML =
        renderOrderDetailTable(res.data);

      new bootstrap.Modal(document.getElementById("orderDetailModal")).show();
    })
    .catch(() => alert("Cannot load order detail"));
}

function renderOrderDetailTable(details) {
  let html = `
        <table class="table table-bordered">
            <thead class="table-dark">
                <tr>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Total</th>
                </tr>
            </thead>
            <tbody>
    `;

  details.forEach((d) => {
    html += `
            <tr>
                <td>${d.productName}</td>
                <td>${d.price.toLocaleString()} đ</td>
                <td>${d.quantity}</td>
                <td>${(d.price * d.quantity).toLocaleString()} đ</td>
            </tr>
        `;
  });

  return html + "</tbody></table>";
}

function orderDetailModalHTML() {
  return `
        <div class="modal fade" id="orderDetailModal" tabindex="-1">
            <div class="modal-dialog modal-lg">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Order Detail</h5>
                        <button class="btn-close"
                                data-bs-dismiss="modal"></button>
                    </div>

                    <div class="modal-body" id="orderDetailContent">
                    </div>
                </div>
            </div>
        </div>
    `;
}
