// Admin Product Management Logic

document.addEventListener("DOMContentLoaded", () => {
    const addProductForm = document.getElementById("addProductForm");
    const editProductForm = document.getElementById("editProductForm");

    if (addProductForm) {
        addProductForm.addEventListener("submit", handleAddProduct);
    }

    if (editProductForm) {
        loadProductForEdit();
        editProductForm.addEventListener("submit", handleEditProduct);
    }
});

function handleAddProduct(e) {
    e.preventDefault();

    const name = document.getElementById("prodName").value.trim();
    const price = parseFloat(document.getElementById("prodPrice").value);
    const desc = document.getElementById("prodDesc").value.trim();
    const image = document.getElementById("prodImage").value.trim();

    const newProduct = {
        id: Date.now(),
        name: name,
        price: price,
        description: desc,
        image: image
    };

    const products = getProducts();
    products.push(newProduct);
    saveProducts(products);

    showSnackbar("Product added successfully!");
    setTimeout(() => {
        window.location.href = "shop.html";
    }, 1000);
}

function loadProductForEdit() {
    const urlParams = new URLSearchParams(window.location.search);
    const id = parseInt(urlParams.get("id"));

    if (!id) {
        window.location.href = "shop.html";
        return;
    }

    const products = getProducts();
    const product = products.find(p => p.id === id);

    if (product) {
        document.getElementById("prodId").value = product.id;
        document.getElementById("prodName").value = product.name;
        document.getElementById("prodPrice").value = product.price;
        document.getElementById("prodDesc").value = product.description;
        document.getElementById("prodImage").value = product.image;
    } else {
        showSnackbar("Product not found.");
        setTimeout(() => {
            window.location.href = "shop.html";
        }, 1000);
    }
}

function handleEditProduct(e) {
    e.preventDefault();

    const id = parseInt(document.getElementById("prodId").value);
    const name = document.getElementById("prodName").value.trim();
    const price = parseFloat(document.getElementById("prodPrice").value);
    const desc = document.getElementById("prodDesc").value.trim();
    const image = document.getElementById("prodImage").value.trim();

    const products = getProducts();
    const index = products.findIndex(p => p.id === id);

    if (index !== -1) {
        products[index] = { id, name, price, description: desc, image };
        saveProducts(products);
        showSnackbar("Product updated successfully!");
        setTimeout(() => {
            window.location.href = "shop.html";
        }, 1000);
    } else {
        showSnackbar("Error updating product.");
    }
}

// Global function for Delete (called from Shop page)
function deleteProduct(id) {
    if (confirm("Are you sure you want to delete this product?")) {
        let products = getProducts();
        products = products.filter(p => p.id !== id);
        saveProducts(products);
        showSnackbar("Product deleted.");
        // Reload page to reflect changes
        setTimeout(() => {
            location.reload();
        }, 500);
    }
}
