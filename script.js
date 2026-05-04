let smallCursor = document.getElementById('smallCursor')
let shadowCursor = document.getElementById('shadowCursor')
let mouseX
let mouseY
let animationId = null
let timer = null

document.addEventListener('mousemove', function (eventObject) {
    mouseX = eventObject.clientX
    mouseY = eventObject.clientY

    smallCursor.style.left = mouseX + 'px'
    smallCursor.style.top = mouseY + 'px'

    if (!animationId) {
        animateShadowCursor()
    }

    clearTimeout(timer)
    timer = setTimeout(() => {
        cancelAnimationFrame(animationId)
        animationId = null
    }, 1000)
})

function animateShadowCursor() {
    let currentX = parseFloat(shadowCursor.style.left) || 0
    let currentY = parseFloat(shadowCursor.style.top) || 0

    let distanceX = mouseX - currentX
    let distanceY = mouseY - currentY

    shadowCursor.style.left = currentX + distanceX * 0.1 + 'px'
    shadowCursor.style.top = currentY + distanceY * 0.1 + 'px'

    animationId = requestAnimationFrame(animateShadowCursor)
}

const PRODUCTS = [
    { id: 1, name: "Pro Wireless Headphones", category: "Electronics", price: 189, oldPrice: 249, rating: 4.9, reviews: 1284, emoji: "🎧", badge: "hot", img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&q=80" },
    { id: 2, name: "Smart Watch Series X", category: "Electronics", price: 329, oldPrice: 399, rating: 4.8, reviews: 892, emoji: "⌚", badge: "new" },
    { id: 3, name: "Noise-Cancel Earbuds", category: "Electronics", price: 79, oldPrice: null, rating: 4.7, reviews: 2341, emoji: "🎵", badge: null },
    { id: 4, name: "4K Action Camera", category: "Electronics", price: 249, oldPrice: 299, rating: 4.6, reviews: 567, emoji: "📷", badge: "sale" },
    { id: 5, name: "Silk Evening Dress", category: "Fashion", price: 145, oldPrice: 195, rating: 4.9, reviews: 433, emoji: "👗", badge: "new" },
    { id: 6, name: "Italian Leather Bag", category: "Fashion", price: 289, oldPrice: null, rating: 4.8, reviews: 287, emoji: "👜", badge: "hot" },
    { id: 7, name: "Cashmere Sweater", category: "Fashion", price: 189, oldPrice: 240, rating: 4.7, reviews: 651, emoji: "🧥", badge: "sale" },
    { id: 8, name: "Running Sneakers Pro", category: "Fashion", price: 125, oldPrice: null, rating: 4.6, reviews: 1123, emoji: "👟", badge: null },
    { id: 9, name: "Aromatherapy Diffuser", category: "Home", price: 59, oldPrice: 79, rating: 4.8, reviews: 892, emoji: "🕯️", badge: "sale" },
    { id: 10, name: "Linen Pillow Set", category: "Home", price: 89, oldPrice: null, rating: 4.5, reviews: 345, emoji: "🛋️", badge: null },
    { id: 11, name: "Pour-Over Coffee Set", category: "Home", price: 49, oldPrice: 65, rating: 4.9, reviews: 1567, emoji: "☕", badge: "hot" },
    { id: 12, name: "Bamboo Serving Board", category: "Home", price: 39, oldPrice: null, rating: 4.7, reviews: 234, emoji: "🍽️", badge: "new" },
    { id: 13, name: "Vitamin C Serum", category: "Beauty", price: 38, oldPrice: 55, rating: 4.9, reviews: 3421, emoji: "✨", badge: "hot" },
    { id: 14, name: "Rose Facial Cream", category: "Beauty", price: 62, oldPrice: null, rating: 4.8, reviews: 1234, emoji: "🌹", badge: "new" },
    { id: 15, name: "Jade Roller Set", category: "Beauty", price: 28, oldPrice: 45, rating: 4.6, reviews: 876, emoji: "💎", badge: "sale" },
    { id: 16, name: "Luxury Perfume", category: "Beauty", price: 120, oldPrice: 155, rating: 4.9, reviews: 567, emoji: "🌸", badge: null },
    { id: 17, name: "Yoga Mat Premium", category: "Sports", price: 75, oldPrice: 99, rating: 4.8, reviews: 789, emoji: "🧘", badge: "new" },
    { id: 18, name: "Adjustable Dumbbells", category: "Sports", price: 180, oldPrice: 220, rating: 4.7, reviews: 456, emoji: "🏋️", badge: "hot" },
    { id: 19, name: "Cycling Helmet", category: "Sports", price: 95, oldPrice: null, rating: 4.6, reviews: 321, emoji: "🚴", badge: null },
    { id: 20, name: "Tennis Racket Pro", category: "Sports", price: 140, oldPrice: 170, rating: 4.8, reviews: 234, emoji: "🎾", badge: "sale" },
    { id: 21, name: "Design Thinking", category: "Books", price: 22, oldPrice: 32, rating: 4.9, reviews: 2134, emoji: "📗", badge: "hot" },
    { id: 22, name: "The Art of Investing", category: "Books", price: 18, oldPrice: null, rating: 4.7, reviews: 876, emoji: "📕", badge: "new" },
    { id: 23, name: "Mindfulness Journal", category: "Books", price: 15, oldPrice: 22, rating: 4.8, reviews: 1345, emoji: "📓", badge: "sale" },
    { id: 24, name: "Photography Mastery", category: "Books", price: 35, oldPrice: null, rating: 4.6, reviews: 456, emoji: "📘", badge: null },
];

let cart = [];
let wishlist = new Set();
let currentUser = null;
let sortMode = 'default';
let activeCategoryFilter = '';

function renderProducts() {
    const search = document.getElementById('searchInput').value.toLowerCase();
    const cat = document.getElementById('categoryFilter').value || activeCategoryFilter;
    const price = document.getElementById('priceFilter').value;
    let filtered = PRODUCTS.filter(p => {
        const matchSearch = p.name.toLowerCase().includes(search) || p.category.toLowerCase().includes(search);
        const matchCat = !cat || p.category === cat;
        let matchPrice = true;
        if (price === '0-50') matchPrice = p.price <= 50;
        else if (price === '50-100') matchPrice = p.price >= 50 && p.price <= 100;
        else if (price === '100-200') matchPrice = p.price >= 100 && p.price <= 200;
        else if (price === '200+') matchPrice = p.price >= 200;
        return matchSearch && matchCat && matchPrice;
    });
    if (sortMode === 'price-asc') filtered.sort((a, b) => a.price - b.price);
    else if (sortMode === 'price-desc') filtered.sort((a, b) => b.price - a.price);
    else if (sortMode === 'rating') filtered.sort((a, b) => b.rating - a.rating);
    document.getElementById('resultsCount').textContent = `Showing ${filtered.length} product${filtered.length !== 1 ? 's' : ''}`;
    const grid = document.getElementById('productsGrid');
    if (!filtered.length) {
        grid.innerHTML = '<div class="no-results"><div class="icon">🔍</div><p>No products found.<br><small>Try a different search or filter.</small></p></div>';
        return;
    }
    grid.innerHTML = filtered.map(p => {
        const inCart = cart.find(c => c.id === p.id);
        const inWish = wishlist.has(p.id);
        const stars = '★'.repeat(Math.round(p.rating)) + '☆'.repeat(5 - Math.round(p.rating));
        return `
    <div class="product-card" id="card-${p.id}">
      <div class="product-img">
        ${p.badge ? `<span class="badge badge-${p.badge}">${p.badge}</span>` : ''}
        <button class="wishlist-btn ${inWish ? 'active' : ''}" onclick="toggleWishlist(${p.id})" id="wish-${p.id}">${inWish ? '❤️' : '🤍'}</button>
        <span style="font-size:4.5rem">${p.emoji}</span>
      </div>
      <div class="product-info">
        <div class="product-category">${p.category}</div>
        <div class="product-name">${p.name}</div>
        <div class="stars">${stars} <span>(${p.reviews.toLocaleString()})</span></div>
        <div class="product-footer">
          <div class="price-wrap">
            <span class="price">$${p.price}</span>
            ${p.oldPrice ? `<span class="price-old">$${p.oldPrice}</span>` : ''}
          </div>
          <button class="add-cart-btn ${inCart ? 'added' : ''}" onclick="addToCart(${p.id})" id="btn-${p.id}">
            ${inCart ? '✓ Added' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>`;
    }).join('');
}

function filterProducts() { renderProducts() }

function setSort(mode, el) {
    sortMode = mode;
    document.querySelectorAll('.sort-btn').forEach(b => b.classList.remove('active'));
    el.classList.add('active');
    renderProducts();
}

function setCategory(cat, el) {
    activeCategoryFilter = cat;
    document.getElementById('categoryFilter').value = cat;
    document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
    el.classList.add('active');
    renderProducts();
}

function addToCart(id) {
    const p = PRODUCTS.find(x => x.id === id);
    const existing = cart.find(c => c.id === id);
    if (existing) { existing.qty++; }
    else { cart.push({ ...p, qty: 1 }); }
    updateCartCount();
    const btn = document.getElementById(`btn-${id}`);
    if (btn) { btn.textContent = '✓ Added'; btn.classList.add('added'); }
    showToast(`${p.name} added to cart!`);
}

function toggleWishlist(id) {
    const p = PRODUCTS.find(x => x.id === id);
    if (wishlist.has(id)) { wishlist.delete(id); showToast(`Removed from wishlist`, 'error'); }
    else { wishlist.add(id); showToast(`❤️ ${p.name} wishlisted!`); }
    const btn = document.getElementById(`wish-${id}`);
    if (btn) { btn.textContent = wishlist.has(id) ? '❤️' : '🤍'; btn.classList.toggle('active', wishlist.has(id)); }
}

function updateCartCount() {
    document.getElementById('cartCount').textContent = cart.reduce((a, c) => a + c.qty, 0);
}

function renderCart() {
    const el = document.getElementById('cartItems');
    const footer = document.getElementById('cartFooter');
    if (!cart.length) {
        el.innerHTML = '<div class="empty-cart"><div class="icon">🛒</div><p>Your cart is empty.<br><small>Start adding some products!</small></p></div>';
        footer.innerHTML = '';
        return;
    }
    el.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-img">${item.emoji}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</div>
      </div>
      <div class="cart-item-qty">
        <button class="qty-btn" onclick="changeQty(${item.id},-1)">−</button>
        <span class="qty-num">${item.qty}</span>
        <button class="qty-btn" onclick="changeQty(${item.id},1)">+</button>
      </div>
      <button class="remove-btn" onclick="removeFromCart(${item.id})">🗑</button>
    </div>`).join('');
    const total = cart.reduce((a, c) => a + c.price * c.qty, 0);
    const shipping = total >= 75 ? 0 : 8.99;
    footer.innerHTML = `
    <div style="font-size:0.8rem;color:var(--text3);margin-bottom:10px;text-align:right">${shipping === 0 ? '🎉 Free shipping applied!' : 'Add $' + (75 - total).toFixed(2) + ' more for free shipping'}</div>
    <div style="display:flex;justify-content:space-between;margin-bottom:6px;font-size:0.85rem;color:var(--text2)"><span>Subtotal</span><span>$${total.toFixed(2)}</span></div>
    <div style="display:flex;justify-content:space-between;margin-bottom:14px;font-size:0.85rem;color:var(--text2)"><span>Shipping</span><span>${shipping === 0 ? 'FREE' : '$' + shipping.toFixed(2)}</span></div>
    <div class="cart-total"><span class="cart-total-label">Total</span><span class="cart-total-amount">$${(total + shipping).toFixed(2)}</span></div>
    <button class="submit-btn" onclick="checkout()">Proceed to Checkout →</button>
    <button onclick="clearCart()" style="width:100%;background:none;border:none;color:var(--text3);font-size:0.8rem;margin-top:10px;cursor:pointer;padding:6px">Clear Cart</button>`;
}

function changeQty(id, delta) {
    const item = cart.find(c => c.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) removeFromCart(id);
    else { updateCartCount(); renderCart(); }
}

function removeFromCart(id) {
    cart = cart.filter(c => c.id !== id);
    const btn = document.getElementById(`btn-${id}`);
    if (btn) { btn.textContent = 'Add to Cart'; btn.classList.remove('added'); }
    updateCartCount();
    renderCart();
}

function clearCart() {
    cart.forEach(c => {
        const btn = document.getElementById(`btn-${c.id}`);
        if (btn) { btn.textContent = 'Add to Cart'; btn.classList.remove('added'); }
    });
    cart = []; updateCartCount(); renderCart();
}

function checkout() {
    if (!currentUser) { closeModal('cart'); showToast('Please sign in to checkout', 'error'); setTimeout(() => openModal('signin'), 400); return; }
    showToast('🎉 Order placed! Thank you, ' + currentUser.firstName + '!');
    clearCart(); closeModal('cart');
}

function openModal(type) {
    if (type === 'cart') renderCart();
    document.getElementById(type + 'Overlay').classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeModal(type) {
    document.getElementById(type + 'Overlay').classList.remove('show');
    document.body.style.overflow = '';
}

function closeOnOverlay(e, id) {
    if (e.target.id === id) closeModal(id.replace('Overlay', ''));
}

function switchModal(from, to) {
    closeModal(from);
    setTimeout(() => openModal(to), 300);
}

function handleSignIn() {
    const email = document.getElementById('signinEmail').value;
    const pass = document.getElementById('signinPassword').value;
    if (!email || !pass) { showToast('Please fill all fields', 'error'); return; }
    if (!email.includes('@')) { showToast('Invalid email address', 'error'); return; }
    const name = email.split('@')[0];
    const firstName = name.charAt(0).toUpperCase() + name.slice(1);
    loginUser({ firstName, email });
    closeModal('signin');
    showToast('Welcome back, ' + firstName + '! 👋');
}

function handleSignUp() {
    const first = document.getElementById('signupFirst').value.trim();
    const last = document.getElementById('signupLast').value.trim();
    const email = document.getElementById('signupEmail').value;
    const pass = document.getElementById('signupPassword').value;
    const confirm = document.getElementById('signupConfirm').value;
    if (!first || !last || !email || !pass || !confirm) { showToast('Please fill all fields', 'error'); return; }
    if (!email.includes('@')) { showToast('Invalid email address', 'error'); return; }
    if (pass.length < 8) { showToast('Password must be 8+ characters', 'error'); return; }
    if (pass !== confirm) { showToast('Passwords do not match', 'error'); return; }
    loginUser({ firstName: first, email });
    closeModal('signup');
    showToast('Welcome to LUXE·SHOP, ' + first + '! 🎉');
}

function socialLogin(provider) {
    loginUser({ firstName: provider + 'User', email: provider.toLowerCase() + '@example.com' });
    closeModal('signin'); closeModal('signup');
    showToast('Signed in with ' + provider + ' 👋');
}

function loginUser(user) {
    currentUser = user;
    document.getElementById('userIndicator').style.display = 'flex';
    document.getElementById('userAvatarNav').textContent = user.firstName.charAt(0).toUpperCase();
    document.getElementById('userNameNav').textContent = user.firstName;
    document.getElementById('signInNavBtn').style.display = 'none';
    document.getElementById('signUpNavBtn').textContent = 'Sign Out';
    document.getElementById('signUpNavBtn').onclick = () => signOut();
}

function signOut() {
    currentUser = null;
    document.getElementById('userIndicator').style.display = 'none';
    document.getElementById('signInNavBtn').style.display = '';
    document.getElementById('signUpNavBtn').textContent = 'Sign Up';
    document.getElementById('signUpNavBtn').onclick = () => openModal('signup');
    showToast('You\'ve been signed out.');
}

function showToast(msg, type = '') {
    const c = document.getElementById('toastContainer');
    const t = document.createElement('div');
    t.className = 'toast' + (type === 'error' ? ' error' : '');
    t.textContent = msg;
    c.appendChild(t);
    requestAnimationFrame(() => requestAnimationFrame(() => t.classList.add('show')));
    setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 400); }, 3000);
}

document.addEventListener('keydown', e => { if (e.key === 'Escape') { ['signin', 'signup', 'cart'].forEach(m => closeModal(m)); } });
renderProducts();