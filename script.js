// ===============================
// CART LOGIC
// ===============================
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Save cart
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

// Add item (now with image)
function addToCart(name, price, image) {
  const existing = cart.find((item) => item.name === name);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ name, price, qty: 1, image });
  }
  saveCart();
  showNotification(name + " added to cart ✅");
}

// Remove item
function removeFromCart(name) {
  cart = cart.filter((item) => item.name !== name);
  saveCart();
  renderCart();
}

// Update cart count (navbar)
function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const el = document.getElementById("cart-count");
  if (el) el.textContent = count;
}

// ===============================
// RENDER CART (cart.html)
// ===============================
function renderCart() {
  const container = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total");
  if (!container || !totalEl) return;

  container.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    container.innerHTML = "<p>Your cart is empty.</p>";
  } else {
    cart.forEach((item) => {
      const itemTotal = item.price * item.qty;
      total += itemTotal;
      container.innerHTML += `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.name}" />
          <div class="cart-item-info">
            <strong>${item.name}</strong>
            <p>GHS ${item.price} x ${item.qty} = GHS ${itemTotal}</p>
            <button onclick="removeFromCart('${item.name}')">Remove</button>
          </div>
        </div>
      `;
    });
  }
  totalEl.textContent = "Total: GHS " + total;
}

// ===============================
// CHECKOUT (WhatsApp Integration)
// ===============================
const checkoutForm = document.getElementById("checkout-form");
if (checkoutForm) {
  checkoutForm.addEventListener("submit", function (e) {
    e.preventDefault();

    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const address = document.getElementById("address").value.trim();

    let message = `Hello, I would like to place an order:\n\n`;

    cart.forEach((item) => {
      message += `- ${item.qty} x ${item.name} = GHS ${
        item.price * item.qty
      }\n`;
    });

    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    message += `\nTotal: GHS ${total}\n\n`;
    message += `Customer Details:\nName: ${name}\nPhone: ${phone}\nAddress: ${address}`;

    const sellerNumber = "233548829295";
    const url = `https://wa.me/${sellerNumber}?text=${encodeURIComponent(
      message
    )}`;

    window.open(url, "_blank");
  });
}

// ===============================
// INIT
// ===============================
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  renderCart();
});

// ===============================
// NOTIFICATION POPUP
// ===============================
function showNotification(message) {
  const popup = document.createElement("div");
  popup.className = "popup";
  popup.textContent = message;
  document.body.appendChild(popup);

  setTimeout(() => popup.classList.add("show"), 10);
  setTimeout(() => {
    popup.classList.remove("show");
    setTimeout(() => popup.remove(), 300);
  }, 2000);
}

// Toggle hamburger menu
function toggleMenu() {
  const nav = document.getElementById("nav-links");
  nav.classList.toggle("show");
}
