let cart = [];

const cartBtn = document.getElementById('cart-btn');
const cartModal = document.getElementById('cart-modal');
const closeCart = document.getElementById('close-cart');
const cartItemsList = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const totalPriceEl = document.getElementById('total-price');
const checkoutBtn = document.getElementById('checkout-btn');

// Добавление товара в корзину
function addToCart(name, price) {
    cart.push({ name, price });
    updateCartUI();
}

// Обновление интерфейса корзины
function updateCartUI() {
    cartCount.textContent = cart.length;
    cartItemsList.innerHTML = '';
    
    let total = 0;
    if (cart.length === 0) {
        cartItemsList.innerHTML = '<li style="color: #888; justify-content: center;">Корзина пока пуста</li>';
    } else {
        cart.forEach((item, index) => {
            total += item.price;
            const li = document.createElement('li');
            li.innerHTML = `
                <span>${item.name}</span>
                <span>${item.price} ₽ <button onclick="removeFromCart(${index})" style="background:none;border:none;color:#ff4d4d;cursor:pointer;margin-left:8px;">✕</button></span>
            `;
            cartItemsList.appendChild(li);
        });
    }
    
    totalPriceEl.textContent = total;
}

// Удаление товара
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

// Открыть/закрыть окно корзины
cartBtn.addEventListener('click', () => {
    updateCartUI();
    cartModal.style.display = 'flex';
});

closeCart.addEventListener('click', () => {
    cartModal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === cartModal) {
        cartModal.style.display = 'none';
    }
});

// Оформление заказа
checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Добавьте хотя бы одно блюдо в корзину!');
        return;
    }
    alert('Спасибо за заказ! Курьер уже выехал и будет у вас через 30 минут 🍔');
    cart = [];
    updateCartUI();
    cartModal.style.display = 'none';
});