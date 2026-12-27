const cart = [];
const cartDrawer = document.querySelector(".cart-drawer");
const overlay = document.querySelector(".overlay");
const cartItems = document.querySelector(".cart-items");
const cartCount = document.querySelector(".cart-count");
const cartTotal = document.querySelector(".cart-total");
const cartButton = document.querySelector(".cart-button");
const money = (amount) => `UGX ${amount.toLocaleString("en-UG")}`;

function renderCart() {
  cartCount.textContent = cart.length;
  cartButton.setAttribute("aria-label", `Shopping bag, ${cart.length} items`);
  if (!cart.length) {
    cartItems.innerHTML = '<p class="empty-cart">Your bag is empty.</p>';
  } else {
    cartItems.innerHTML = cart.map((item, index) => `
      <div class="cart-row">
        <div class="cart-thumb">LA CREAM</div>
        <div><h3>${item.name}</h3><p>${money(item.price)}</p></div>
        <button class="remove-item" type="button" data-index="${index}" aria-label="Remove ${item.name}">×</button>
      </div>`).join("");
  }
  cartTotal.textContent = money(cart.reduce((sum, item) => sum + item.price, 0));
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

document.querySelector(".product-grid").addEventListener("click", (event) => {
  const button = event.target.closest(".quick-add");
  if (!button) return;
  cart.push({ name: button.dataset.name, price: Number(button.dataset.price) });
  renderCart();
  openCart();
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

let selectedCategory = "all";
const searchInput = document.querySelector("#search-input");

function filterProducts() {
  const query = searchInput.value.trim().toLowerCase();
  document.querySelectorAll(".product-card").forEach((card) => {
    const matchesCategory = selectedCategory === "all" || card.dataset.category === selectedCategory;
    const matchesSearch = !query || card.textContent.toLowerCase().includes(query);
    card.classList.toggle("hidden", !matchesCategory || !matchesSearch);
  });
}

document.querySelectorAll(".filter").forEach((filter) => {
  filter.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((item) => item.classList.remove("active"));
    filter.classList.add("active");
    selectedCategory = filter.dataset.filter;
    filterProducts();
  });
});
searchInput.addEventListener("input", filterProducts);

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
document.querySelector(".search-close").addEventListener("click", () => searchDialog.close());
document.querySelector(".search-button").addEventListener("click", () => {
  searchDialog.showModal();
  searchInput.focus();
});
document.querySelector(".drawer-footer button").addEventListener("click", closeCart);
