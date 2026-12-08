
const cart = JSON.parse(localStorage.getItem("cart")) || [];

const itemsContainer = document.getElementById("checkout-items");
const form = document.getElementById("checkout-form");

const deliveryFee = 30;

function calculateBill() {
    const subtotal = cart.reduce((sum, item) => {
        return sum + item.price * item.quantity;
    }, 0);

    const tax = subtotal * 0.05;
    const total = subtotal + tax + deliveryFee;

    return { subtotal, tax, total };
}

function displayOrderSummary() {
    if (cart.length === 0) {
        itemsContainer.innerHTML = `
            <div class="empty-checkout">
                <h3>Your cart is empty!</h3>
                <p>Please add food items before checkout.</p>
                <a href="menu.html" class="primary-btn">Explore Menu</a>
            </div>
        `;

        form.querySelector("button[type='submit']").disabled = true;
        return;
    }

    itemsContainer.innerHTML = cart.map(item => `
        <div class="checkout-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="checkout-item-info">
                <h4>${item.name}</h4>
                <p>Quantity: ${item.quantity}</p>
            </div>
            <strong>₹${item.price * item.quantity}</strong>
        </div>
    `).join("");

    const bill = calculateBill();

    document.getElementById("subtotal").textContent =
        "₹" + bill.subtotal.toFixed(2);

    document.getElementById("delivery-fee").textContent =
        "₹" + deliveryFee;

    document.getElementById("tax").textContent =
        "₹" + bill.tax.toFixed(2);

    document.getElementById("total").textContent =
        "₹" + bill.total.toFixed(2);
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const name = document.getElementById("customer-name").value.trim();
    const phone = document.getElementById("customer-phone").value.trim();
    const address = document.getElementById("customer-address").value.trim();
    const city = document.getElementById("customer-city").value.trim();

    const payment = document.querySelector(
        'input[name="payment"]:checked'
    ).value;

    const bill = calculateBill();

    const order = {
        id: Date.now(),
        customerName: name,
        phone: phone,
        address: address,
        city: city,
        items: cart,
        subtotal: bill.subtotal,
        deliveryFee: deliveryFee,
        tax: bill.tax,
        total: bill.total,
        payment: payment,
        status: "Pending",
        date: new Date().toLocaleString()
    };

    const orders = JSON.parse(localStorage.getItem("orders")) || [];

    orders.push(order);

    localStorage.setItem("orders", JSON.stringify(orders));
    localStorage.removeItem("cart");

    alert("Your order has been placed successfully!");

    window.location.href = "orders.html";
});

displayOrderSummary();
