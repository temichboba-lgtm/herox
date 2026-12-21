
const products = [
    {
        id: 0,
        name: "HEROX Winter",
        type: "Зимние шины",
        season: "winter",
        price: 2999,
        image: "winter.jpg",

        description: `HEROX Winter — зимние автомобильные шины, предназначенные для эксплуатации в условиях низких температур и сложных погодных условий.

Преимущества:
• Направленный рисунок протектора.
• Эластичная резиновая смесь.
• Отвод снега и снежной каши.
• Комфорт при повседневных поездках.

Назначение:
Легковые автомобили и городские кроссоверы.

Сезон: зима.
Тип: легковые шины.

Характеристики являются демонстрационными.`
    },

    {
        id: 1,
        name: "HEROX Sport",
        type: "Летние шины",
        season: "summer",
        price: 2799,
        image: "summer.jpg",

        description: `HEROX Sport — современные летние автомобильные шины для городских поездок и эксплуатации на трассе.

Преимущества:
• Спортивный рисунок протектора.
• Продольные водоотводящие каналы.
• Комфорт при движении по асфальту.
• Конструкция для ежедневных поездок.

Назначение:
Легковые автомобили и спортивные седаны.

Сезон: лето.
Тип: легковые шины.

Характеристики являются демонстрационными.`
    },

    {
        id: 2,
        name: "HEROX All Season",
        type: "Всесезонные шины",
        season: "allseason",
        price: 2499,
        image: "allseason.jpg",

        description: `HEROX All Season — универсальные автомобильные шины для эксплуатации в различных погодных условиях.

Преимущества:
• Универсальный рисунок протектора.
• Сбалансированная конструкция.
• Подходят для сухих и мокрых дорог.
• Комфорт при ежедневных поездках.

Назначение:
Легковые автомобили и кроссоверы в регионах с мягким климатом.

Сезон: всесезонные.
Тип: легковые шины.

Характеристики являются демонстрационными.`
    }
];

// Получаем элементы сайта

const productsContainer = document.getElementById("products");
const modal = document.getElementById("modal");
const cartPanel = document.getElementById("cart-panel");
const overlay = document.getElementById("overlay");
const search = document.getElementById("search");
const seasonFilter = document.getElementById("season-filter");
const sort = document.getElementById("sort");

let selectedProduct = null;
let notificationTimer;

// Загрузка сохранённой корзины

let cart = [];

try {
    const savedCart = JSON.parse(
        localStorage.getItem("heroxCart") || "[]"
    );

    if (Array.isArray(savedCart)) {
        cart = savedCart.filter(item =>
            products.some(p => p.id === item.id) &&
            Number.isInteger(item.quantity) &&
            item.quantity > 0
        );
    }
} catch {
    cart = [];
}

// Форматирование цены

function formatPrice(price) {
    return price.toLocaleString("uk-UA") + " ₴";
}

// Отображение товаров

function renderProducts() {

    const query = search.value.toLowerCase().trim();
    const season = seasonFilter.value;

    let filtered = products.filter(product => {

        const matchesSearch =
            product.name.toLowerCase().includes(query) ||
            product.type.toLowerCase().includes(query);

        const matchesSeason =
            season === "all" ||
            product.season === season;

        return matchesSearch && matchesSeason;
    });

    if (sort.value === "low") {
        filtered.sort((a, b) => a.price - b.price);
    }

    if (sort.value === "high") {
        filtered.sort((a, b) => b.price - a.price);
    }

    productsContainer.innerHTML = "";

    filtered.forEach(product => {

        productsContainer.innerHTML += `
            <article class="product">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                >

                <h3>${product.name}</h3>

                <p>${product.type}</p>

                <div class="price">
                    ${formatPrice(product.price)}
                    <small>/ шт.</small>
                </div>

                <button
                    class="details"
                    onclick="openDetails(${product.id})"
                >
                    Подробнее
                </button>

                <button
                    onclick="addToCart(${product.id})"
                >
                    В корзину
                </button>

            </article>
        `;
    });

    if (filtered.length === 0) {
        productsContainer.innerHTML =
            "<p>Товары не найдены.</p>";
    }
}

// Поиск и фильтры

search.addEventListener("input", renderProducts);
seasonFilter.addEventListener("change", renderProducts);
sort.addEventListener("change", renderProducts);

// Переход к каталогу

document.getElementById("catalog-open").onclick = () => {

    document.getElementById("catalog").scrollIntoView({
        behavior: "smooth"
    });
};

