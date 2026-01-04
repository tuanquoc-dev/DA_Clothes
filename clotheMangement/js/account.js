// ================= LOAD USERS =================
function loadAccounts() {
  document.getElementById("page-title").innerText = "Account Management";

  api
    .get("/admin/users")
    .then((res) => {
      let html = `
                <button class="btn btn-success mb-3" onclick="showAddAccount()">
                    <i class="fa fa-plus"></i> Add Account
                </button>

                <table class="table table-bordered align-middle">
                    <thead class="table-dark">
                        <tr>
                            <th>ID</th>
                            <th>Username</th>
                            <th>Roles</th>
                            <th>Enabled</th>
                            <th width="150">Action</th>
                        </tr>
                    </thead>
                    <tbody>
            `;

      res.data.forEach((u) => {
        html += `
                    <tr>
                        <td>${u.id}</td>
                        <td>${u.username}</td>
                        <td>${u.roles.map((r) => r.name).join(", ")}</td>
                        <td>${u.enabled ? "Active" : "Disabled"}</td>
                        <td>
                            <button class="btn btn-sm btn-primary"
                                onclick='showEditAccount(${JSON.stringify(u)})'>
                                Edit
                            </button>
                            <button class="btn btn-sm btn-danger"
                                onclick="deleteAccount(${u.id})">
                                Delete
                    </button>
                        </td>
                    </tr>
                `;
      });

      html += `
                    </tbody>
                </table>

                ${accountModalHTML()}
            `;

      document.getElementById("content-area").innerHTML = html;
    })
    .catch((err) => {
      console.error(err);
      alert("Cannot load accounts");
    });
}

function accountModalHTML() {
  return `
    <div class="modal fade" id="accountModal" tabindex="-1">
        <div class="modal-dialog">
            <div class="modal-content">
                <form id="accountForm">
                    <div class="modal-header">
                        <h5 class="modal-title" id="accountModalLabel"></h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>

                    <div class="modal-body">
                        <input type="hidden" id="accountId">

                        <div class="mb-3">
                            <label class="form-label">Username</label>
                            <input id="accountUsername" class="form-control" required>
                        </div>

                        <div class="mb-3">
                            <label class="form-label">Password</label>
                            <input type="password" id="accountPassword" class="form-control">
                        </div>

                        <div class="mb-3">
                            <label class="form-label">Confirm Password</label>
                            <input type="password" id="accountConfirmPassword" class="form-control">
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

function showAddAccount() {
  document.getElementById("accountForm").reset();
  document.getElementById("accountId").value = "";
  document.getElementById("accountUsername").disabled = false;

  document.getElementById("accountModalLabel").innerText = "Add Account";
  new bootstrap.Modal(document.getElementById("accountModal")).show();

  bindAccountForm(true);
}

function showEditAccount(user) {
  document.getElementById("accountId").value = user.id;
  document.getElementById("accountUsername").value = user.username;
  document.getElementById("accountUsername").disabled = true;

  document.getElementById("accountPassword").value = "";
  document.getElementById("accountConfirmPassword").value = "";

  document.getElementById("accountModalLabel").innerText = "Edit Account";
  new bootstrap.Modal(document.getElementById("accountModal")).show();

  bindAccountForm(false);
}

function bindAccountForm(isCreate) {
  const form = document.getElementById("accountForm");

  form.onsubmit = function (e) {
    e.preventDefault();

    const id = document.getElementById("accountId").value;

    const user = {
      username: document.getElementById("accountUsername").value,
      password: document.getElementById("accountPassword").value,
      confirmPassword: document.getElementById("accountConfirmPassword").value,
    };

    const request = isCreate
      ? api.post("/register", user)
      : api.put(`/users/${id}`, user);

    request
      .then(() => {
        bootstrap.Modal.getInstance(
          document.getElementById("accountModal")
        ).hide();
        loadAccounts();
      })
      .catch((err) => {
        console.error(err);
        alert("Save account failed");
      });
  };
}

function deleteAccount(id) {
  if (!confirm("Delete this account?")) return;

  api
    .delete(`/admin/users/${id}`)
    .then(() => loadAccounts())
    .catch((err) => {
      console.error(err);
      alert("Delete failed");
    });
}
