
// =====================================
// SHOPEASE - E-COMMERCE APPLICATION
// Author: Bommena Mahimanvitha
// =====================================

// Product Database
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        category: "Electronics",
        price: 2499,
        description: "Premium sound quality with comfortable design.",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
    },
    {
        id: 2,
        name: "Smart Watch",
        category: "Electronics",
        price: 3999,
        description: "Track your fitness and daily activities.",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
    },
    {
        id: 3,
        name: "Running Shoes",
        category: "Fashion",
        price: 1999,
        description: "Lightweight and comfortable running shoes.",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
    },
    {
        id: 4,
        name: "Backpack",
        category: "Accessories",
        price: 1499,
        description: "Stylish backpack for college and travel.",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"
    },
    {
        id: 5,
        name: "Sunglasses",
        category: "Accessories",
        price: 999,
        description: "Modern sunglasses with stylish design.",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600"
    },
    {
        id: 6,
        name: "Casual T-Shirt",
        category: "Fashion",
        price: 799,
        description: "Comfortable cotton T-shirt for everyday wear.",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"
    },
    {
        id: 7,
        name: "Bluetooth Speaker",
        category: "Electronics",
        price: 1799,
        description: "Portable speaker with powerful sound.",
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600"
    },
    {
        id: 8,
        name: "Leather Wallet",
        category: "Accessories",
        price: 699,
        description: "Compact wallet with a premium finish.",
        image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600"
    },
    {
        id: 9,
        name: "Denim Jacket",
        category: "Fashion",
        price: 2799,
        description: "Classic denim jacket for everyday style.",
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600"
    }
];

// =====================================
// DOM ELEMENTS
// =====================================

const productList = document.getElementById("productList");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortFilter = document.getElementById("sortFilter");

const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");

// =====================================
// APPLICATION STATE
// =====================================

function loadCart() {
    try {
        const savedCart = JSON.parse(
            localStorage.getItem("shopEaseCart")
        );

        if (!Array.isArray(savedCart)) return [];

        return savedCart.filter(item =>
            Number.isInteger(item.id) &&
            Number.isInteger(item.quantity) &&
            item.quantity > 0 &&
            products.some(product => product.id === item.id)
        );

    } catch (error) {
        console.error("Unable to load cart:", error);
        return [];
    }
}

let cart = loadCart();

// =====================================
// LOCAL STORAGE
// =====================================

function saveCart() {
    localStorage.setItem(
        "shopEaseCart",
        JSON.stringify(cart)
    );
}

// =====================================
// DISPLAY PRODUCTS
// =====================================

function displayProducts(items) {

    productList.innerHTML = "";

    if (items.length === 0) {
        productList.innerHTML = `
            <p class="no-products">
                No products found. Try another search!
            </p>
        `;
        return;
    }

    items.forEach(product => {

        const card = document.createElement("article");

        card.className = "product-card";

        card.innerHTML = `
            <img
                src="${product.image}"
                alt="${product.name}"
                loading="lazy"
                width="600"
                height="400"
            >

            <div class="product-info">

                <span class="product-category">
                    ${product.category}
                </span>

                <h3>${product.name}</h3>

                <p class="product-description">
                    ${product.description}
                </p>

                <p class="product-price">
                    ₹${product.price.toLocaleString("en-IN")}
                </p>

                <button
                    class="add-cart-btn"
                    data-action="add"
                    data-id="${product.id}">
                    Add to Cart
                </button>

            </div>
        `;

        productList.appendChild(card);
    });
}

// =====================================
// SEARCH, FILTER AND SORT
// =====================================

function filterProducts() {

    const searchText = searchInput.value
        .trim()
        .toLowerCase();

    const selectedCategory = categoryFilter.value;

    const sortValue = sortFilter.value;

    let filtered = products.filter(product => {

        const matchesSearch =
            product.name.toLowerCase().includes(searchText) ||
            product.category.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    if (sortValue === "low") {
        filtered.sort((a, b) => a.price - b.price);
    }

    if (sortValue === "high") {
        filtered.sort((a, b) => b.price - a.price);
    }

    if (sortValue === "name") {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    displayProducts(filtered);
}

// =====================================
// ADD PRODUCT TO CART
// =====================================

function addToCart(id) {

    const product = products.find(item => item.id === id);

    if (!product) return;

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: id,
            quantity: 1
        });
    }

    saveCart();
    updateCartCount();

    alert(product.name + " added to your cart!");
}

