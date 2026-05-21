
let cart = 0;

function beli(nama){

    cart++;

    document.getElementById("cart").innerText = cart;

    alert(nama + " ditambahkan ke keranjang");
}

function confirmPembelian(){

    if(cart == 0){
        alert("Keranjang masih kosong!");
        return;
    }

    let konfirmasi = confirm(
        "Yakin ingin melanjutkan pembelian?"
    );

    if(konfirmasi){
        window.location.href = "register.html";
    }
}

function daftar(){

    let nama = document.getElementById("nama").value;
    let email = document.getElementById("email").value;
    let telp = document.getElementById("telp").value;

    if(!nama || !email || !telp){
        alert("Isi semua data!");
        return;
    }

    localStorage.setItem("nama", nama);
    localStorage.setItem("email", email);
    localStorage.setItem("telp", telp);

    alert("Terima kasih sudah berkunjung ke website kami!");

window.location.href = "index.html";
}
