
const products = [
    {
        id: 1,
        name: "Classic Black T-Shirt",
        category: "T-Shirts",
        price: 599,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"
    },
    {
        id: 2,
        name: "Casual White Shirt",
        category: "Shirts",
        price: 999,
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600"
    },
    {
        id: 3,
        name: "Blue Denim Jeans",
        category: "Jeans",
        price: 1499,
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600"
    },
    {
        id: 4,
        name: "Classic Sneakers",
        category: "Shoes",
        price: 1999,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
    },
    {
        id: 5,
        name: "Premium T-Shirt",
        category: "T-Shirts",
        price: 799,
        image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=600"
    },
    {
        id: 6,
        name: "Formal Shirt",
        category: "Shirts",
        price: 1199,
        image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600"
    },
    {
        id: 7,
        name: "Slim Fit Jeans",
        category: "Jeans",
        price: 1699,
        image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600"
    },
    {
        id: 8,
        name: "Sport Sneakers",
        category: "Shoes",
        price: 2499,
        image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=600"
    }
];

let cart = [];
let selectedCategory = "All";

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");

function displayProducts() {
    const search = searchInput.value.toLowerCase();

    const filtered = products.filter(product => {
        const categoryMatch =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        const searchMatch =
            product.name.toLowerCase().includes(search);

        return categoryMatch && searchMatch;
    });

    productGrid.innerHTML = "";

    if (filtered.length === 0) {
        productGrid.innerHTML = "<p>No products found.</p>";
        return;
    }

    filtered.forEach(product => {
        productGrid.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>${product.category}</p>
                <p class="price">₹${product.price}</p>
                <button class="add-btn"
                    onclick="addToCart(${product.id})">
                    Add To Cart
                </button>
            </div>
        `;
    });
}

function addToCart(id) {
    const product = products.find(item => item.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({...product, quantity: 1});
    }

    updateCart();
}

function updateCart() {
    const cartItems = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");
    const cartTotal = document.getElementById("cartTotal");

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        count += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <div>
                    <h4>${item.name}</h4>
                    <p>₹${item.price} × ${item.quantity}</p>
                </div>
                <button onclick="removeFromCart(${item.id})">
                    Remove
                </button>
            </div>
        `;
    });

    cartCount.innerText = count;
    cartTotal.innerText = total;
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

document.querySelectorAll(".filter").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelector(".filter.active")
            .classList.remove("active");

        button.classList.add("active");
        selectedCategory = button.dataset.category;

        displayProducts();
    });
});

searchInput.addEventListener("input", displayProducts);

document.getElementById("cartBtn").addEventListener("click", () => {
    document.getElementById("cartPanel").classList.add("open");
});

document.getElementById("closeCart").addEventListener("click", () => {
    document.getElementById("cartPanel").classList.remove("open");
});

document.getElementById("searchToggle").addEventListener("click", () => {
    searchInput.focus();
});

document.getElementById("checkoutBtn").addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Checkout demo! Payment gateway is not connected yet.");
});

displayProducts();
