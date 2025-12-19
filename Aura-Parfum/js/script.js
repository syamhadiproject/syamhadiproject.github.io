let cart = [];

// Fungsi Tambah ke Keranjang
function addToCart(productName, price) {
  const existingItem = cart.find((item) => item.name === productName);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ name: productName, price: price, quantity: 1 });
  }

  updateCartUI();
  // Opsional: Tampilkan notifikasi kecil (Toast) bisa ditambahkan disini
  alert(productName + " berhasil ditambahkan!");
}

// Fungsi Update Tampilan (Badge & Modal Body)
function updateCartUI() {
  const cartItemsContainer = document.getElementById("cart-items");
  const cartCount = document.getElementById("cart-count");
  const totalPriceEl = document.getElementById("total-price");

  // Update Badge (Jumlah Item)
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.innerText = totalItems;

  // Bersihkan HTML lama
  cartItemsContainer.innerHTML = "";

  let grandTotal = 0;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<p class="text-center text-muted">Keranjang masih kosong.</p>';
  } else {
    cart.forEach((item, index) => {
      const itemTotal = item.price * item.quantity;
      grandTotal += itemTotal;

      // Membuat elemen list item menggunakan class Bootstrap
      const itemElement = document.createElement("div");
      itemElement.classList.add("d-flex", "justify-content-between", "align-items-center", "mb-2", "border-bottom", "pb-2");

      itemElement.innerHTML = `
                <div>
                    <h6 class="mb-0">${item.name}</h6>
                    <small class="text-muted">${item.quantity} x ${formatRupiah(item.price)}</small>
                </div>
                <div class="text-end">
                    <span class="d-block fw-bold">${formatRupiah(itemTotal)}</span>
                    <button class="btn btn-sm btn-outline-danger py-0" onclick="removeItem(${index})" style="font-size: 0.7rem;">Hapus</button>
                </div>
            `;
      cartItemsContainer.appendChild(itemElement);
    });
  }

  totalPriceEl.innerText = formatRupiah(grandTotal);
}

// Hapus Item
function removeItem(index) {
  cart.splice(index, 1);
  updateCartUI();
}

// Format Rupiah
function formatRupiah(number) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(number);
}

// Checkout WhatsApp
function checkoutWhatsApp() {
  if (cart.length === 0) {
    alert("Keranjang Anda kosong!");
    return;
  }

  const phoneNumber = "628977775888"; // GANTI NOMOR DI SINI

  let message = "Halo Aura Essence, saya ingin memesan:\n\n";
  let grandTotal = 0;

  cart.forEach((item) => {
    const itemTotal = item.price * item.quantity;
    grandTotal += itemTotal;
    message += `- ${item.name} (${item.quantity}x) : ${formatRupiah(itemTotal)}\n`;
  });

  message += `\n*Total Bayar: ${formatRupiah(grandTotal)}*`;
  message += `\n\nMohon info pembayaran. Terima kasih!`;

  const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  window.open(whatsappURL, "_blank");
}

// Fungsi Demo Kirim Pesan Kontak
function kirimPesan(event) {
  event.preventDefault(); // Mencegah halaman reload
  alert("Terima kasih! Pesan Anda telah kami terima. Kami akan segera menghubungi Anda.");
  // Reset form setelah kirim
  event.target.reset();
}
