// Product Data
const PRODUCTS = [
    { id: 1, name: 'Noir Eclipse Hoodie', price: 180, category: 'Hoodies', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80', description: 'Heavyweight organic cotton hoodie in deep purple-black.' },
    { id: 2, name: 'Golden Era Tee', price: 85, category: 'T-Shirts', image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80', description: 'Premium heavyweight cotton tee with metallic gold print.' },
    { id: 3, name: 'Vantablack Cargo', price: 220, category: 'Pants', image: 'https://images.unsplash.com/photo-1517438476312-10d79c077509?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80', description: 'Tech-wear inspired cargo pants with multiple pockets.' },
    { id: 4, name: 'Obsidian Bomber', price: 350, category: 'Jackets', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80', description: 'Satin finish bomber jacket with quilted lining.' },
];

// State
let cart = [];

// Init
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    renderProducts();
});

// Routing
function router(viewName, productId = null) {
    // Hide all views
    document.querySelectorAll('.view').forEach(el => el.classList.remove('active'));

    // Show target view
    const target = document.getElementById(`${viewName}-view`);
    if (target) target.classList.add('active');

    // logic per view
    if (viewName === 'home' || viewName === 'shop') {
        window.scrollTo(0, 0);
    }

    if (viewName === 'product' && productId) {
        renderProductDetail(productId);
    }
}

// Render Products
function renderProducts() {
    const cardTemplate = (p) => `
        <div class="product-card">
            <div class="product-image-container">
                <img src="${p.image}" alt="${p.name}" class="product-image">
                <div class="product-overlay">
                    <button class="btn btn-primary btn-small" onclick="addToCart(${p.id})">Add to Cart</button>
                    <button class="btn btn-outline btn-small" style="margin-left: 0.5rem; color: white; border-color: white;" onclick="router('product', ${p.id})">View</button>
                </div>
            </div>
            <div class="product-details">
                <h3 class="product-name">${p.name}</h3>
                <p class="product-category">${p.category}</p>
                <p class="product-price">$${p.price.toFixed(2)}</p>
            </div>
        </div>
    `;

    // Featured
    const featuredHTML = PRODUCTS.slice(0, 4).map(cardTemplate).join('');
    document.getElementById('featured-grid').innerHTML = featuredHTML;

    // Shop
    const shopHTML = PRODUCTS.map(cardTemplate).join('');
    document.getElementById('shop-grid').innerHTML = shopHTML;
}

function filterShop(category) {
    const filtered = category === 'All' ? PRODUCTS : PRODUCTS.filter(p => p.category === category);
    const html = filtered.map(p => `
        <div class="product-card">
            <div class="product-image-container">
                <img src="${p.image}" alt="${p.name}" class="product-image">
                <div class="product-overlay">
                    <button class="btn btn-primary btn-small" onclick="addToCart(${p.id})">Add to Cart</button>
                     <button class="btn btn-outline btn-small" style="margin-left: 0.5rem; color: white; border-color: white;" onclick="router('product', ${p.id})">View</button>
                </div>
            </div>
            <div class="product-details">
                <h3 class="product-name">${p.name}</h3>
                <p class="product-category">${p.category}</p>
                <p class="product-price">$${p.price.toFixed(2)}</p>
            </div>
        </div>
    `).join('');
    document.getElementById('shop-grid').innerHTML = html;
    lucide.createIcons();
}

// Render Detail
function renderProductDetail(id) {
    const product = PRODUCTS.find(p => p.id === id);
    if (!product) return;

    const html = `
        <div class="product-image-container" style="background:transparent;">
             <img src="${product.image}" alt="${product.name}" style="width:100%; height:100%; object-fit:cover;">
        </div>
        <div style="display:flex; flex-direction:column; justify-content:center;">
            <h1 style="font-size:2.5rem; margin-bottom:0.5rem;">${product.name}</h1>
            <p style="font-size:1.5rem; color:var(--color-gold); margin-bottom:1.5rem;">$${product.price.toFixed(2)}</p>
            <p style="color:#ccc; margin-bottom:2rem; line-height:1.8;">${product.description}</p>
            
            <div style="margin-bottom:2rem;">
                <p style="color:#888; margin-bottom:0.5rem; text-transform:uppercase; font-size:0.9rem;">Size</p>
                <div style="display:flex; gap:1rem;">
                    <button class="btn btn-outline btn-small" style="width:40px; height:40px;">S</button>
                    <button class="btn btn-primary btn-small" style="width:40px; height:40px;">M</button>
                    <button class="btn btn-outline btn-small" style="width:40px; height:40px;">L</button>
                </div>
            </div>

            <button class="btn btn-primary btn-large" onclick="addToCart(${product.id})">Add to Cart</button>
        </div>
    `;
    document.getElementById('product-detail-content').innerHTML = html;
    window.scrollTo(0, 0);
}

// Cart Logic
function toggleCart() {
    document.getElementById('cart-drawer').classList.toggle('open');
    document.getElementById('cart-backdrop').classList.toggle('open');
    if (document.getElementById('cart-drawer').classList.contains('open')) {
        renderCart();
    }
}

function addToCart(id) {
    const product = PRODUCTS.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartCount();
    toggleCart();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    renderCart();
    updateCartCount();
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const badge = document.getElementById('cart-badge');
    badge.innerText = count;
    badge.style.display = count > 0 ? 'flex' : 'none';
    document.getElementById('cart-count-header').innerText = count;
}

function renderCart() {
    const container = document.getElementById('cart-items');
    if (cart.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #888; margin-top: 2rem;">Your cart is empty.</p>';
        document.getElementById('cart-total-price').innerText = '$0.00';
        return;
    }

    let total = 0;
    const html = cart.map(item => {
        total += item.price * item.quantity;
        return `
            <div class="cart-item">
                <img src="${item.image}" class="cart-item-img">
                <div class="cart-item-info">
                    <div style="display:flex; justify-content:space-between;">
                        <span style="font-weight:500;">${item.name}</span>
                        <span style="color:var(--color-gold);">$${item.price.toFixed(2)}</span>
                    </div>
                    <div style="margin-top:auto; display:flex; justify-content:space-between; align-items:center;">
                        <span style="color:#888; font-size:0.9rem;">Qty: ${item.quantity}</span>
                        <button style="background:none; color:#d32f2f;" onclick="removeFromCart(${item.id})"><i data-lucide="trash-2" style="width:16px;"></i></button>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    container.innerHTML = html;
    document.getElementById('cart-total-price').innerText = '$' + total.toFixed(2);
    lucide.createIcons();
}