// Описание товара

function openDetails(id) {

    const product = products.find(p => p.id === id);

    if (!product) return;

    selectedProduct = id;

    document.getElementById("modal-image").src =
        product.image;

    document.getElementById("modal-image").alt =
        product.name;

    document.getElementById("modal-title").textContent =
        product.name;

    document.getElementById("modal-description").textContent =
        product.description;

    document.getElementById("modal-price").textContent =
        formatPrice(product.price);

    modal.classList.add("active");
}

function closeDetails() {
    modal.classList.remove("active");
}

document.getElementById("modal-close").onclick = closeDetails;

modal.addEventListener("click", event => {
    if (event.target === modal) {
        closeDetails();
    }
});

document.getElementById("modal-add").onclick = () => {

    if (selectedProduct !== null) {
        addToCart(selectedProduct);
        closeDetails();
        openCart();
    }
};

// Уведомления

function showNotification(message) {

    const notification =
        document.getElementById("notification");

    notification.textContent = message;
    notification.classList.add("active");

    clearTimeout(notificationTimer);

    notificationTimer = setTimeout(() => {
        notification.classList.remove("active");
    }, 2500);
}

// Открытие корзины

function openCart() {
    cartPanel.classList.add("active");
    overlay.classList.add("active");
}

function closeCart() {
    cartPanel.classList.remove("active");
    overlay.classList.remove("active");
}

document.getElementById("cart-open").onclick = openCart;
document.getElementById("cart-close").onclick = closeCart;
overlay.onclick = closeCart;

// Добавление товара

function addToCart(id) {

    const product = products.find(p => p.id === id);

    if (!product) return;

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            id: id,
            quantity: 1
        });
    }

    updateCart();

    showNotification(
        product.name + " добавлен в корзину"
    );
}

// Изменение количества

function changeQuantity(id, amount) {

    const item = cart.find(item => item.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(item => item.id !== id);
    }

    updateCart();
}

// Удаление товара

function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

// Обновление корзины

function updateCart() {

    const container =
        document.getElementById("cart-items");

    container.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach(item => {

        const product =
            products.find(p => p.id === item.id);

        if (!product) return;

        const itemTotal =
            product.price * item.quantity;

        total += itemTotal;
        count += item.quantity;

        container.innerHTML += `
            <div class="cart-item">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                >

                <div>
                    <h4>${product.name}</h4>

                    <p>${formatPrice(itemTotal)}</p>

                    <div class="cart-controls">

                        <button
                            onclick="changeQuantity(${item.id}, -1)"
                        >−</button>

                        <span>${item.quantity}</span>

                        <button
                            onclick="changeQuantity(${item.id}, 1)"
                        >+</button>

                        <button
                            onclick="removeItem(${item.id})"
                        >×</button>

                    </div>
                </div>

            </div>
        `;
    });

    if (cart.length === 0) {
        container.innerHTML =
            "<p>Ваша корзина пуста.</p>";
    }

    document.getElementById("cart-count").textContent =
        count;

    document.getElementById("cart-total").textContent =
        total.toLocaleString("uk-UA");

    document.getElementById("checkout").disabled =
        cart.length === 0;

    document.getElementById("clear-cart").disabled =
        cart.length === 0;

    try {
        localStorage.setItem(
            "heroxCart",
            JSON.stringify(cart)
        );
    } catch {
        console.log("Не удалось сохранить корзину");
    }
}

// Очистка корзины

document.getElementById("clear-cart").onclick = () => {

    if (confirm("Очистить корзину?")) {
        cart = [];
        updateCart();
    }
};

// Демонстрационное оформление заказа

document.getElementById("checkout").onclick = () => {

    if (cart.length === 0) return;

    const total = cart.reduce((sum, item) => {

        const product =
            products.find(p => p.id === item.id);

        return sum + product.price * item.quantity;

    }, 0);

    const confirmed = confirm(
        "Сумма заказа: " + formatPrice(total) +
        "\n\nОформить демонстрационный заказ?" +
        "\nРеальная оплата не производится."
    );

    if (confirmed) {

        cart = [];

        updateCart();
        closeCart();

        showNotification(
            "Демонстрационный заказ оформлен!"
        );
    }
};

// Закрытие окон через Escape

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeDetails();
        closeCart();
    }
});

// Запуск магазина

renderProducts();
updateCart();

console.log("HEROX Store запущен!");
