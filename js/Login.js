// Membuat akun demo
const akunDemo = {
    email: "olip@gmail.com",
    password: "12345"
};

// Mengambil form login
const loginForm = document.getElementById("loginForm");

// Mengambil tempat pesan
const loginMessage = document.getElementById("loginMessage");

// Menjalankan proses login
loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Mengambil email dan password
    const email = document.getElementById("email").value.trim();

    const password = document.getElementById("password").value;

    // Memeriksa email dan password
if (
    email === akunDemo.email &&
    password === akunDemo.password
) {

    // Menyimpan status login
    localStorage.setItem(
        "pasarku_user",
        JSON.stringify({ email: email })
    );

    loginMessage.textContent = "Login Berhasil!";

    // Kembali ke halaman utama Toko Baju
    setTimeout(function() {

        window.location.href = "index.html";

    }, 900);

} else {

    loginMessage.textContent =
        "Email atau Password Salah!";

}

});