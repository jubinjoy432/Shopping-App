// Shop and Cart Logic

document.addEventListener("DOMContentLoaded", () => {
    if (window.location.pathname.includes("shop.html")) {
        renderProducts();
    } else if (window.location.pathname.includes("cart.html")) {
        renderCart();
    }
});

function renderProducts() {
    const productGrid = document.getElementById("productGrid");
    const products = getProducts();
    const isUserAdmin = isAdmin();

    if (products.length === 0) {
        productGrid.innerHTML = '<p class="text-center w-100">No products available.</p>';
        return;
    }

    productGrid.innerHTML = products.map(product => `
        <div class="col">
            <div class="card h-100">
                <img src="${product.image}" class="card-img-top" alt="${product.name}" onerror="this.src='https://via.placeholder.com/300?text=No+Image'">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${product.name}</h5>
                    <p class="card-text text-muted">${product.description}</p>
                    <h6 class="card-subtitle mb-2 text-primary">$${product.price.toFixed(2)}</h6>
                    <div class="mt-auto">
                        <button class="btn btn-primary w-100 mb-2" onclick="addToCart(${product.id})">Add to Cart</button>
                        ${isUserAdmin ? `
                            <div class="d-flex gap-2">
                                <a href="edit-product.html?id=${product.id}" class="btn btn-warning btn-sm flex-grow-1">Edit</a>
                                <button class="btn btn-danger btn-sm flex-grow-1" onclick="deleteProduct(${product.id})">Delete</button>
                            </div>
                        ` : ''}
                    </div>
                </div>
            </div>
        </div>
    `).join("");
}

// --- Cart Logic ---

function getCartKey() {
    const user = getLoggedInUser();
    return `cart_${user}`;
}

function getCart() {
    return JSON.parse(localStorage.getItem(getCartKey())) || [];
}

function saveCart(cart) {
    localStorage.setItem(getCartKey(), JSON.stringify(cart));
}

function addToCart(productId) {
    const cart = getCart();
    const existingItem = cart.find(item => item.productId === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ productId: productId, quantity: 1 });
    }

    saveCart(cart);
    showSnackbar("Added to cart!");
}

function renderCart() {
    const cartItemsContainer = document.getElementById("cartItems");
    const cartTotalElement = document.getElementById("cartTotal");
    const cart = getCart();
    const products = getProducts();

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="alert alert-info text-center">Your cart is empty. <a href="shop.html">Start Shopping</a></div>';
        cartTotalElement.textContent = "$0.00";
        return;
    }

    let total = 0;

    cartItemsContainer.innerHTML = cart.map(item => {
        const product = products.find(p => p.id === item.productId);
        if (!product) return ''; // Skip if product deleted

        const itemTotal = product.price * item.quantity;
        total += itemTotal;

        return `
            <div class="card mb-3 shadow-sm">
                <div class="row g-0 align-items-center">
                    <div class="col-md-2">
                        <img src="${product.image}" class="img-fluid rounded-start" alt="${product.name}" style="height: 100px; object-fit: cover; width: 100%;">
                    </div>
                    <div class="col-md-10">
                        <div class="card-body d-flex justify-content-between align-items-center">
                            <div>
                                <h5 class="card-title mb-1">${product.name}</h5>
                                <p class="card-text text-muted mb-0">$${product.price.toFixed(2)} x ${item.quantity}</p>
                            </div>
                            <div class="d-flex align-items-center gap-3">
                                <div class="btn-group" role="group">
                                    <button type="button" class="btn btn-outline-secondary btn-sm" onclick="updateCartQuantity(${item.productId}, -1)">-</button>
                                    <button type="button" class="btn btn-outline-secondary btn-sm" disabled>${item.quantity}</button>
                                    <button type="button" class="btn btn-outline-secondary btn-sm" onclick="updateCartQuantity(${item.productId}, 1)">+</button>
                                </div>
                                <button class="btn btn-danger btn-sm" onclick="removeFromCart(${item.productId})">Remove</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join("");

    cartTotalElement.textContent = `$${total.toFixed(2)}`;
}

function updateCartQuantity(productId, change) {
    let cart = getCart();
    const item = cart.find(i => i.productId === productId);

    if (item) {
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.productId !== productId);
        }
        saveCart(cart);
        renderCart();
    }
}

function removeFromCart(productId) {
    let cart = getCart();
    cart = cart.filter(i => i.productId !== productId);
    saveCart(cart);
    renderCart();
    showSnackbar("Item removed from cart.");
}

function checkout() {
    const cart = getCart();
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    // Clear cart
    saveCart([]);
    renderCart();
    alert("Order Placed Successfully!");
    window.location.href = "shop.html"; // Optional: redirect to shop
}

function resetProducts() {
    localStorage.removeItem("products");
    location.reload();
}
