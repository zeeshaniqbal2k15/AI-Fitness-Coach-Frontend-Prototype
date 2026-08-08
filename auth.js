function register() {

    const name = document.getElementById("regName").value;
    const email = document.getElementById("regEmail").value;
    const password = document.getElementById("regPassword").value;

    if (!name || !email || !password) {
        showMessage("Please fill all fields.", "danger");
        return;
    }

    const user = {
        name: name,
        email: email,
        password: password
    };

    localStorage.setItem("fitnessUser", JSON.stringify(user));

    showMessage("Registration successful!", "success");

    showLogin();
}


function login() {

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const user =
        JSON.parse(localStorage.getItem("fitnessUser"));

    if (!user) {
        showMessage("No account found.", "danger");
        return;
    }

    if (email === user.email && password === user.password) {

        localStorage.setItem("isLoggedIn", "true");

        showMessage("Login successful!", "success");

    } else {

        showMessage("Invalid email or password.", "danger");
    }
}


function showLogin() {

    document.getElementById("registerForm")
        .classList.add("d-none");

    document.getElementById("loginForm")
        .classList.remove("d-none");
}


function showRegister() {

    document.getElementById("registerForm")
        .classList.remove("d-none");

    document.getElementById("loginForm")
        .classList.add("d-none");
}


function showMessage(message, type) {

    document.getElementById("message").innerHTML =
        `<div class="alert alert-${type} mt-3">
            ${message}
        </div>`;
}