document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (username.trim() === "" || password.trim() === "") {
        alert("Username atau Password tidak boleh kosong.");
    } else {
        window.location.href = "https://www.instagram.com/vrenzhen_?igsh=bjVhZWJ2bGZ3cGRv";
    }
});