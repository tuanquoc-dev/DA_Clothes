function loadProducts() {
  document.getElementById("page-title").innerText = "Product Management";

  api
    .get("/products")
    .then((res) => {
      let html = `
            <div class="container-fluid">

                <!-- SEARCH BAR -->
                <div class="row mb-3">
                    <div class="col-md-4">
                        <input id="searchName" class="form-control"
                               placeholder="Search by name">
                    </div>

                    <div class="col-md-3">
                        <input id="searchCategoryId" type="number"
                               class="form-control"
                               placeholder="Category ID">
                    </div>

                    <div class="col-md-2">
                        <input id="minPrice" type="number"
                               class="form-control"
                               placeholder="Min price">
                    </div>

                    <div class="col-md-2">
                        <input id="maxPrice" type="number"
                               class="form-control"
                               placeholder="Max price">
                    </div>

                    <div class="col-md-1 d-grid">
                        <button class="btn btn-primary"
                                onclick="searchProducts()">
                            <i class="fa fa-search"></i>
                        </button>
                    </div>
                </div>

                <!-- ADD BUTTON -->
                <button class="btn btn-success mb-3"
                        onclick="showFormAdd()">
                    <i class="fa fa-plus"></i> Add Product
                </button>

                <div class="table-responsive overflow-auto"
                     style="max-height:70vh">

                    <table class="table table-bordered table-hover align-middle mb-0">
                        <thead class="table-dark sticky-top">
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Image</th>
                                <th>Quantity</th>
                                <th>Size</th>
                                <th>Price</th>
                                <th>Category</th>
                                <th width="150">Action</th>
                            </tr>
                        </thead>
                        <tbody>
            `;

      res.data.forEach((p) => {
        html += `
                    <tr>
                        <td>${p.id}</td>
                        <td>${p.name}</td>
                        <td>
                            <img src="${p.image}"
                                 class="img-thumbnail"
                                 style="width:60px">
                        </td>
                        <td>${p.quantity}</td>
                        <td>${p.size}</td>
                        <td>${p.price.toLocaleString()} đ</td>
                        <td>${p.category ? p.category.name : ""}</td>
                        <td>
                            <div class="d-flex gap-1">
                                <button class="btn btn-sm btn-primary"
                                    onclick='showFormEdit(${JSON.stringify(
                                      p
                                    )})'>
                                    Edit
                                </button>
                                <button class="btn btn-sm btn-danger"
                                    onclick="deleteProduct(${p.id})">
                                    Delete
                                </button>
                            </div>
                        </td>
                    </tr>
                `;
      });

      html += `
                        </tbody>
                    </table>
                </div>

                ${productModalHTML()}
            </div>
            `;

      document.getElementById("content-area").innerHTML = html;
    })
    .catch((err) => {
      console.error(err);
      alert("Cannot load products");
    });
}

function productModalHTML() {
  return `
    <div class="modal fade" id="productModal" tabindex="-1">
        <div class="modal-dialog modal-lg">
            <div class="modal-content">
                <form id="productForm">
                    <div class="modal-header">
                        <h5 class="modal-title" id="productModalLabel"></h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>

                    <div class="modal-body">
                        <input type="hidden" id="productId">

                        <div class="row g-3">
                            <div class="col-md-6">
                                <label class="form-label">Name</label>
                                <input id="productName" class="form-control" required>
                            </div>

                            <div class="col-md-6">
                                <label class="form-label">Image URL</label>
                                <input id="productImage" class="form-control">
                            </div>

                            <div class="col-md-4">
                                <label class="form-label">Quantity</label>
                                <input type="number" id="productQuantity" class="form-control" required>
                            </div>

                            <div class="col-md-4">
                                <label class="form-label">Size</label>
                                <select id="productSize" class="form-select">
                                    <option>S</option>
                                    <option>M</option>
                                    <option>L</option>
                                    <option>XL</option>
                                </select>
                            </div>

                            <div class="col-md-4">
                                <label class="form-label">Price</label>
                                <input type="number" id="productPrice" class="form-control" required>
                            </div>

                            <div class="col-md-12">
                                <label class="form-label">Category ID</label>
                                <input type="number" id="productCategoryId" class="form-control">
                            </div>
                        </div>
                    </div>

                    <div class="modal-footer">
                        <button class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                        <button class="btn btn-primary" type="submit">Save</button>
                    </div>
                </form>
            </div>
        </div>
    </div>
    `;
}

