// CHECKOUT PAGE

// Display products and total
let html = "";

for (let i = 0; i < cart.length; i++) {
    let item = cart[i];

    html += `
        <div class="summary-item">
            <span>${safe(item.title)} × ${item.quantity}</span>
            <strong>${money(item.price * item.quantity)}</strong>
        </div>`;
}

get("checkout-items").innerHTML = html;
get("checkout-total").textContent = money(getTotal());

// Check empty cart
if (cart.length === 0) {
    get("place-order").disabled = true;
    get("checkout-message").textContent = "Your cart is empty.";
}

// Place order
function placeOrder(event) {
    event.preventDefault();

    if (cart.length === 0) {
        return;
    }

    // Validate customer details
    if (get("name").value.trim().length < 2) {
        alert("Please enter your full name.");
        return;
    }

    if (get("address").value.trim().length < 5) {
        alert("Please enter your full address.");
        return;
    }

    // Display order details
    get("order-name").textContent = "Name: " + get("name").value;
    get("order-email").textContent = "Email: " + get("email").value;
    get("order-phone").textContent = "Phone: " + get("phone").value;
    get("order-address").textContent = "Address: " + get("address").value;
    get("order-items").innerHTML = html;
    get("order-total").textContent = "Total: " + money(getTotal());

    // Clear shopping cart
    cart = [];
    saveCart();

    // Show order confirmation
    get("checkout-layout").hidden = true;
    get("order-confirmation").hidden = false;
}