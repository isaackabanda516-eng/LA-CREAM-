const cart = [];
const cartDrawer = document.querySelector(".cart-drawer");
const overlay = document.querySelector(".overlay");
const cartItems = document.querySelector(".cart-items");
const cartCount = document.querySelector(".cart-count");
const cartTotal = document.querySelector(".cart-total");
const cartButton = document.querySelector(".cart-button");

function renderCart() {
  cartCount.textContent = cart.length;
  cartButton.setAttribute("aria-label", `Shopping bag, ${cart.length} items`);
  if (!cart.length) {
    cartItems.innerHTML = '<p class="empty-cart">Your bag is empty.</p>';
  } else {
    cartItems.innerHTML = cart.map((item, index) => `
      <div class="cart-row">
        <div class="cart-thumb">LA CREAM</div>
        <div><h3>${item.name}</h3><p>$${item.price}</p></div>
        <button class="remove-item" type="button" data-index="${index}" aria-label="Remove ${item.name}">×</button>
      </div>`).join("");
  }
  cartTotal.textContent = `$${cart.reduce((sum, item) => sum + item.price, 0)}`;
}

function openCart() {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  overlay.classList.add("open");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  overlay.classList.remove("open");
}

document.querySelectorAll(".quick-add").forEach((button) => {
  button.addEventListener("click", () => {
    cart.push({ name: button.dataset.name, price: Number(button.dataset.price) });
    renderCart();
    openCart();
  });
});

cartButton.addEventListener("click", openCart);
document.querySelector(".drawer-close").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeCart();
});
cartItems.addEventListener("click", (event) => {
  const removeButton = event.target.closest(".remove-item");
  if (!removeButton) return;
  cart.splice(Number(removeButton.dataset.index), 1);
  renderCart();
});

document.querySelectorAll(".filter").forEach((filter) => {
  filter.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((item) => item.classList.remove("active"));
    filter.classList.add("active");
    document.querySelectorAll(".product-card").forEach((card) => {
      card.classList.toggle("hidden", filter.dataset.filter !== "all" && card.dataset.category !== filter.dataset.filter);
    });
  });
});

const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

const searchDialog = document.querySelector(".search-dialog");
document.querySelector(".search-button").addEventListener("click", () => searchDialog.showModal());
document.querySelector(".search-close").addEventListener("click", () => searchDialog.close());

document.querySelector(".newsletter-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = event.currentTarget.querySelector("input");
  input.value = "";
  input.placeholder = "You're on the list";
});
