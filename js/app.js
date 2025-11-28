// Main Shared Logic

const ADMIN_EMAIL = "admin@gmail.com";

// --- LocalStorage Helpers ---

function getUsers() {
    return JSON.parse(localStorage.getItem("users")) || [];
}

function saveUsers(users) {
    localStorage.setItem("users", JSON.stringify(users));
}

function getProducts() {
    return JSON.parse(localStorage.getItem("products")) || [];
}

function saveProducts(products) {
    localStorage.setItem("products", JSON.stringify(products));
}

function getLoggedInUser() {
    return localStorage.getItem("loggedInUser");
}

function setLoggedInUser(email) {
    localStorage.setItem("loggedInUser", email);
}

function logout() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "login.html";
}

function isAdmin() {
    return getLoggedInUser() === ADMIN_EMAIL;
}

// --- UI Helpers ---

function showSnackbar(message) {
    let snackbar = document.getElementById("snackbar");
    if (!snackbar) {
        snackbar = document.createElement("div");
        snackbar.id = "snackbar";
        document.body.appendChild(snackbar);
    }
    snackbar.textContent = message;
    snackbar.className = "show";
    setTimeout(function () { snackbar.className = snackbar.className.replace("show", ""); }, 3000);
}

function renderNavbar() {
    const navbarCollapse = document.getElementById("navbarNav");
    const user = getLoggedInUser();
    // Helper to get cart count safely
    const getCartCount = () => {
        const cartKey = `cart_${user}`;
        const cart = JSON.parse(localStorage.getItem(cartKey)) || [];
        return cart.reduce((sum, item) => sum + item.quantity, 0);
    };
    const cartCount = user ? getCartCount() : 0;

    // Update Brand Name if present (for static HTML files that might have it hardcoded differently)
    const brand = document.querySelector('.navbar-brand');
    if (brand) brand.textContent = "JubiCart";

    if (!navbarCollapse) return;

    let links = `
        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
            <li class="nav-item">
                <a class="nav-link" href="index.html">Home</a>
            </li>
            <li class="nav-item">
                <a class="nav-link" href="shop.html">Shop</a>
            </li>
    `;

    if (user && isAdmin()) {
        links += `
            <li class="nav-item">
                <a class="nav-link" href="add-product.html">Add Product</a>
            </li>
        `;
    }

    links += `</ul>`;

    // Right side icons
    links += `<ul class="navbar-nav ms-auto mb-2 mb-lg-0 align-items-center">`;

    if (user) {
        links += `
            <li class="nav-item me-3">
                <a class="nav-link position-relative" href="cart.html">
                    <i class="fas fa-shopping-cart fa-lg"></i>
                    <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style="font-size: 0.7rem;">
                        ${cartCount}
                    </span>
                </a>
            </li>
            <li class="nav-item dropdown">
                <a class="nav-link dropdown-toggle d-flex align-items-center" href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                    <i class="fas fa-user-circle fa-lg me-1"></i>
                </a>
                <ul class="dropdown-menu dropdown-menu-end dropdown-menu-dark" aria-labelledby="navbarDropdown">
                    <li><span class="dropdown-item-text text-muted" style="font-size: 0.9rem;">${user}</span></li>
                    <li><hr class="dropdown-divider"></li>
                    <li><a class="dropdown-item text-danger" href="#" onclick="logout()">Logout</a></li>
                </ul>
            </li>
        `;
    } else {
        links += `
            <li class="nav-item">
                <a class="nav-link" href="login.html">Login</a>
            </li>
            <li class="nav-item">
                <a class="nav-link" href="register.html">Register</a>
            </li>
        `;
    }

    links += `</ul>`;

    navbarCollapse.innerHTML = links;
}

// --- Initialization ---

function seedProducts() {
    const products = getProducts();
    if (products.length === 0) {
        const defaultProducts = [
            {
                id: 1,
                name: "Wireless Earpods",
                price: 149.99,
                description: "High-quality wireless earpods with noise cancellation.",
                image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=400&q=80"
            },
            {
                id: 2,
                name: "Smart Watch Series 5",
                price: 299.99,
                description: "Track your fitness and stay connected with this premium smartwatch.",
                image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80"
            },
            {
                id: 3,
                name: "Pro Laptop 15\"",
                price: 1299.00,
                description: "Powerful laptop for professionals and creatives.",
                image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=400&q=80"
            },
            {
                id: 4,
                name: "Classic Sunglasses",
                price: 89.50,
                description: "Stylish protection for your eyes.",
                image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=400&q=80"
            },
            {
                id: 5,
                name: "Leather Backpack",
                price: 120.00,
                description: "Durable and stylish backpack for daily commute.",
                image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400&q=80"
            },
            {
                id: 6,
                name: "Gaming Headset",
                price: 85.00,
                description: "Immersive sound experience for gamers.",
                image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80"
            }
        ];
        saveProducts(defaultProducts);
        console.log("Default products seeded.");
    }
}

document.addEventListener("DOMContentLoaded", () => {
    seedProducts();
    renderNavbar();
});
