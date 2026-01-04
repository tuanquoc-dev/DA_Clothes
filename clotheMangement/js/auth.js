document.addEventListener("DOMContentLoaded", () => {
    renderAuthHeader();
});

function renderAuthHeader() {
    const authArea = document.getElementById("authArea");
    if (!authArea) return; // CHỐNG LỖI NULL

    const token = localStorage.getItem("token");
    const username = localStorage.getItem("username");

    if (!token) {
        authArea.innerHTML = `
            <a href="login.html" class="btn btn-outline-primary btn-sm me-2">
                Login
            </a>
            <a href="register.html" class="btn btn-primary btn-sm">
                Sign up
            </a>
        `;
    } else {
        authArea.innerHTML = `
            <span class="me-2 text-muted">
                Xin chào, <strong>${username}</strong>
            </span>
            <button class="btn btn-outline-danger btn-sm" onclick="logout()">
                Logout
            </button>
        `;
    }
}

/* ================= LOGIN ================= */
function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    axios.post(API_URL + "/login", { username, password })
        .then(res => {
            const data = res.data;

            localStorage.setItem("token", data.accessToken);
            localStorage.setItem("username", data.username);
            localStorage.setItem("userId", data.id);

            const roles = data.roles.map(r => r.authority);

            if (roles.includes("ROLE_ADMIN")) {
                window.location.href = "admin.html";
            } else {
                window.location.href = "index.html";
            }
        })
        .catch(() => {
            alert("Sai tài khoản hoặc mật khẩu");
        });
}

/* ================= LOGOUT ================= */
function logout() {
    localStorage.clear();
    window.location.href = "index.html";
}

/* ================= REGISTER ================= */
function register() {
    axios.post(API_URL + "/register", {
        username: username.value,
        password: password.value,
        confirmPassword: confirmPassword.value
    })
    .then(() => {
        alert("Register success!");
        window.location.href = "login.html";
    })
    .catch(() => {
        alert("Register failed!");
    });
}
