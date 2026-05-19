document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;

  if (username === "" || password === "") {
    alert("Username dan password harus diisi!");
  } else {
    alert("Login berhasil, selamat datang " + username + "!");

    document.querySelector(".login-section").style.display = "none";

    document.getElementById("home").scrollIntoView({
      behavior: "smooth"
    });
  }
});

function orderProduk(namaProduk) {
  let jumlah = prompt("Masukkan jumlah beli untuk " + namaProduk);

  if (jumlah === null) return;

  if (jumlah === "" || isNaN(jumlah) || jumlah <= 0) {
    alert("Jumlah tidak valid!");
    return;
  }

  alert(
  "Pesanan berhasil!\n\n" +
  "Produk: " + namaProduk + "\n" +
  "Jumlah: " + jumlah + "\n\n" +
  "Terima kasih telah belanja di Gen-Zum 😊\nSelamat menikmati!"
);

}


function logout() {
  alert("Anda berhasil logout!");

  // tampilkan login lagi
  document.querySelector(".login-section").style.display = "flex";

  // scroll ke login
  document.querySelector(".login-section").scrollIntoView({
    behavior: "smooth"
  });
}