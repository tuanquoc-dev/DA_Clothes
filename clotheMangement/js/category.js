function loadCategories() {
    document.getElementById("page-title").innerText = "Category Management";

    api.get("/categories")
        .then(res => {
            document.getElementById("content-area").innerHTML = `
                ${categorySearchHTML()}
                <button class="btn btn-success mb-3" onclick="showCategoryAddForm()">
                    <i class="fa fa-plus"></i> Add Category
                </button>

                <div id="categoryTable">
                    ${renderCategoryTable(res.data)}
                </div>

                ${categoryModalHTML()}
            `;
        })
        .catch(() => alert("Cannot load categories"));
}

function searchCategory() {
    const name = document.getElementById("searchCategoryName").value.trim();

    if (!name) {
        loadCategories();
        return;
    }

    api.get("/categories/search/name", {
        params: { name }
    }).then(res => {
        document.getElementById("categoryTable").innerHTML =
            renderCategoryTable(res.data);
    }).catch(() => alert("Search failed"));
}

function renderCategoryTable(categories) {
    let html = `
        <table class="table table-bordered align-middle">
            <thead class="table-dark">
                <tr>
                    <th width="80">ID</th>
                    <th>Name</th>
                    <th width="150">Action</th>
                </tr>
            </thead>
            <tbody>
    `;

    categories.forEach(c => {
        html += `
            <tr>
                <td>${c.id}</td>
                <td>${c.name}</td>
                <td>
                    <button class="btn btn-sm btn-primary"
                        onclick='showCategoryEditForm(${JSON.stringify(c)})'>
                        Edit
                    </button>
                    <button class="btn btn-sm btn-danger"
                        onclick="deleteCategory(${c.id})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    });

    return html + "</tbody></table>";
}

function categorySearchHTML() {
    return `
        <div class="row mb-3">
            <div class="col-md-10">
                <input id="searchCategoryName" class="form-control"
                       placeholder="Search category by name">
            </div>
            <div class="col-md-2 d-grid">
                <button class="btn btn-primary" onclick="searchCategory()">
                    <i class="fa fa-search"></i>
                </button>
            </div>
        </div>
    `;
}

function categoryModalHTML() {
    return `
        <div class="modal fade" id="categoryModal" tabindex="-1">
            <div class="modal-dialog">
                <div class="modal-content">
                    <form id="categoryForm">
                        <div class="modal-header">
                            <h5 class="modal-title" id="categoryModalLabel"></h5>
                            <button type="button" class="btn-close"
                                    data-bs-dismiss="modal"></button>
                        </div>

                        <div class="modal-body">
                            <input type="hidden" id="categoryId">

                            <label class="form-label">Category Name</label>
                            <input id="categoryName"
                                   class="form-control"
                                   required>
                        </div>

                        <div class="modal-footer">
                            <button class="btn btn-secondary"
                                    data-bs-dismiss="modal">Cancel</button>
                            <button class="btn btn-primary"
                                    type="submit">Save</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    `;
}

function showCategoryAddForm() {
    document.getElementById("categoryForm").reset();
    document.getElementById("categoryId").value = "";
    document.getElementById("categoryModalLabel").innerText = "Add Category";

    new bootstrap.Modal(document.getElementById("categoryModal")).show();

    bindCategoryForm();
}

function showCategoryEditForm(category) {
    document.getElementById("categoryId").value = category.id;
    document.getElementById("categoryName").value = category.name;
    document.getElementById("categoryModalLabel").innerText = "Edit Category";

    new bootstrap.Modal(document.getElementById("categoryModal")).show();

    bindCategoryForm();
}

function bindCategoryForm() {
    const form = document.getElementById("categoryForm");

    form.onsubmit = function (e) {
        e.preventDefault();

        const id = document.getElementById("categoryId").value;
        const category = {
            name: document.getElementById("categoryName").value
        };

        const request = id
            ? api.put(`/categories/${id}`, category)
            : api.post("/categories", category);

        request.then(() => {
            bootstrap.Modal.getInstance(
                document.getElementById("categoryModal")
            ).hide();
            loadCategories();
        }).catch(() => alert("Save failed"));
    };
}

function deleteCategory(id) {
    if (!confirm("Delete this category?")) return;

    api.delete(`/categories/${id}`)
        .then(() => loadCategories())
        .catch(() => alert("Delete failed"));
}
