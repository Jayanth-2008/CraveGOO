
const loginSection = document.getElementById("login-section");
const dashboardSection = document.getElementById("dashboard-section");

const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "admin123";

document.getElementById("login-form").addEventListener("submit", function(e) {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
        sessionStorage.setItem("adminLoggedIn", "true");
        showDashboard();
    } else {
        document.getElementById("login-error").textContent = "Invalid username or password!";
    }
});

function showDashboard() {
    loginSection.style.display = "none";
    dashboardSection.style.display = "flex";
    loadDashboard();
    displayFoodItems();
    displayOrders();
}

if (sessionStorage.getItem("adminLoggedIn") === "true") {
    showDashboard();
}

document.getElementById("logout-btn").addEventListener("click", function() {
    sessionStorage.removeItem("adminLoggedIn");
    location.reload();
});

const sidebarLinks = document.querySelectorAll(".sidebar-link");

function openSection(sectionName) {
    document.querySelectorAll(".admin-section").forEach(section => {
        section.classList.remove("active");
    });

    document.querySelectorAll(".sidebar-link").forEach(link => {
        link.classList.remove("active");
    });

    document.getElementById(sectionName).classList.add("active");

    document.querySelector(`[data-section="${sectionName}"]`).classList.add("active");

    const titles = {
        dashboard: "Dashboard",
        foods: "Food Management",
        orders: "Order Management"
    };

    document.getElementById("page-title").textContent = titles[sectionName];

    if (sectionName === "dashboard") loadDashboard();
    if (sectionName === "foods") displayFoodItems();
    if (sectionName === "orders") displayOrders();
}

sidebarLinks.forEach(link => {
    link.addEventListener("click", () => {
        openSection(link.dataset.section);
    });
});

document.querySelectorAll("[data-go]").forEach(button => {
    button.addEventListener("click", () => {
        openSection(button.dataset.go);
    });
});

function getFoods() {
    return JSON.parse(localStorage.getItem("foods")) || [];
}

function getOrders() {
    return JSON.parse(localStorage.getItem("orders")) || [];
}

function loadDashboard() {
    const foods = getFoods();
    const orders = getOrders();

    const deliveredOrders = orders.filter(order => order.status === "Delivered");
    const pendingOrders = orders.filter(order =>
        ["Pending", "Preparing"].includes(order.status)
    );

    const revenue = deliveredOrders.reduce((total, order) => {
        return total + Number(order.total || 0);
    }, 0);

    document.getElementById("total-foods").textContent = foods.length;
    document.getElementById("total-orders").textContent = orders.length;
    document.getElementById("total-revenue").textContent = "₹" + revenue;
    document.getElementById("pending-orders").textContent = pendingOrders.length;

    const recentOrders = document.getElementById("recent-orders");

    if (orders.length === 0) {
        recentOrders.innerHTML = `<tr><td colspan="4">No orders available yet.</td></tr>`;
        return;
    }

    recentOrders.innerHTML = orders.slice().reverse().slice(0, 5).map(order => `
        <tr>
            <td>#${order.orderId}</td>
            <td>${order.customerName}</td>
            <td>₹${order.total}</td>
            <td><span class="status ${getStatusClass(order.status)}">${order.status}</span></td>
        </tr>
    `).join("");
}

function displayFoodItems() {
    const foods = getFoods();
    const foodTable = document.getElementById("food-table");

    if (foods.length === 0) {
        foodTable.innerHTML = `<tr><td colspan="4">No food items available.</td></tr>`;
        return;
    }

    foodTable.innerHTML = foods.map(food => `
        <tr>
            <td>
                <div class="food-name-cell">
                    <img src="${food.image}" class="food-table-image" alt="${food.name}">
                    ${food.name}
                </div>
            </td>
            <td>${food.category}</td>
            <td>₹${food.price}</td>
            <td>
                <button class="edit-btn" onclick="editFood(${food.id})">Edit</button>
                <button class="delete-btn" onclick="deleteFood(${food.id})">Delete</button>
            </td>
        </tr>
    `).join("");
}

