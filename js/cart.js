// Mengambil data keranjang dari LocalStorage
let cart = JSON.parse(
    localStorage.getItem("pasarku_cart")
) || [];


// Fungsi menyimpan keranjang
function saveCart(){

    localStorage.setItem(
        "pasarku_cart",
        JSON.stringify(cart)
    );

}


// Fungsi menambahkan produk ke keranjang
function addToCart(id){

    // Memeriksa status login
    const user = localStorage.getItem("pasarku_user");

    // Jika belum login
    if(!user){

        alert("Silakan login terlebih dahulu!");

        // Menyimpan ID produk sementara
        localStorage.setItem(
            "pasarku_pending_product",
            id
        );

        // Pindah ke halaman login
        window.location.href = "login.html";

        return;

    }


    // Mencari produk berdasarkan ID
    const product = products.find(
        item => String(item.id) === String(id)
    );

    if(!product){

        alert("Produk tidak ditemukan!");

        return;

    }


    // Memeriksa produk dalam keranjang
    const existing = cart.find(
        item => item.id === product.id
    );


    if(existing){

        existing.quantity++;

    }else{

        cart.push({

            ...product,

            quantity: 1

        });

    }


    // Menyimpan keranjang
    saveCart();


    // Memperbarui jumlah keranjang
    updateCart();


    alert(
        product.name +
        " berhasil ditambahkan ke keranjang!"
    );

}


// Fungsi memperbarui jumlah keranjang
function updateCart(){

    const count = cart.reduce(
        (total, item) =>
        total + item.quantity,
        0
    );

    const cartCount =
    document.getElementById("cartCount");

    if(cartCount){

        cartCount.textContent = count;

    }

}


// Fungsi membuka keranjang
function openCart(){

    if(cart.length === 0){

        alert("Keranjang masih kosong!");

        return;

    }


    let message = "ISI KERANJANG\n\n";

    let total = 0;


    cart.forEach(item => {

        const subtotal =
        item.price * item.quantity;

        total += subtotal;

        message +=
        item.name +
        " x " +
        item.quantity +
        " = " +
        rupiah(subtotal) +
        "\n";

    });


    message +=
    "\nTOTAL: " +
    rupiah(total);


    if(confirm(message + "\n\nLanjut ke Checkout?")){

        window.location.href = "checkout.html";

    }

}


// Menampilkan jumlah keranjang saat halaman dibuka
updateCart();


// Memeriksa produk yang dipilih sebelum login
const pendingProduct = localStorage.getItem(
    "pasarku_pending_product"
);


// Jika pengguna sudah login dan ada produk tertunda
if(
    localStorage.getItem("pasarku_user") &&
    pendingProduct !== null
){

    // Menghapus data sementara terlebih dahulu
    localStorage.removeItem(
        "pasarku_pending_product"
    );

    // Memasukkan produk ke keranjang
    addToCart(pendingProduct);

}