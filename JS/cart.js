
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartItems = document.getElementById("cart-items");
const subtotalElement = document.getElementById("subtotal");
const taxElement = document.getElementById("tax");
const totalElement = document.getElementById("total");
const itemCount = document.getElementById("item-count");
const cartCount = document.getElementById("cart-count");
const checkoutBtn = document.getElementById("checkout-btn");

const deliveryFee = 30;

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCart() {
    if (!cartItems) return;

    cartCount.textContent = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    itemCount.textContent = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    ) + " Items";

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <span>🛒</span>
                <h3>Your cart is empty!</h3>
                <p>Looks like you haven't added anything yet.</p>
                <a href="menu.html" class="primary-btn">Explore Menu</a>
            </div>
        `;

        subtotalElement.textContent = "₹0";
        taxElement.textContent = "₹0";
        totalElement.textContent = "₹0";
        checkoutBtn.disabled = true;
        return;
    }

    checkoutBtn.disabled = false;

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">

            <div class="cart-item-details">
                <h3>${item.name}</h3>
                <p>${item.category}</p>
                <strong>₹${item.price}</strong>
            </div>

            <div class="quantity-control">
                <button onclick="changeQuantity(${item.id}, -1)">−</button>
                <span>${item.quantity}</span>
                <button onclick="changeQuantity(${item.id}, 1)">+</button>
            </div>

            <button class="remove-btn" onclick="removeItem(${item.id})">
                Remove
            </button>
        </div>
    `).join("");

    calculateTotal();
}

function changeQuantity(id, change) {
    const item = cart.find(food => food.id === id);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeItem(id);
        return;
    }

    saveCart();
    updateCart();
}

function removeItem(id) {
    cart = cart.filter(item => item.id !== id);

    saveCart();
    updateCart();
}

function calculateTotal() {
    const subtotal = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    const tax = Math.round(subtotal * 0.05 * 100) / 100;
    const delivery = cart.length > 0 ? deliveryFee : 0;
    const total = subtotal + tax + delivery;

    subtotalElement.textContent = "₹" + subtotal.toFixed(2);
    taxElement.textContent = "₹" + tax.toFixed(2);
    totalElement.textContent = "₹" + total.toFixed(2);
}

checkoutBtn.addEventListener("click", () => {
    if (cart.length > 0) {
        window.location.href = "checkout.html";
    }
});

updateCart();
