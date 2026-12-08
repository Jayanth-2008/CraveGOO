
const ordersList = document.getElementById("orders-list");

function displayOrders() {
    const orders = JSON.parse(localStorage.getItem("orders")) || [];

    document.getElementById("order-count").textContent =
        orders.length + (orders.length === 1 ? " Order" : " Orders");

    if (orders.length === 0) {
        ordersList.innerHTML = `
            <div class="no-orders">
                <div>🍽️</div>
                <h2>No Orders Yet!</h2>
                <p>You haven't placed any orders. Explore our menu and order your favorite food.</p>
                <a href="menu.html" class="primary-btn">Explore Menu</a>
            </div>
        `;
        return;
    }

    ordersList.innerHTML = [...orders].reverse().map(order => `
        <div class="order-card">

            <div class="order-card-header">
                <div>
                    <span class="order-label">ORDER ID</span>
                    <h3>#${order.id}</h3>
                </div>

                <span class="order-status ${order.status.toLowerCase().replace(/\s+/g, '-')}">
                    ${order.status}
                </span>
            </div>

            <div class="order-date">${order.date}</div>

            <div class="ordered-items">
                ${order.items.map(item => `
                    <div class="ordered-item">
                        <img src="${item.image}" alt="${item.name}">
                        <div>
                            <h4>${item.name}</h4>
                            <p>Quantity: ${item.quantity}</p>
                        </div>
                        <strong>₹${item.price * item.quantity}</strong>
                    </div>
                `).join("")}
            </div>

            <div class="order-customer">
                <p><strong>Delivery Address:</strong> ${order.address}, ${order.city}</p>
                <p><strong>Phone:</strong> ${order.phone}</p>
                <p><strong>Payment:</strong> ${order.payment}</p>
            </div>

            <div class="order-total">
                <span>Total Amount</span>
                <strong>₹${Number(order.total).toFixed(2)}</strong>
            </div>

        </div>
    `).join("");
}

displayOrders();
