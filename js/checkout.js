function rupiah(number) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(number);
}

// Mengambil keranjang
let cart = JSON.parse(
    localStorage.getItem("pasarku_cart")
) || [];

// Waktu promo
const promoMulai = new Date(2026, 10, 12, 9, 0, 0);
const promoSelesai = new Date(2026, 10, 12, 21, 0, 0);

// Mengecek apakah promo aktif
function promoAktif() {

    const sekarang = new Date();

    return sekarang >= promoMulai &&
           sekarang < promoSelesai;
}

// Menghitung total belanja
function hitungTotal() {

    let subtotal = 0;

    cart.forEach(item => {
        subtotal += item.price * item.quantity;
    });

    let diskon = 0;

    if (promoAktif()) {
        diskon = subtotal * 0.50;
    }

    const total = subtotal - diskon;

    return {
        subtotal: subtotal,
        diskon: diskon,
        total: total
    };
}

// Menampilkan checkout
function tampilkanCheckout() {

    const checkoutItems =
        document.getElementById("checkoutItems");

    const totalHarga =
        document.getElementById("totalHarga");

    checkoutItems.innerHTML = "";

    cart.forEach(item => {

        const subtotal =
            item.price * item.quantity;

        checkoutItems.innerHTML += `
            <div>
                <p>${item.name}</p>
                <p>Jumlah: ${item.quantity}</p>
                <p>${rupiah(subtotal)}</p>
            </div>
        `;

    });

    const hasil = hitungTotal();

    totalHarga.innerHTML = `
        <p>Subtotal: ${rupiah(hasil.subtotal)}</p>

        <p style="color:green">
            Diskon FLASH SALE 50%:
            -${rupiah(hasil.diskon)}
        </p>

        <h3>
            Total Bayar: ${rupiah(hasil.total)}
        </h3>
    `;

}

tampilkanCheckout();

// Proses pesanan
const checkoutForm =
    document.getElementById("checkoutForm");

checkoutForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) {
        alert("Keranjang masih kosong!");
        return;
    }

    const nama =
        document.getElementById("nama").value;

    const telepon =
        document.getElementById("telepon").value;

    const alamat =
        document.getElementById("alamat").value;

    const pembayaran =
        document.getElementById("pembayaran").value;

    // Hitung ulang saat pesanan dibuat
    const hasil = hitungTotal();

    const pesanan = {

        nama: nama,
        telepon: telepon,
        alamat: alamat,
        pembayaran: pembayaran,

        produk: cart,

        subtotal: hasil.subtotal,
        diskon: hasil.diskon,
        promo: promoAktif() ? "FLASH SALE 50%" : "Tidak ada",
        total: hasil.total

    };

    let riwayat = JSON.parse(
        localStorage.getItem("pasarku_pesanan")
    ) || [];

    riwayat.push(pesanan);

    localStorage.setItem(
        "pasarku_pesanan",
        JSON.stringify(riwayat)
    );

    localStorage.removeItem("pasarku_cart");

    alert("Pesanan berhasil dibuat!");

    window.location.href = "index.html";

});