function showFormAdd() {
  document.getElementById("productForm").reset();
  document.getElementById("productId").value = "";
  document.getElementById("productModalLabel").innerText = "Add Product";

  new bootstrap.Modal(document.getElementById("productModal")).show();

  bindProductForm();
}

function showFormEdit(product) {
  document.getElementById("productId").value = product.id;
  document.getElementById("productName").value = product.name;
  document.getElementById("productImage").value = product.image;
  document.getElementById("productQuantity").value = product.quantity;
  document.getElementById("productSize").value = product.size;
  document.getElementById("productPrice").value = product.price;
  document.getElementById("productCategoryId").value = product.category
    ? product.category.id
    : "";

  document.getElementById("productModalLabel").innerText = "Edit Product";

  new bootstrap.Modal(document.getElementById("productModal")).show();

  bindProductForm();
}

function bindProductForm() {
  const form = document.getElementById("productForm");

  form.onsubmit = function (e) {
    e.preventDefault();

    const id = document.getElementById("productId").value;

    const product = {
      name: document.getElementById("productName").value,
      image: document.getElementById("productImage").value,
      quantity: Number(document.getElementById("productQuantity").value),
      size: document.getElementById("productSize").value,
      price: Number(document.getElementById("productPrice").value),
      category: {
        id: Number(document.getElementById("productCategoryId").value),
      },
    };

    const request = id
      ? api.put(`/products/${id}`, product)
      : api.post("/products", product);

    request
      .then(() => {
        bootstrap.Modal.getInstance(
          document.getElementById("productModal")
        ).hide();
        loadProducts();
      })
      .catch((err) => {
        console.error(err);
        alert("Save failed");
      });
  };
}

function deleteProduct(id) {
  if (!confirm("Delete this product?")) return;

  api
    .delete(`/products/${id}`)
    .then(() => loadProducts())
    .catch((err) => {
      console.error(err);
      alert("Delete failed");
    });
}

function searchProducts() {
  const name = document.getElementById("searchName").value.trim();
  const categoryId = document.getElementById("searchCategoryId").value;
  const min = document.getElementById("minPrice").value;
  const max = document.getElementById("maxPrice").value;

  let request;

  if (name) {
    request = api.get("/products/search/name", {
      params: { name: name },
    });
  } else if (categoryId) {
    request = api.get(`/products/search/category/${categoryId}`);
  } else if (min && max) {
    request = api.get("/products/search/price", {
      params: { min: min, max: max },
    });
  } else {
    loadProducts();
    return;
  }

  request
    .then((res) => renderProductTable(res.data))
    .catch((err) => {
      console.error(err);
      alert("Search failed");
    });
}

function renderProductTable(products) {
  let html = `
        <table class="table table-bordered align-middle">
            <thead class="table-dark">
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Image</th>
                    <th>Qty</th>
                    <th>Size</th>
                    <th>Price</th>
                    <th>Category</th>
                    <th width="150">Action</th>
                </tr>
            </thead>
            <tbody>
    `;

  products.forEach((p) => {
    html += `
            <tr>
                <td>${p.id}</td>
                <td>${p.name}</td>
                <td><img src="${p.image}" width="60"></td>
                <td>${p.quantity}</td>
                <td>${p.size}</td>
                <td>${p.price.toLocaleString()} đ</td>
                <td>${p.category ? p.category.name : ""}</td>
                <td>
                    <button class="btn btn-sm btn-primary"
                        onclick='showFormEdit(${JSON.stringify(p)})'>
                        Edit
                    </button>
                    <button class="btn btn-sm btn-danger"
                        onclick="deleteProduct(${p.id})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
  });

  html += "</tbody></table>";

  document.getElementById("content-area").innerHTML =
    document.getElementById("content-area").innerHTML.split("<table")[0] + html;
}
