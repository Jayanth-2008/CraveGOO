
const defaultFoods = [
    {
        id: 1,
        name: "Margherita Pizza",
        category: "Pizza",
        price: 249,
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600",
        description: "Classic cheese pizza with fresh tomatoes"
    },
    {
        id: 2,
        name: "Cheese Burger",
        category: "Burgers",
        price: 149,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
        description: "Juicy burger with cheese and fresh vegetables"
    },
    {
        id: 3,
        name: "Chicken Biryani",
        category: "Biryani",
        price: 199,
        image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600",
        description: "Traditional aromatic chicken biryani"
    },
    {
        id: 4,
        name: "Chocolate Cake",
        category: "Desserts",
        price: 129,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600",
        description: "Rich and creamy chocolate cake"
    },
    {
        id: 5,
        name: "Fresh Orange Juice",
        category: "Drinks",
        price: 79,
        image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=600",
        description: "Freshly prepared orange juice"
    },
    {
        id: 6,
        name: "Pepperoni Pizza",
        category: "Pizza",
        price: 299,
        image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600",
        description: "Delicious pizza topped with pepperoni"
    },
    {
        id: 7,
        name: "Double Cheese Burger",
        category: "Burgers",
        price: 189,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
        description: "Double cheese with a crispy patty"
    },
    {
        id: 8,
        name: "Veg Biryani",
        category: "Biryani",
        price: 159,
        image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=600",
        description: "Flavorful vegetable biryani"
    },
    {
        id: 9,
        name: "Chocolate Brownie",
        category: "Desserts",
        price: 99,
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600",
        description: "Soft and delicious chocolate brownie"
    }
];

let foods = JSON.parse(localStorage.getItem("foods")) || defaultFoods;

localStorage.setItem("foods", JSON.stringify(foods));

const foodContainer = document.getElementById("food-container");
const searchInput = document.getElementById("search-input");
const filterButtons = document.querySelectorAll(".filter-btn");

let selectedCategory = "All";

function displayFoods(foodList) {
    if (!foodContainer) return;

    if (foodList.length === 0) {
        foodContainer.innerHTML = "<h3>No food items found!</h3>";
        return;
    }

    foodContainer.innerHTML = foodList.map(food => `
        <div class="food-card">
            <img src="${food.image}" alt="${food.name}">
            <div class="food-details">
                <span class="food-category">${food.category}</span>
                <h3>${food.name}</h3>
                <p>${food.description}</p>
                <div class="food-bottom">
                    <strong>₹${food.price}</strong>
                    <button class="add-btn" onclick="addToCart(${food.id})">
                        Add +
                    </button>
                </div>
            </div>
        </div>
    `).join("");
}

function filterFoods() {
    const searchText = searchInput ? searchInput.value.toLowerCase() : "";

    const filteredFoods = foods.filter(food => {
        const matchesCategory = selectedCategory === "All" ||
            food.category === selectedCategory;

        const matchesSearch = food.name.toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;
    });

    displayFoods(filteredFoods);
}

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");
        selectedCategory = button.dataset.category;

        filterFoods();
    });
});

if (searchInput) {
    searchInput.addEventListener("input", filterFoods);
}

function addToCart(id) {
    const food = foods.find(item => item.id === id);

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...food,
            quantity: 1
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    alert(food.name + " added to cart!");
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const count = cart.reduce((total, item) => total + item.quantity, 0);

    const cartCount = document.getElementById("cart-count");

    if (cartCount) {
        cartCount.textContent = count;
    }
}

if (foodContainer) {
    const params = new URLSearchParams(window.location.search);
    const category = params.get("category");

    if (category && ["Pizza", "Burgers", "Biryani", "Desserts", "Drinks"].includes(category)) {
        selectedCategory = category;

        filterButtons.forEach(button => {
            button.classList.toggle("active", button.dataset.category === category);
        });
    }

    filterFoods();
}

updateCartCount();
