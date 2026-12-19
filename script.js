// COMMON CODE - used on every page

// Get saved cart
let cart = JSON.parse(localStorage.getItem("novaCartLKR"));

if (cart == null) {
    cart = [];
}

// Get HTML element
function get(id) {
    return document.getElementById(id);
}

// Display price
function money(price) {
    return "Rs. " + price.toFixed(2);
}

// Protect product text
function safe(text) {
    text = String(text);
    text = text.replaceAll("&", "&amp;");
    text = text.replaceAll("<", "&lt;");
    text = text.replaceAll(">", "&gt;");
    text = text.replaceAll('"', "&quot;");
    text = text.replaceAll("'", "&#39;");
    return text;
}

// Save shopping cart
function saveCart() {
    localStorage.setItem("novaCartLKR", JSON.stringify(cart));

    let count = 0;

    for (let i = 0; i < cart.length; i++) {
        count = count + cart[i].quantity;
    }

    get("cart-count").textContent = count;
}

// Calculate total price
function getTotal() {
    let total = 0;

    for (let i = 0; i < cart.length; i++) {
        total = total + cart[i].price * cart[i].quantity;
    }

    return total;
}

saveCart();
