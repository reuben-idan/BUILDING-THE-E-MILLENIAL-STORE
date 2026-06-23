// Products Array
const products = [
    { id: 1, name: "Beats Headphone", price: 30000, image: "Images/product1.png" },
    { id: 2, name: "iPhone 12", price: 450000, image: "Images/product2.png" },
    { id: 3, name: "MacBook Pro", price: 900000, image: "Images/product3.png" },
    { id: 4, name: "Apple Watch", price: 120000, image: "Images/product4.png" },
    { id: 5, name: "Google Home", price: 80000, image: "Images/product5.png" },
    { id: 6, name: "AirPods", price: 95000, image: "Images/product6.png" }
];

let cart = [];
let user = {};

// DOM Elements
const productsGrid = document.getElementById("productsGrid");
const cartBtn = document.getElementById("cartBtn");
const cartCount = document.getElementById("cartCount");
const cartModal = document.getElementById("cartModal");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const continueShopping = document.getElementById("continueShopping");
const checkoutBtn = document.getElementById("checkoutBtn");
const summaryModal = document.getElementById("summaryModal");
const summaryMessage = document.getElementById("summaryMessage");
const summaryItems = document.getElementById("summaryItems");
const okBtn = document.getElementById("okBtn");

// Render Products
function renderProducts() {
    productsGrid.innerHTML = products.map(product => {
        const inCart = cart.find(item => item.id === product.id);
        return `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p>GH₵${product.price.toLocaleString()}</p>
                    <button class="btn ${inCart ? 'in-cart' : ''}" onclick="toggleCart(${product.id})">
                        ${inCart ? 'Remove from Cart' : 'Add to Cart'}
                    </button>
                </div>
            </div>
        `;
    }).join("");
}

// Toggle Cart Item
function toggleCart(id) {
    const index = cart.findIndex(item => item.id === id);
    if (index > -1) {
        cart.splice(index, 1);
    } else {
        const product = products.find(p => p.id === id);
        cart.push({ ...product, quantity: 1 });
    }
    updateUI();
}

// Update UI
function updateUI() {
    cartCount.textContent = cart.length;
    renderProducts();
    renderCart();
    updateTotal();
}

// Render Cart
function renderCart() {
    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
        return;
    }
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>GH₵${(item.price * item.quantity).toLocaleString()}</p>
            </div>
            <div class="cart-item-controls">
                <button onclick="changeQty(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button onclick="changeQty(${item.id}, 1)">+</button>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        </div>
    `).join("");
}

// Change Quantity
function changeQty(id, delta) {
    const item = cart.find(i => i.id === id);
    item.quantity += delta;
    if (item.quantity < 1) item.quantity = 1;
    updateUI();
}

// Remove from Cart
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateUI();
}

// Update Total
function updateTotal() {
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    cartTotal.textContent = total.toLocaleString();
}

// Form Validation
function validateField(input, errorEl, validator) {
    input.addEventListener("blur", () => {
        const msg = validator(input.value.trim());
        errorEl.textContent = msg;
        input.classList.toggle("invalid", !!msg);
    });
}

const userName = document.getElementById("userName");
const userEmail = document.getElementById("userEmail");
const userPhone = document.getElementById("userPhone");

validateField(userName, document.getElementById("nameError"), val =>
    val.length < 2 ? "Name is required (min 2 characters)" : ""
);

validateField(userEmail, document.getElementById("emailError"), val =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val) ? "" : "Enter a valid email"
);

validateField(userPhone, document.getElementById("phoneError"), val =>
    /^\d{11}$/.test(val) ? "" : "Enter a valid 11-digit phone number"
);

function validateForm() {
    const name = userName.value.trim();
    const email = userEmail.value.trim();
    const phone = userPhone.value.trim();
    let valid = true;

    if (name.length < 2) {
        document.getElementById("nameError").textContent = "Name is required (min 2 characters)";
        userName.classList.add("invalid");
        valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        document.getElementById("emailError").textContent = "Enter a valid email";
        userEmail.classList.add("invalid");
        valid = false;
    }
    if (!/^\d{11}$/.test(phone)) {
        document.getElementById("phoneError").textContent = "Enter a valid 11-digit phone number";
        userPhone.classList.add("invalid");
        valid = false;
    }
    return valid;
}

// Modal Controls
cartBtn.addEventListener("click", () => cartModal.classList.add("active"));
continueShopping.addEventListener("click", () => cartModal.classList.remove("active"));

cartModal.addEventListener("click", (e) => {
    if (e.target === cartModal) cartModal.classList.remove("active");
});

summaryModal.addEventListener("click", (e) => {
    if (e.target === summaryModal) summaryModal.classList.remove("active");
});

// Checkout
checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) return alert("Your cart is empty!");
    if (!validateForm()) return;

    user = {
        name: userName.value.trim(),
        email: userEmail.value.trim(),
        phone: userPhone.value.trim()
    };

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    cartModal.classList.remove("active");

    const handler = PaystackPop.setup({
        key: 'pk_test_feb52b5e01add8f4fd6f01b74a50b59791c7fd27',
        email: userEmail.value.trim(),
        amount: total * 100,
        currency: "GHS",
        callback: function (response) {
            showSummary();
        },
        onClose: function () {
            // User closed Paystack modal
        }
    });
    handler.openIframe();
});

// Summary
function showSummary() {
    const name = userName.value.trim();
    summaryMessage.textContent = `Thank you ${name}! Your purchase was successful.`;
    summaryItems.innerHTML = cart.map(item =>
        `<p>${item.name} × ${item.quantity}</p>`
    ).join("");
    summaryModal.classList.add("active");
}

okBtn.addEventListener("click", () => {
    summaryModal.classList.remove("active");
    location.reload();
});

// Initialize
renderProducts();
