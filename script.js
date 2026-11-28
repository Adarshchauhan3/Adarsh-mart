let products = JSON.parse(localStorage.getItem("products")) || [
    {
        id: 1,
        name: "Men T-Shirt",
        price: 499,
        category: "Men",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
        description: "Premium cotton T-shirt"
    },
    {
        id: 2,
        name: "Women Fashion Top",
        price: 799,
        category: "Women",
        image: "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=500",
        description: "Stylish women's top"
    }
];

let cart = [];

function saveProducts() {
    localStorage.setItem("products", JSON.stringify(products));
}

function renderProducts(list = products) {
    const container = document.getElementById("products");
    container.innerHTML = "";

    list.forEach(p => {
        container.innerHTML += `
        <div class="product">
            <img src="${p.image || 'https://placehold.co/300x300'}"
                 onerror="this.src='https://placehold.co/300x300'"
                 alt="${p.name}">
            <h3>${p.name}</h3>
            <p>${p.description}</p>
            <h3>₹${p.price}</h3>
            <button onclick="addCart(${p.id})">Add to Cart</button>
            <button onclick="editProduct(${p.id})">Edit</button>
            <button onclick="deleteProduct(${p.id})">Delete</button>
        </div>`;
    });
}

document.getElementById("productForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const product = {
        id: Date.now(),
        name: document.getElementById("name").value,
        price: Number(document.getElementById("price").value),
        category: document.getElementById("category").value,
        image: document.getElementById("image").value,
        description: document.getElementById("description").value
    };

    if (product.price <= 0) {
        alert("Enter a valid price");
        return;
    }

    products.push(product);
    saveProducts();
    renderProducts();
    this.reset();

    alert("Product Added Successfully!");
});

function editProduct(id) {
    const p = products.find(item => item.id === id);
    if (!p) return;

    document.getElementById("name").value = p.name;
    document.getElementById("price").value = p.price;
    document.getElementById("category").value = p.category;
    document.getElementById("image").value = p.image;
    document.getElementById("description").value = p.description;

    products = products.filter(item => item.id !== id);
    saveProducts();
    renderProducts();

    document.getElementById("name").focus();
}

function deleteProduct(id) {
    if (!confirm("Delete this product?")) return;

    products = products.filter(p => p.id !== id);
    saveProducts();
    renderProducts();
}

function addCart(id) {
    const p = products.find(item => item.id === id);
    const item = cart.find(item => item.id === id);

    if (item) {
        item.quantity++;
    } else {
        cart.push({...p, quantity: 1});
    }

    updateCart();
}

function updateCart() {
    let total = 0;
    let count = 0;

    document.getElementById("cartItems").innerHTML = "";

    cart.forEach(p => {
        total += p.price * p.quantity;
        count += p.quantity;

        document.getElementById("cartItems").innerHTML += `
        <div class="cart-item">
            ${p.name} - ₹${p.price}
            <button onclick="changeQty(${p.id}, -1)">-</button>
            ${p.quantity}
            <button onclick="changeQty(${p.id}, 1)">+</button>
            <button onclick="removeCart(${p.id})">Remove</button>
        </div>`;
    });

    document.getElementById("total").innerText = total;
    document.getElementById("count").innerText = count;
}

function changeQty(id, amount) {
    const p = cart.find(item => item.id === id);
    if (!p) return;

    p.quantity += amount;

    if (p.quantity <= 0) {
        removeCart(id);
    } else {
        updateCart();
    }
}

function removeCart(id) {
    cart = cart.filter(p => p.id !== id);
    updateCart();
}

function filterProducts(category) {
    if (category === "All") {
        renderProducts();
    } else {
        renderProducts(products.filter(p => p.category === category));
    }
}

document.getElementById("search").addEventListener("input", function() {
    const value = this.value.toLowerCase();

    renderProducts(products.filter(p =>
        p.name.toLowerCase().includes(value)
    ));
});

function showCart() {
    document.querySelector(".cart").scrollIntoView({
        behavior: "smooth"
    });
}

function orderWhatsApp() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    // Replace with your WhatsApp number, including country code.
    const phone = "917307294493";

    if (phone.includes("X")) {
        alert("Please add your WhatsApp number in script.js");
        return;
    }

    let message = "Hello Study Smart! I want to order:\n";

    cart.forEach(p => {
        message += `${p.name} x ${p.quantity} = ₹${p.price * p.quantity}\n`;
    });

    message += `Total: ₹${cart.reduce((s,p) => s + p.price*p.quantity, 0)}`;

    window.open(
        "https://wa.me/" + phone + "?text=" + encodeURIComponent(message),
        "_blank"
    );
}

renderProducts();
updateCart();