// ÜRÜNLER
const products = [
    { id: 1, name: "Big Mac", price: 2, img: "https://picsum.photos/seed/bigmac/400/300", qty: 0 },
    { id: 2, name: "Flip Flops", price: 3, img: "https://picsum.photos/seed/flipflop/400/300", qty: 0 },
    { id: 3, name: "Coca-Cola Pack", price: 5, img: "https://picsum.photos/seed/cocacola/400/300", qty: 0 },
    { id: 4, name: "Movie Ticket", price: 12, img: "https://picsum.photos/seed/movie/400/300", qty: 0 },
    { id: 5, name: "Book", price: 15, img: "https://picsum.photos/seed/book/400/300", qty: 0 },
    { id: 6, name: "Video Game", price: 60, img: "https://picsum.photos/seed/game/400/300", qty: 0 },
    { id: 7, name: "Air Jordan Shoes", price: 150, img: "https://picsum.photos/seed/jordan/400/300", qty: 0 },
    { id: 8, name: "Drone", price: 350, img: "https://picsum.photos/seed/drone/400/300", qty: 0 },
    { id: 9, name: "Gaming Console", price: 500, img: "https://picsum.photos/seed/console/400/300", qty: 0 },
    { id: 10, name: "Smartphone", price: 999, img: "https://picsum.photos/seed/phone/400/300", qty: 0 },
    { id: 11, name: "Gaming PC", price: 2500, img: "https://picsum.photos/seed/gamingpc/400/300", qty: 0 },
    { id: 12, name: "Jet Ski", price: 12000, img: "https://picsum.photos/seed/jetski/400/300", qty: 0 },
    { id: 13, name: "Rolex Watch", price: 25000, img: "https://picsum.photos/seed/rolex/400/300", qty: 0 },
    { id: 14, name: "Tesla Model S", price: 85000, img: "https://picsum.photos/seed/tesla/400/300", qty: 0 },
    { id: 15, name: "Ferrari", price: 300000, img: "https://picsum.photos/seed/ferrari/400/300", qty: 0 },
    { id: 16, name: "House", price: 500000, img: "https://picsum.photos/seed/house/400/300", qty: 0 },
    { id: 17, name: "Yacht", price: 7500000, img: "https://picsum.photos/seed/yacht/400/300", qty: 0 },
    { id: 18, name: "Skyscraper", price: 850000000, img: "https://picsum.photos/seed/skyscraper/400/300", qty: 0 },
    { id: 19, name: "Cruise Ship", price: 930000000, img: "https://picsum.photos/seed/cruise/400/300", qty: 0 },
    { id: 20, name: "NBA Team", price: 2200000000, img: "https://picsum.photos/seed/nbateam/400/300", qty: 0 },
];

// BAKİYE
let balance = 100000000000;

// ELEMENTLER
const balanceEl = document.getElementById("balance");
const productsEl = document.getElementById("products");
const receiptSection = document.getElementById("receiptSection");
const receiptItems = document.getElementById("receiptItems");
const totalSpentEl = document.getElementById("totalSpent");

// SAYFA YÜKLENME
document.addEventListener("DOMContentLoaded", function () {
    renderProducts();
});

// ÜRÜNLERİ RENDER ET
function renderProducts() {
    const displayProducts = products
        .map(function (product) {
            return `
            <div class="product-card">
                <img src="${product.img}" alt="${product.name}" class="product-img">
                <div class="product-info">
                    <div class="product-name">${product.name}</div>
                    <div class="product-price">$${formatMoney(product.price)}</div>
                    <div class="product-controls">
                        <button class="btn-sell" 
                                onclick="sellProduct(${product.id})" 
                                ${product.qty === 0 ? "disabled" : ""}>
                            Sell
                        </button>
                        <span class="product-qty">${product.qty}</span>
                        <button class="btn-buy" 
                                onclick="buyProduct(${product.id})"
                                ${product.price > balance ? "disabled" : ""}>
                            Buy
                        </button>
                    </div>
                </div>
            </div>
        `;
        })
        .join("");

    productsEl.innerHTML = displayProducts;
}

// SATIN AL
function buyProduct(id) {
    const product = products.find(function (item) {
        return item.id === id;
    });

    if (product.price <= balance) {
        product.qty++;
        balance -= product.price;
        updateUI();
    }
}

// SAT
function sellProduct(id) {
    const product = products.find(function (item) {
        return item.id === id;
    });

    if (product.qty > 0) {
        product.qty--;
        balance += product.price;
        updateUI();
    }
}

// UI GÜNCELLE
function updateUI() {
    balanceEl.textContent = "$" + formatMoney(balance);
    renderProducts();
    renderReceipt();
}

// FİŞİ RENDER ET
function renderReceipt() {
    // Satın alınan ürünleri filtrele
    const boughtProducts = products.filter(function (product) {
        return product.qty > 0;
    });

    if (boughtProducts.length === 0) {
        receiptSection.style.display = "none";
        return;
    }

    receiptSection.style.display = "block";

    // Toplam harcamayı reduce ile hesapla
    const totalSpent = boughtProducts.reduce(function (total, product) {
        return total + product.price * product.qty;
    }, 0);

    // Ürünleri listele
    const receiptHTML = boughtProducts
        .map(function (product) {
            return `
            <div class="receipt-item">
                <span class="receipt-item-name">${product.name}</span>
                <span class="receipt-item-qty">x${product.qty}</span>
                <span class="receipt-item-total">$${formatMoney(product.price * product.qty)}</span>
            </div>
        `;
        })
        .join("");

    receiptItems.innerHTML = receiptHTML;
    totalSpentEl.textContent = "$" + formatMoney(totalSpent);
}

// PARA FORMATLAMA
function formatMoney(amount) {
    return amount.toLocaleString("en-US");
}