
// FLASH SALE Toko Baju
// Jadwal promo: 12 November 2026, 09.00-21.00 WIB

const promoMulai = new Date(2026, 10, 12, 9, 0, 0).getTime();
const promoSelesai = new Date(2026, 10, 12, 21, 0, 0).getTime();

function jalankanPromo() {
    const sekarang = Date.now();

    const status = document.getElementById("promoStatus");
    const countdown = document.getElementById("promoCountdown");

    if (!status || !countdown) {
        console.error("Elemen promoStatus atau promoCountdown tidak ditemukan!");
        return;
    }

    let target;

    if (sekarang < promoMulai) {
        status.textContent = "PROMO AKAN DIMULAI";
        target = promoMulai;
    } else if (sekarang < promoSelesai) {
        status.textContent = "FLASH SALE SEDANG BERLANGSUNG!";
        target = promoSelesai;
    } else {
        status.textContent = "PROMO TELAH BERAKHIR";
        countdown.textContent = "00:00:00";
        return;
    }

    const sisa = Math.max(0, target - sekarang);

    const hari = Math.floor(sisa / 86400000);
    const jam = Math.floor((sisa % 86400000) / 3600000);
    const menit = Math.floor((sisa % 3600000) / 60000);
    const detik = Math.floor((sisa % 60000) / 1000);

    countdown.textContent =
        hari + " Hari " +
        String(jam).padStart(2, "0") + ":" +
        String(menit).padStart(2, "0") + ":" +
        String(detik).padStart(2, "0");
}

jalankanPromo();
setInterval(jalankanPromo, 1000);
