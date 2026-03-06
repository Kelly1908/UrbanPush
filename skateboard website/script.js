// 1. BASKET LOGIC
function addToBasket(name, price) {
    let basket = JSON.parse(localStorage.getItem('skateBasket')) || [];
    basket.push({ name: name, price: parseFloat(price) });
    localStorage.setItem('skateBasket', JSON.stringify(basket));
    alert(name + " added to your bag!");
    updateBasketCount();
}

function updateBasketCount() {
    const basket = JSON.parse(localStorage.getItem('skateBasket')) || [];
    const countElement = document.querySelector('.basket-count');
    if (countElement) countElement.innerText = basket.length;
}

function removeFromBasket(index) {
    let basket = JSON.parse(localStorage.getItem('skateBasket')) || [];
    basket.splice(index, 1);
    localStorage.setItem('skateBasket', JSON.stringify(basket));
    renderBasket();
}

// 2. RENDER BASKET PAGE
function renderBasket() {
    const basket = JSON.parse(localStorage.getItem('skateBasket')) || [];
    const container = document.getElementById('basket-container');
    const summary = document.getElementById('order-summary');
    
    if (!container) return;
    updateBasketCount();

    if (basket.length === 0) {
        container.innerHTML = "<p style='text-align:center;'>Your bag is empty.</p>";
        if (summary) summary.style.display = "none";
        return;
    }

    if (summary) summary.style.display = "block";
    container.innerHTML = "";
    let subtotal = 0;

    basket.forEach((item, index) => {
        subtotal += item.price;
        const itemDiv = document.createElement('div');
        itemDiv.className = 'checkout-item';
        itemDiv.innerHTML = `
            <div class="item-info"><h4>${item.name}</h4><p>Specialist Equipment</p></div>
            <div class="item-actions">
                <span>£${item.price.toFixed(2)}</span>
                <button class="remove-btn" onclick="removeFromBasket(${index})">REMOVE</button>
            </div>`;
        container.appendChild(itemDiv);
    });

    if (document.getElementById('subtotal')) {
        document.getElementById('subtotal').innerText = `£${subtotal.toFixed(2)}`;
        document.getElementById('final-total').innerText = `£${(subtotal + 5).toFixed(2)}`;
    }
}

// 3. RENDER CHECKOUT SUMMARY (This is the one you were missing!)
function renderCheckoutSummary() {
    const basket = JSON.parse(localStorage.getItem('skateBasket')) || [];
    const container = document.getElementById('checkout-summary-items');
    const totalElement = document.getElementById('checkout-final-total');
    
    if (!container || !totalElement) return;

    if (basket.length === 0) {
        container.innerHTML = "<p>No items found.</p>";
        totalElement.innerText = "£0.00";
        return;
    }

    let subtotal = 0;
    container.innerHTML = "";

    basket.forEach(item => {
        subtotal += item.price;
        const p = document.createElement('p');
        p.style = "display:flex; justify-content:space-between; font-size:0.9rem; color:#ccc; margin-bottom:10px;";
        p.innerHTML = `<span>${item.name}</span> <span>£${item.price.toFixed(2)}</span>`;
        container.appendChild(p);
    });

    totalElement.innerText = `£${(subtotal + 5.00).toFixed(2)}`;
}

// 4. MAIN INITIALIZATION (The "Brain")
document.addEventListener('DOMContentLoaded', () => {
    updateBasketCount();
    
    // Auto-run functions based on which page we are on
    if (document.getElementById('basket-container')) renderBasket();
    if (document.getElementById('checkout-summary-items')) renderCheckoutSummary();

    // Auto Year
    const yearSpan = document.getElementById('year');
    if (yearSpan) yearSpan.innerText = new Date().getFullYear();

    // Hamburger Menu
    const burger = document.querySelector('.hamburger');
    const nav = document.querySelector('.nav-links');
    if (burger && nav) {
        burger.addEventListener('click', () => {
            nav.classList.toggle('active');
        });
    }
});

function handleContact(event) {
    event.preventDefault();
    const name = document.getElementById('name').value;
    alert("Thanks, " + name + "! Simon will get back to you soon.");
    document.getElementById('contactForm').reset();
}