// =====================================
// UPDATE CART COUNT
// =====================================

function updateCartCount() {

    const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    cartCount.textContent = totalItems;
}

// =====================================
// DISPLAY SHOPPING CART
// =====================================

function displayCart() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="cart-empty">
                Your shopping cart is empty!
            </p>
        `;

        cartTotal.textContent = "Total: ₹0";
        updateCartCount();
        return;
    }

    let total = 0;

    cart.forEach(item => {

        const product = products.find(
            product => product.id === item.id
        );

        if (!product) return;

        const subtotal = product.price * item.quantity;

        total += subtotal;

        const div = document.createElement("div");

        div.className = "cart-item";

        div.innerHTML = `
            <div>
                <h3>${product.name}</h3>
                <p>₹${product.price.toLocaleString("en-IN")} × ${item.quantity}</p>
            </div>

            <div class="cart-actions">

                <button data-action="decrease"
                        data-id="${item.id}"
                        aria-label="Decrease quantity">−</button>

                <span>${item.quantity}</span>

                <button data-action="increase"
                        data-id="${item.id}"
                        aria-label="Increase quantity">+</button>

                <button class="remove-btn"
                        data-action="remove"
                        data-id="${item.id}">
                    Remove
                </button>

            </div>
        `;

        cartItems.appendChild(div);
    });

    cartTotal.textContent =
        "Total: ₹" + total.toLocaleString("en-IN");

    updateCartCount();
}

// =====================================
// CART QUANTITY MANAGEMENT
// =====================================

function updateQuantity(id, action) {

    const item = cart.find(item => item.id === id);

    if (!item) return;

    if (action === "increase") {
        item.quantity++;
    }

    if (action === "decrease") {
        item.quantity--;
    }

    if (action === "remove" || item.quantity <= 0) {
        cart = cart.filter(item => item.id !== id);
    }

    saveCart();
    displayCart();
}

// =====================================
// CLIENT-SIDE ROUTING
// =====================================

function navigate() {

    const route = location.hash.slice(1) || "home";

    const hero = document.querySelector(".hero");
    const productsSection =
        document.getElementById("productsSection");

    const cartSection =
        document.getElementById("cartSection");

    const aboutSection =
        document.getElementById("aboutSection");

    hero.classList.toggle("hidden", route !== "home");
    productsSection.classList.toggle(
        "hidden",
        route !== "home" && route !== "products"
    );

    cartSection.classList.toggle("hidden", route !== "cart");
    aboutSection.classList.toggle("hidden", route !== "about");

    if (route === "cart") {
        displayCart();
    }

    if (route !== "home" && route !== "products" &&
        route !== "cart" && route !== "about") {
        location.hash = "#home";
    }

    navLinks.classList.remove("show");
    window.scrollTo(0, 0);
}

// =====================================
// EVENT LISTENERS
// =====================================

// Search products
searchInput.addEventListener("input", filterProducts);

// Category filtering
categoryFilter.addEventListener("change", filterProducts);

// Sorting products
sortFilter.addEventListener("change", filterProducts);

// Product event delegation
productList.addEventListener("click", function(event) {

    const button = event.target.closest(
        'button[data-action="add"]'
    );

    if (!button) return;

    addToCart(Number(button.dataset.id));
});

// Cart event delegation
cartItems.addEventListener("click", function(event) {

    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const id = Number(button.dataset.id);

    updateQuantity(id, button.dataset.action);
});

// Navigation routing
window.addEventListener("hashchange", navigate);

// Mobile menu
menuBtn.addEventListener("click", function() {
    navLinks.classList.toggle("show");
});

// Checkout demo
document.getElementById("checkoutBtn")
    .addEventListener("click", function() {

        if (cart.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        alert(
            "Thank you for shopping with ShopEase! " +
            "This is a demo checkout. No payment has been processed."
        );
    });

// =====================================
// INITIALIZE APPLICATION
// =====================================

displayProducts(products);
updateCartCount();
navigate();