const foodFormCard = document.getElementById("food-form-card");
const foodForm = document.getElementById("food-form");

document.getElementById("add-food-btn").addEventListener("click", function() {
    foodForm.reset();
    document.getElementById("food-id").value = "";
    document.getElementById("form-title").textContent = "Add New Food";
    foodFormCard.style.display = "block";
    foodFormCard.scrollIntoView({ behavior: "smooth" });
});

document.getElementById("cancel-food").addEventListener("click", function() {
    foodFormCard.style.display = "none";
    foodForm.reset();
});

foodForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const foods = getFoods();
    const id = document.getElementById("food-id").value;

    const foodData = {
        id: id ? Number(id) : Date.now(),
        name: document.getElementById("food-name").value.trim(),
        category: document.getElementById("food-category").value,
        price: Number(document.getElementById("food-price").value),
        image: document.getElementById("food-image").value.trim(),
        description: document.getElementById("food-description").value.trim()
    };

    if (foodData.price <= 0 || !Number.isFinite(foodData.price)) {
        alert("Enter a valid food price.");
        return;
    }

    if (id) {
        const index = foods.findIndex(food => food.id === Number(id));

        if (index !== -1) {
            foods[index] = foodData;
        }
    } else {
        foods.push(foodData);
    }

    localStorage.setItem("foods", JSON.stringify(foods));

    foodForm.reset();
    foodFormCard.style.display = "none";

    displayFoodItems();
    loadDashboard();

    alert(id ? "Food updated successfully!" : "Food added successfully!");
});

function editFood(id) {
    const food = getFoods().find(item => item.id === id);

    if (!food) return;

    document.getElementById("food-id").value = food.id;
    document.getElementById("food-name").value = food.name;
    document.getElementById("food-category").value = food.category;
    document.getElementById("food-price").value = food.price;
    document.getElementById("food-image").value = food.image;
    document.getElementById("food-description").value = food.description;

    document.getElementById("form-title").textContent = "Edit Food Item";

    foodFormCard.style.display = "block";
    foodFormCard.scrollIntoView({ behavior: "smooth" });
}

function deleteFood(id) {
    if (!confirm("Are you sure you want to delete this food item?")) return;

    const foods = getFoods().filter(food => food.id !== id);

    localStorage.setItem("foods", JSON.stringify(foods));

    displayFoodItems();
    loadDashboard();
}

function displayOrders() {
    const orders = getOrders();
    const ordersTable = document.getElementById("orders-table");

    if (orders.length === 0) {
        ordersTable.innerHTML = `<tr><td colspan="7">No customer orders available yet.</td></tr>`;
        return;
    }

    ordersTable.innerHTML = orders.slice().reverse().map(order => `
        <tr>
            <td>#${order.orderId}</td>
            <td>${order.customerName}</td>
            <td>${order.phone}</td>
            <td>${(order.items || []).reduce((total, item) => total + item.quantity, 0)}</td>
            <td>₹${order.total}</td>
            <td>
                <span class="status ${getStatusClass(order.status)}">${order.status}</span>
            </td>
            <td>
                <select class="order-status-select" onchange="updateOrderStatus('${order.orderId}', this.value)">
                    ${["Pending", "Preparing", "Out for Delivery", "Delivered", "Cancelled"].map(status => `
                        <option value="${status}" ${order.status === status ? "selected" : ""}>${status}</option>
                    `).join("")}
                </select>
            </td>
        </tr>
    `).join("");
}

function updateOrderStatus(orderId, newStatus) {
    const orders = getOrders();

    const order = orders.find(item => String(item.orderId) === String(orderId));

    if (!order) return;

    order.status = newStatus;

    localStorage.setItem("orders", JSON.stringify(orders));

    displayOrders();
    loadDashboard();

    alert("Order status updated!");
}

function getStatusClass(status) {
    return String(status || "").toLowerCase().replaceAll(" ", "-");
}
