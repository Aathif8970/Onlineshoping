// HOME AND PRODUCTS PAGES

let products = [];

// Load products from API
async function loadProducts() {
    try {
        let response = await fetch("https://dummyjson.com/products?limit=10");
        let data = await response.json();
        products = data.products;

        // Convert USD prices to LKR
        for (let i = 0; i < products.length; i++) {
            products[i].price = products[i].price * 300;
        }

        if (get("featured-products")) {
            showProducts(products.slice(0, 4), "featured-products");
            get("product-message").textContent = "";
        } else {
            let categories = [];

            for (let i = 0; i < products.length; i++) {
                let category = products[i].category;

                if (!categories.includes(category)) {
                    categories.push(category);
                    get("category").add(new Option(category));
                }
            }

            get("search").disabled = false;
            get("category").disabled = false;
            get("sort").disabled = false;

            filterProducts();
        }
    } catch (error) {
        get("product-message").textContent = "Cannot load products.";
    }
}

// Display products
function showProducts(list, id) {
    get(id).innerHTML = "";

    for (let i = 0; i < list.length; i++) {
        let p = list[i];

        get(id).innerHTML += `
            <article class="product-card">
                <img src="${safe(p.thumbnail)}" alt="${safe(p.title)}">
                <div class="product-info">
                    <span class="category">${safe(p.category)}</span>
                    <h3>${safe(p.title)}</h3>
                    <p class="rating">★ ${p.rating} / 5</p>
                    <p class="price">${money(p.price)}</p>
                    <button class="button" onclick="addToCart(${p.id})">
                        Add to cart
                    </button>
                </div>
            </article>`;
    }
}

// Search and filter products
function filterProducts() {
    let search = get("search").value.toLowerCase();
    let category = get("category").value;
    let list = [];

    for (let i = 0; i < products.length; i++) {
        let p = products[i];

        if (p.title.toLowerCase().includes(search)) {
            if (category == "" || p.category == category) {
                list.push(p);
            }
        }
    }

    // Sort by price
    if (get("sort").value == "low") {
        list.sort(function(a, b) {
            return a.price - b.price;
        });
    }

    if (get("sort").value == "high") {
        list.sort(function(a, b) {
            return b.price - a.price;
        });
    }

    showProducts(list, "product-list");
    get("product-message").textContent = list.length + " products found";
}

// Add product to shopping cart
function addToCart(id) {
    for (let i = 0; i < cart.length; i++) {
        if (cart[i].id == id) {
            cart[i].quantity++;
            saveCart();
            alert("Added to cart!");
            return;
        }
    }

    for (let i = 0; i < products.length; i++) {
        if (products[i].id == id) {
            let p = products[i];

            cart.push({
                id: p.id,
                title: p.title,
                price: p.price,
                thumbnail: p.thumbnail,
                quantity: 1
            });

            saveCart();
            alert("Added to cart!");
            return;
        }
    }
}

loadProducts();
