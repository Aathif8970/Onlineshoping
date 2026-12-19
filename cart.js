// SHOPPING CART PAGE

function showCart() {
    let html = "";

    for (let i = 0; i < cart.length; i++) {
        let item = cart[i];

        html += `
            <div class="cart-row">
                <img src="${safe(item.thumbnail)}">

                <div class="cart-detail">
                    <h3>${safe(item.title)}</h3>
                    <p>${money(item.price)} each</p>

                    <div class="quantity">
                        <button onclick="changeQuantity(${i}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="changeQuantity(${i}, 1)">+</button>
                    </div>
                </div>

                <strong>${money(item.price * item.quantity)}</strong>
                <button class="remove" onclick="removeItem(${i})">Remove</button>
            </div>`;
    }

    if (cart.length === 0) {
        html = "Your cart is empty.";
    }

    get("cart-items").innerHTML = html;
    get("cart-total").textContent = money(getTotal());
    get("checkout-link").hidden = cart.length === 0;
}

// Change product quantity
function changeQuantity(i, amount) {
    if (cart[i].quantity + amount >= 1) {
        cart[i].quantity += amount;
    }

    saveCart();
    showCart();
}

// Remove product
function removeItem(i) {
    cart.splice(i, 1);
    saveCart();
    showCart();
}

showCart();