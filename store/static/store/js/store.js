/* ==========================================================================
   Sweepkart Unified JS Engine (Storefront + Admin Dashboard SPA)
   ========================================================================== */

// 1. Initial Mock Database
const INITIAL_PRODUCTS = [
  { id: 1, name: "Sweepkart Fit Watch", category: "Accessories", price: 129.99, stock: 45, image: window.STATIC_IMAGES.smartwatch || 'assets/smartwatch.png', salesCount: 88 },
  { id: 2, name: "Sweepkart Sound Pro", category: "Electronics", price: 199.99, stock: 12, image: window.STATIC_IMAGES.headphones || 'assets/headphones.png', salesCount: 65 },
  { id: 3, name: "Pastel Cotton Hoodie", category: "Fashion", price: 49.99, stock: 80, image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=300&h=300&q=80", salesCount: 120 },
  { id: 4, name: "Minimalist Wooden Desk", category: "Home & Living", price: 249.99, stock: 5, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=300&h=300&q=80", salesCount: 15 },
  { id: 5, name: "Ergonomic Lavender Mouse", category: "Electronics", price: 39.99, stock: 30, image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=300&h=300&q=80", salesCount: 42 },
  { id: 6, name: "Sweet Pastel Mug", category: "Home & Living", price: 14.99, stock: 100, image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=300&h=300&q=80", salesCount: 55 },
  { id: 7, name: "Retro Tint Sunglasses", category: "Accessories", price: 59.99, stock: 25, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=300&h=300&q=80", salesCount: 78 },
  { id: 8, name: "Lavender Scented Candle", category: "Home & Living", price: 24.99, stock: 40, image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=300&h=300&q=80", salesCount: 34 },
  { id: 9, name: "Cotton Canvas Tote Bag", category: "Fashion", price: 19.99, stock: 60, image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=300&h=300&q=80", salesCount: 92 }
];

const INITIAL_ORDERS = [
  { id: "SW-1024", customer: "Jane Smith", email: "jane@example.com", date: "2026-08-16", items: [{product: "Sweepkart Fit Watch", qty: 1, price: 129.99}], total: 129.99, paymentStatus: "Paid", status: "Processing" },
  { id: "SW-1023", customer: "David Miller", email: "david@example.com", date: "2026-08-15", items: [{product: "Sweepkart Sound Pro", qty: 1, price: 199.99}, {product: "Pastel Cotton Hoodie", qty: 2, price: 49.99}], total: 299.97, paymentStatus: "Paid", status: "Delivered" },
  { id: "SW-1022", customer: "Emma Watson", email: "emma@example.com", date: "2026-08-15", items: [{product: "Minimalist Wooden Desk", qty: 1, price: 249.99}], total: 249.99, paymentStatus: "Pending", status: "Pending" },
  { id: "SW-1021", customer: "Liam Neeson", email: "liam@example.com", date: "2026-08-14", items: [{product: "Sweepkart Fit Watch", qty: 2, price: 129.99}], total: 259.98, paymentStatus: "Refunded", status: "Cancelled" },
  { id: "SW-1020", customer: "Sophia Loren", email: "sophia@example.com", date: "2026-08-13", items: [{product: "Pastel Cotton Hoodie", qty: 1, price: 49.99}], total: 49.99, paymentStatus: "Paid", status: "Shipped" }
];

const INITIAL_CUSTOMERS = [
  { name: "Jane Smith", email: "jane@example.com", orders: 3, spent: 345.50, joinDate: "2026-04-12", status: "Active" },
  { name: "David Miller", email: "david@example.com", orders: 5, spent: 890.20, joinDate: "2026-01-20", status: "Active" },
  { name: "Emma Watson", email: "emma@example.com", orders: 1, spent: 249.99, joinDate: "2026-08-01", status: "Active" },
  { name: "Liam Neeson", email: "liam@example.com", orders: 2, spent: 519.96, joinDate: "2026-03-15", status: "Suspended" },
  { name: "Sophia Loren", email: "sophia@example.com", orders: 10, spent: 1240.50, joinDate: "2025-11-30", status: "Active" }
];

const INITIAL_NOTIFS = [
  { id: 1, text: "New order #SW-1024 placed by Jane Smith", time: "5 mins ago", read: false, icon: "shopping-cart", color: "rose" },
  { id: 2, text: "Minimalist Wooden Desk is running low on stock (5 left)", time: "2 hours ago", read: false, icon: "alert-triangle", color: "warning" },
  { id: 3, text: "Customer Liam Neeson's account has been Suspended", time: "1 day ago", read: true, icon: "user-x", color: "danger" }
];

// Load persistent state from localStorage or use defaults
let state = {
  products: JSON.parse(localStorage.getItem('sk_products_v2')) || INITIAL_PRODUCTS,
  orders: JSON.parse(localStorage.getItem('sk_orders_v2')) || INITIAL_ORDERS,
  customers: JSON.parse(localStorage.getItem('sk_customers_v2')) || INITIAL_CUSTOMERS,
  notifications: JSON.parse(localStorage.getItem('sk_notifs_v2')) || INITIAL_NOTIFS,
  accentColor: localStorage.getItem('sk_accent_v2') || 'rose',
  storeDetails: JSON.parse(localStorage.getItem('sk_details_v2')) || {
    name: 'Sweepkart',
    currency: 'USD',
    email: 'support@sweepkart.com',
    status: true
  },
  cart: JSON.parse(localStorage.getItem('sk_cart_v2')) || []
};

// Sync functions
function saveState() {
  localStorage.setItem('sk_products_v2', JSON.stringify(state.products));
  localStorage.setItem('sk_orders_v2', JSON.stringify(state.orders));
  localStorage.setItem('sk_customers_v2', JSON.stringify(state.customers));
  localStorage.setItem('sk_notifs_v2', JSON.stringify(state.notifications));
  localStorage.setItem('sk_accent_v2', state.accentColor);
  localStorage.setItem('sk_details_v2', JSON.stringify(state.storeDetails));
  localStorage.setItem('sk_cart_v2', JSON.stringify(state.cart));
}

// 2. Initial Setup Hook
document.addEventListener("DOMContentLoaded", () => {
  // Theme and Clock
  initTheme();
  initClock();
  
  // Navigation / View Switchers
  initViewSwitching();
  initTabNavigation();
  
  // Storefront Components
  renderStorefrontProducts();
  initStorefrontCart();
  initStorefrontCheckout();
  initStorefrontFilters();
  
  // Admin Components
  initNotifications();
  initDashboardCharts();
  renderDashboard();
  renderProducts();
  renderOrders();
  renderCustomers();
  initSettings();
  initModals();
  initSearch();
  initMobileToggle();
  
  // Update Lucide Icons initially
  lucide.createIcons();
});

// 3. View Switcher SPA (Storefront <---> Admin Portal)
function initViewSwitching() {
  const switchAdminBtn = document.getElementById("switch-to-admin-btn");
  const switchStoreBtn = document.getElementById("switch-to-store-btn");
  
  switchAdminBtn.addEventListener("click", (e) => {
    e.preventDefault();
    
    // Switch layout style context
    document.body.className = "admin-active";
    
    // Trigger charts rendering layout updates
    setTimeout(() => {
      if (salesChartInstance) salesChartInstance.resize();
      if (categoryChartInstance) categoryChartInstance.resize();
    }, 100);
    
    // Set admin stats active
    renderDashboard();
    renderProducts();
    renderOrders();
    renderCustomers();
    lucide.createIcons();
  });
  
  switchStoreBtn.addEventListener("click", (e) => {
    e.preventDefault();
    document.body.className = "storefront-active";
    
    // Refresh storefront catalog
    renderStorefrontProducts();
    lucide.createIcons();
  });
  
  // Home link storefront trigger
  document.getElementById("store-link-home").addEventListener("click", (e) => {
    e.preventDefault();
    document.getElementById("store-search-input").value = "";
    document.querySelectorAll(".category-pill").forEach(pill => pill.classList.remove("active"));
    document.querySelector('.category-pill[data-category="all"]').classList.add("active");
    renderStorefrontProducts();
  });
  
  // Explore Shop trigger
  document.getElementById("store-link-shop").addEventListener("click", (e) => {
    e.preventDefault();
    document.querySelector('.category-pill[data-category="all"]').click();
  });
  
  // Explore Hero CTA
  document.getElementById("hero-cta-btn").addEventListener("click", () => {
    document.querySelector('.category-pill[data-category="all"]').click();
  });
}

// 4. Customer Storefront Render & Logic
function renderStorefrontProducts() {
  const grid = document.getElementById("store-catalog-grid");
  grid.innerHTML = "";
  
  const searchVal = document.getElementById("store-search-input").value.toLowerCase();
  const activePill = document.querySelector(".category-pill.active");
  const categoryFilter = activePill ? activePill.dataset.category : "all";
  
  const filtered = state.products.filter(p => {
    const matchesCat = (categoryFilter === "all" || p.category === categoryFilter);
    const matchesSearch = p.name.toLowerCase().includes(searchVal) || p.category.toLowerCase().includes(searchVal);
    return matchesCat && matchesSearch;
  });
  
  if (filtered.length === 0) {
    grid.innerHTML = `<div class="full-width text-secondary" style="grid-column:1/-1; text-align:center; padding:50px 0;">No items match your search. Try looking for other products!</div>`;
    return;
  }
  
  filtered.forEach(p => {
    const card = document.createElement("div");
    card.className = "store-product-card animate-fade-in";
    
    const isOutOfStock = p.stock === 0;
    const stockStatus = isOutOfStock 
      ? `<span class="product-card-stock low-stock">Out of Stock</span>` 
      : (p.stock <= 5 ? `<span class="product-card-stock low-stock">Only ${p.stock} left</span>` : `<span class="product-card-stock in-stock">In Stock</span>`);
      
    card.innerHTML = `
      <div class="store-product-img-wrapper">
        <img src="${p.image}" alt="${p.name}" class="store-product-img" onerror="this.src='https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=300&h=300&q=80'">
      </div>
      <span class="product-card-category">${p.category}</span>
      <h3 class="product-card-title">${p.name}</h3>
      <div class="store-product-actions">
        <div style="display:flex; flex-direction:column; gap:4px;">
          <span class="store-product-price">$${p.price.toFixed(2)}</span>
          ${stockStatus}
        </div>
        <button class="add-to-cart-btn" onclick="triggerAddToCart(${p.id})" ${isOutOfStock ? 'disabled style="opacity:0.5; cursor:not-allowed;"' : ''}>
          <i data-lucide="shopping-cart"></i>
        </button>
      </div>
    `;
    grid.appendChild(card);
  });
  
  lucide.createIcons();
}

function initStorefrontFilters() {
  // Category pills selectors
  const pills = document.querySelectorAll(".category-pill");
  pills.forEach(pill => {
    pill.addEventListener("click", () => {
      pills.forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      renderStorefrontProducts();
    });
  });
  
  // Real-time catalog search
  document.getElementById("store-search-input").addEventListener("input", renderStorefrontProducts);
}

// 5. Shopping Cart Operations
function initStorefrontCart() {
  const trigger = document.getElementById("cart-drawer-trigger");
  const close = document.getElementById("close-cart-drawer");
  const drawer = document.getElementById("store-cart-drawer");
  
  let overlay = document.getElementById("cart-overlay");
  if (!overlay) {
    overlay = document.createElement("div");
    overlay.id = "cart-overlay";
    overlay.className = "cart-overlay hidden";
    document.body.appendChild(overlay);
  }
  
  trigger.addEventListener("click", () => {
    drawer.classList.add("active");
    overlay.classList.remove("hidden");
    setTimeout(() => overlay.classList.add("active"), 10);
    renderCart();
  });
  
  const hideCart = () => {
    drawer.classList.remove("active");
    overlay.classList.remove("active");
    setTimeout(() => overlay.classList.add("hidden"), 350);
  };
  
  close.addEventListener("click", hideCart);
  overlay.addEventListener("click", hideCart);
  
  // Expose triggers
  window.triggerAddToCart = function(id) {
    const product = state.products.find(p => p.id === id);
    if (!product || product.stock <= 0) return;
    
    const cartItem = state.cart.find(item => item.product_id === id);
    if (cartItem) {
      if (cartItem.qty < product.stock) {
        cartItem.qty++;
        addNotification(`Added another "${product.name}" to cart`, "shopping-cart", "rose");
      } else {
        alert("Cannot add more. Limit reached based on available stock.");
        return;
      }
    } else {
      state.cart.push({ product_id: id, qty: 1 });
      addNotification(`Added "${product.name}" to cart`, "shopping-cart", "rose");
    }
    
    saveState();
    renderCart();
    
    // Bounce animation on header cart trigger
    trigger.style.transform = "scale(1.1)";
    setTimeout(() => { trigger.style.transform = "scale(1)"; }, 150);
  };
  
  window.updateCartQty = function(id, delta) {
    const item = state.cart.find(c => c.product_id === id);
    const prod = state.products.find(p => p.id === id);
    if (!item || !prod) return;
    
    const newQty = item.qty + delta;
    if (newQty <= 0) {
      state.cart = state.cart.filter(c => c.product_id !== id);
    } else if (newQty <= prod.stock) {
      item.qty = newQty;
    } else {
      alert("Exceeds available stock!");
      return;
    }
    
    saveState();
    renderCart();
  };
  
  window.removeCartItem = function(id) {
    state.cart = state.cart.filter(c => c.product_id !== id);
    saveState();
    renderCart();
  };
  
  renderCart();
}

function renderCart() {
  const container = document.getElementById("cart-items-list-container");
  const countBadge = document.getElementById("store-cart-badge-count");
  const subtotalEl = document.getElementById("cart-drawer-subtotal-price");
  
  container.innerHTML = "";
  
  let totalItemsCount = 0;
  let subtotalPrice = 0.00;
  
  if (state.cart.length === 0) {
    container.innerHTML = `
      <div class="cart-drawer-empty">
        <i data-lucide="shopping-cart"></i>
        <p>Your cart is empty.</p>
        <span style="font-size:0.8rem;" class="text-secondary">Explore products and add items to begin checkout.</span>
      </div>
    `;
  } else {
    state.cart.forEach(item => {
      const prod = state.products.find(p => p.id === item.product_id);
      if (!prod) return;
      
      totalItemsCount += item.qty;
      subtotalPrice += prod.price * item.qty;
      
      const itemEl = document.createElement("div");
      itemEl.className = "cart-item-card";
      itemEl.innerHTML = `
        <img src="${prod.image}" alt="${prod.name}" class="cart-item-img">
        <div class="cart-item-detail">
          <span class="cart-item-name">${prod.name}</span>
          <span class="cart-item-price">$${(prod.price * item.qty).toFixed(2)}</span>
          <div class="cart-qty-row">
            <button class="qty-control-btn" onclick="updateCartQty(${prod.id}, -1)">-</button>
            <span class="cart-item-qty">${item.qty}</span>
            <button class="qty-control-btn" onclick="updateCartQty(${prod.id}, 1)">+</button>
          </div>
        </div>
        <button class="cart-item-delete" onclick="removeCartItem(${prod.id})">
          <i data-lucide="trash-2"></i>
        </button>
      `;
      container.appendChild(itemEl);
    });
  }
  
  countBadge.textContent = totalItemsCount;
  subtotalEl.textContent = `$${subtotalPrice.toFixed(2)}`;
  
  // Re-create icons in drawer list
  lucide.createIcons();
}

// 6. Checkout Process Setup
function initStorefrontCheckout() {
  const checkoutBtn = document.getElementById("cart-checkout-btn");
  const modal = document.getElementById("checkout-modal");
  const close = document.getElementById("close-checkout-modal");
  const cancel = document.getElementById("cancel-checkout-btn");
  const form = document.getElementById("checkout-form");
  
  checkoutBtn.addEventListener("click", () => {
    if (state.cart.length === 0) {
      alert("Your shopping cart is empty!");
      return;
    }
    
    // Set total label
    let orderTotal = 0;
    state.cart.forEach(item => {
      const prod = state.products.find(p => p.id === item.product_id);
      if (prod) orderTotal += prod.price * item.qty;
    });
    
    document.getElementById("checkout-order-total").textContent = `$${orderTotal.toFixed(2)}`;
    modal.classList.add("active");
  });
  
  const hideModal = () => modal.classList.remove("active");
  close.addEventListener("click", hideModal);
  cancel.addEventListener("click", hideModal);
  
  // Form submission simulates order placement
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    
    const customerName = document.getElementById("c-name").value;
    const customerEmail = document.getElementById("c-email").value;
    const address = document.getElementById("c-address").value;
    
    // Construct order items list
    let orderTotal = 0;
    const orderItems = state.cart.map(item => {
      const prod = state.products.find(p => p.id === item.product_id);
      const subtotal = prod ? prod.price * item.qty : 0;
      orderTotal += subtotal;
      
      // Deduct stock quantity in inventory
      if (prod) {
        prod.stock = Math.max(0, prod.stock - item.qty);
        prod.salesCount = (prod.salesCount || 0) + item.qty;
        
        if (prod.stock <= 5) {
          addNotification(`Stock running low for ${prod.name} (${prod.stock} items remaining)`, "alert-triangle", "warning");
        }
      }
      
      return {
        product: prod ? prod.name : "Unknown Item",
        qty: item.qty,
        price: prod ? prod.price : 0
      };
    });
    
    // Add customer to customer list if they don't exist
    const custExists = state.customers.find(c => c.email.toLowerCase() === customerEmail.toLowerCase());
    if (custExists) {
      custExists.orders++;
      custExists.spent += orderTotal;
    } else {
      state.customers.push({
        name: customerName,
        email: customerEmail,
        orders: 1,
        spent: orderTotal,
        joinDate: new Date().toISOString().split('T')[0],
        status: "Active"
      });
    }
    
    // Create new Order ID
    const newOrderId = `SW-${1020 + state.orders.length + 1}`;
    const newOrder = {
      id: newOrderId,
      customer: customerName,
      email: customerEmail,
      date: new Date().toISOString().split('T')[0],
      items: orderItems,
      total: orderTotal,
      paymentStatus: "Paid",
      status: "Pending"
    };
    
    state.orders.unshift(newOrder);
    
    // Activity logs
    addNotification(`New order #${newOrderId} placed by ${customerName} ($${orderTotal.toFixed(2)})`, "shopping-cart", "rose");
    
    // Reset Cart
    state.cart = [];
    saveState();
    
    // Close forms
    hideModal();
    document.getElementById("store-cart-drawer").classList.remove("active");
    const overlay = document.getElementById("cart-overlay");
    if (overlay) {
      overlay.classList.remove("active");
      overlay.classList.add("hidden");
    }
    form.reset();
    
    // Alert customer
    alert(`Thank you for your order! Your Sweepkart order #${newOrderId} has been successfully simulated.`);
    
    // Refresh storefront and admin components
    renderStorefrontProducts();
    renderCart();
    renderDashboard();
    renderProducts();
    renderOrders();
    renderCustomers();
  });
}

// 7. General Custom Theme Accents
function initTheme() {
  setAccentColor(state.accentColor);
  document.querySelectorAll(".color-accent-btn").forEach(btn => {
    if (btn.dataset.accent === state.accentColor) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
}

function setAccentColor(accentName) {
  const root = document.documentElement;
  state.accentColor = accentName;
  saveState();
  
  const themes = {
    rose: {
      primary: '#ec4899',
      secondary: '#f43f5e',
      light: 'rgba(236, 72, 153, 0.15)',
      gradient: 'linear-gradient(135deg, #ec4899, #f43f5e)'
    },
    violet: {
      primary: '#7c3aed',
      secondary: '#a78bfa',
      light: 'rgba(124, 58, 237, 0.15)',
      gradient: 'linear-gradient(135deg, #7c3aed, #8b5cf6)'
    },
    pink: {
      primary: '#ec4899',
      secondary: '#f472b6',
      light: 'rgba(236, 72, 153, 0.12)',
      gradient: 'linear-gradient(135deg, #ec4899, #ec4899)'
    },
    lavender: {
      primary: '#818cf8',
      secondary: '#c7d2fe',
      light: 'rgba(129, 140, 248, 0.15)',
      gradient: 'linear-gradient(135deg, #818cf8, #a5b4fc)'
    }
  };
  
  const activeTheme = themes[accentName] || themes.rose;
  root.style.setProperty('--accent-primary', activeTheme.primary);
  root.style.setProperty('--accent-secondary', activeTheme.secondary);
  root.style.setProperty('--accent-light', activeTheme.light);
  root.style.setProperty('--accent-gradient', activeTheme.gradient);
  
  updateChartColors();
}

// 8. Digital Clock Widget
function initClock() {
  const clockEl = document.getElementById("current-time");
  function tick() {
    const now = new Date();
    clockEl.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  }
  tick();
  setInterval(tick, 1000);
}

// 9. Tab Navigation inside Admin Panel
function initTabNavigation() {
  const navLinks = document.querySelectorAll(".nav-link");
  const tabPanels = document.querySelectorAll(".tab-panel");
  const pageTitle = document.getElementById("page-title");
  const pageSubtitle = document.getElementById("page-subtitle");
  
  const tabMeta = {
    dashboard: { title: "Dashboard Overview", sub: `Welcome back, Sarah. Here's your ${state.storeDetails.name} summary.` },
    products: { title: "Product Catalog", sub: "Add, edit and monitor inventory stocks and catalog items." },
    orders: { title: "Orders Management", sub: "View transactional order streams and process shipments." },
    customers: { title: "Customer Database", sub: "Manage user registrations, total spent indices, and activity statuses." },
    settings: { title: "Admin Portal Settings", sub: "Store configurations, administrator controls, and UI customisation." }
  };
  
  function switchTab(tabId) {
    navLinks.forEach(link => {
      if (link.dataset.tab === tabId) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });
    
    tabPanels.forEach(panel => {
      if (panel.id === `tab-${tabId}`) {
        panel.classList.add("active");
      } else {
        panel.classList.remove("active");
      }
    });
    
    if (tabMeta[tabId]) {
      pageTitle.textContent = tabMeta[tabId].title;
      pageSubtitle.textContent = tabMeta[tabId].sub;
    }
    
    document.querySelector(".sidebar").classList.remove("active");
    lucide.createIcons();
  }
  
  navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      switchTab(link.dataset.tab);
    });
  });
  
  document.querySelectorAll("[data-tab-link]").forEach(el => {
    el.addEventListener("click", () => {
      switchTab(el.dataset.tabLink);
    });
  });
}

// 10. Admin Notification Center Panel
function initNotifications() {
  const notifBtn = document.getElementById("notif-btn");
  const notifDropdown = document.getElementById("notif-dropdown");
  const notifList = document.getElementById("notif-list");
  const markAllReadBtn = document.getElementById("mark-all-read");
  const notifDot = document.querySelector(".notif-dot");
  
  notifBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    notifDropdown.classList.toggle("hidden");
  });
  
  document.addEventListener("click", () => {
    notifDropdown.classList.add("hidden");
  });
  
  notifDropdown.addEventListener("click", (e) => {
    e.stopPropagation();
  });
  
  function renderNotifs() {
    notifList.innerHTML = "";
    let unreadCount = 0;
    
    state.notifications.forEach(n => {
      if (!n.read) unreadCount++;
      
      const item = document.createElement("div");
      item.className = `notif-item ${n.read ? '' : 'unread'}`;
      
      let iconColorClass = "bg-pink-light text-rose";
      if (n.color === "warning") iconColorClass = "bg-lavender-light text-lavender";
      if (n.color === "danger") iconColorClass = "bg-pink-light text-rose";
      
      item.innerHTML = `
        <div class="notif-item-icon ${iconColorClass}">
          <i data-lucide="${n.icon || 'bell'}" style="width:16px;height:16px;"></i>
        </div>
        <div class="notif-item-details">
          <span class="notif-item-text">${n.text}</span>
          <span class="notif-item-time">${n.time}</span>
        </div>
      `;
      
      item.addEventListener("click", () => {
        n.read = true;
        saveState();
        renderNotifs();
      });
      
      notifList.appendChild(item);
    });
    
    if (unreadCount > 0) {
      notifDot.classList.remove("hidden");
    } else {
      notifDot.classList.add("hidden");
    }
    
    lucide.createIcons();
  }
  
  markAllReadBtn.addEventListener("click", () => {
    state.notifications.forEach(n => n.read = true);
    saveState();
    renderNotifs();
  });
  
  renderNotifs();
}

// 11. Chart.js Graphs Configuration
let salesChartInstance = null;
let categoryChartInstance = null;

function initDashboardCharts() {
  const salesCtx = document.getElementById('salesChart').getContext('2d');
  const categoryCtx = document.getElementById('categoryChart').getContext('2d');
  
  const primaryColor = getComputedStyle(document.documentElement).getPropertyValue('--accent-primary').trim() || '#ec4899';
  const secondaryColor = getComputedStyle(document.documentElement).getPropertyValue('--accent-secondary').trim() || '#f43f5e';
  const lavenderColor = '#8b5cf6';
  
  salesChartInstance = new Chart(salesCtx, {
    type: 'line',
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
      datasets: [{
        label: 'Revenue ($)',
        data: [12000, 15000, 14200, 18500, 22000, 19800, 24000, 24892.50],
        borderColor: primaryColor,
        backgroundColor: 'rgba(236, 72, 153, 0.05)',
        fill: true,
        tension: 0.4,
        borderWidth: 3,
        pointBackgroundColor: primaryColor,
        pointHoverRadius: 8
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: {
          grid: { color: 'rgba(0, 0, 0, 0.04)' },
          ticks: { color: '#64748b', font: { family: 'Plus Jakarta Sans', weight: 600 } }
        },
        x: {
          grid: { display: false },
          ticks: { color: '#64748b', font: { family: 'Plus Jakarta Sans', weight: 600 } }
        }
      }
    }
  });
  
  categoryChartInstance = new Chart(categoryCtx, {
    type: 'doughnut',
    data: {
      labels: ['Accessories', 'Electronics', 'Fashion', 'Home & Living'],
      datasets: [{
        data: [25, 35, 20, 20],
        backgroundColor: [
          primaryColor,
          lavenderColor,
          secondaryColor,
          'rgba(148, 163, 184, 0.3)'
        ],
        borderWidth: 2,
        borderColor: '#ffffff'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            color: '#475569',
            font: { family: 'Plus Jakarta Sans', weight: 700, size: 11 },
            boxWidth: 12,
            padding: 14
          }
        }
      },
      cutout: '70%'
    }
  });
  
  const monthlyBtn = document.getElementById("btn-chart-monthly");
  const weeklyBtn = document.getElementById("btn-chart-weekly");
  
  monthlyBtn.addEventListener("click", () => {
    monthlyBtn.classList.add("active");
    weeklyBtn.classList.remove("active");
    salesChartInstance.data.labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'];
    salesChartInstance.data.datasets[0].data = [12000, 15000, 14200, 18500, 22000, 19800, 24000, 24892.50];
    salesChartInstance.update();
  });
  
  weeklyBtn.addEventListener("click", () => {
    weeklyBtn.classList.add("active");
    monthlyBtn.classList.remove("active");
    salesChartInstance.data.labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    salesChartInstance.data.datasets[0].data = [2100, 3400, 2800, 4500, 3900, 5200, 4800];
    salesChartInstance.update();
  });
}

function updateChartColors() {
  if (!salesChartInstance || !categoryChartInstance) return;
  
  const primaryColor = getComputedStyle(document.documentElement).getPropertyValue('--accent-primary').trim();
  const secondaryColor = getComputedStyle(document.documentElement).getPropertyValue('--accent-secondary').trim();
  const lavenderColor = '#8b5cf6';
  
  salesChartInstance.data.datasets[0].borderColor = primaryColor;
  salesChartInstance.data.datasets[0].pointBackgroundColor = primaryColor;
  salesChartInstance.update();
  
  categoryChartInstance.data.datasets[0].backgroundColor = [
    primaryColor,
    lavenderColor,
    secondaryColor,
    'rgba(148, 163, 184, 0.3)'
  ];
  categoryChartInstance.update();
}

// 12. Render Admin Dashboard Tab Contents
function renderDashboard() {
  const totalRevenue = state.orders
    .filter(o => o.status !== "Cancelled")
    .reduce((sum, o) => sum + o.total, 0);
  
  const totalOrdersCount = state.orders.length;
  const activeCustCount = state.customers.filter(c => c.status === "Active").length;
  
  document.getElementById("stat-revenue").textContent = `$${totalRevenue.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
  document.getElementById("stat-orders").textContent = totalOrdersCount;
  document.getElementById("stat-customers").textContent = activeCustCount;
  
  const pendingOrders = state.orders.filter(o => o.status === "Pending" || o.status === "Processing").length;
  const badgeEl = document.getElementById("orders-badge-count");
  badgeEl.textContent = pendingOrders;
  if (pendingOrders === 0) {
    badgeEl.classList.add("hidden");
  } else {
    badgeEl.classList.remove("hidden");
  }

  const recentTbody = document.getElementById("recent-orders-tbody");
  recentTbody.innerHTML = "";
  
  const recentOrders = [...state.orders]
    .sort((a,b) => new Date(b.date) - new Date(a.date))
    .slice(0, 4);
    
  recentOrders.forEach(o => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>#${o.id}</strong></td>
      <td>${o.customer}</td>
      <td>${o.items.map(item => `${item.qty}x ${item.product}`).join(", ")}</td>
      <td>$${o.total.toFixed(2)}</td>
      <td><span class="badge ${getStatusBadgeClass(o.status)}">${o.status}</span></td>
    `;
    recentTbody.appendChild(tr);
  });
  
  const topListContainer = document.getElementById("top-products-list");
  topListContainer.innerHTML = "";
  
  const sortedProducts = [...state.products]
    .sort((a,b) => b.salesCount - a.salesCount)
    .slice(0, 3);
    
  const maxSales = sortedProducts.length > 0 ? sortedProducts[0].salesCount : 100;
  
  sortedProducts.forEach(p => {
    const pct = Math.round((p.salesCount / maxSales) * 100);
    const div = document.createElement("div");
    div.className = "product-list-item";
    div.innerHTML = `
      <img src="${p.image}" alt="${p.name}" class="product-item-img" onerror="this.src='https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=100&h=100&q=80'">
      <div class="product-item-info">
        <span class="product-item-name">${p.name}</span>
        <span class="product-item-sales">${p.salesCount} sales</span>
        <div class="product-item-progress-bar">
          <div class="product-item-progress" style="width: ${pct}%;"></div>
        </div>
      </div>
    `;
    topListContainer.appendChild(div);
  });
}

function getStatusBadgeClass(status) {
  switch (status) {
    case "Pending": return "badge-warning";
    case "Processing": return "badge-lavender";
    case "Shipped": return "badge-rose";
    case "Delivered": return "badge-success";
    case "Cancelled": return "badge-danger";
    default: return "badge-rose";
  }
}

// 13. Admin Products CRUD rendering & Filters
function renderProducts() {
  const container = document.getElementById("products-grid-container");
  container.innerHTML = "";
  
  const categoryFilter = document.getElementById("product-category-filter").value;
  const searchQuery = document.getElementById("product-search").value.toLowerCase();
  
  const filtered = state.products.filter(p => {
    const matchesCat = (categoryFilter === "all" || p.category === categoryFilter);
    const matchesSearch = p.name.toLowerCase().includes(searchQuery) || p.category.toLowerCase().includes(searchQuery);
    return matchesCat && matchesSearch;
  });
  
  if (filtered.length === 0) {
    container.innerHTML = `<div class="full-width text-secondary" style="grid-column: 1/-1; text-align: center; padding: 40px;">No products found in inventory.</div>`;
    return;
  }
  
  filtered.forEach(p => {
    const card = document.createElement("div");
    card.className = "product-card glass-card animate-fade-in";
    
    const stockClass = p.stock <= 5 ? "low-stock" : "in-stock";
    const stockText = p.stock === 0 ? "Out of Stock" : (p.stock <= 5 ? `Low Stock: ${p.stock}` : `In Stock: ${p.stock}`);
    
    card.innerHTML = `
      <div class="product-card-img-wrapper">
        <img src="${p.image}" alt="${p.name}" class="product-card-img" onerror="this.src='https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=300&h=300&q=80'">
        <div class="product-card-actions">
          <button class="action-btn-small action-edit" onclick="editProduct(${p.id})">
            <i data-lucide="edit-3"></i>
          </button>
          <button class="action-btn-small action-delete" onclick="deleteProduct(${p.id})">
            <i data-lucide="trash-2"></i>
          </button>
        </div>
      </div>
      <span class="product-card-category">${p.category}</span>
      <h3 class="product-card-title">${p.name}</h3>
      <div class="product-card-footer">
        <span class="product-card-price">$${p.price.toFixed(2)}</span>
        <span class="product-card-stock ${stockClass}">${stockText}</span>
      </div>
    `;
    container.appendChild(card);
  });
  
  lucide.createIcons();
}

window.deleteProduct = function(id) {
  if (confirm("Are you sure you want to delete this product?")) {
    state.products = state.products.filter(p => p.id !== id);
    saveState();
    renderProducts();
    renderStorefrontProducts();
    renderDashboard();
    
    addNotification(`Product with ID ${id} was deleted from catalog`, "trash-2", "danger");
  }
};

window.editProduct = function(id) {
  const p = state.products.find(item => item.id === id);
  if (!p) return;
  
  document.getElementById("modal-title").textContent = "Edit Product";
  document.getElementById("product-id").value = p.id;
  document.getElementById("p-name").value = p.name;
  document.getElementById("p-category").value = p.category;
  document.getElementById("p-price").value = p.price;
  document.getElementById("p-stock").value = p.stock;
  document.getElementById("p-image-select").value = p.image;
  
  document.getElementById("product-modal").classList.add("active");
};

// 14. Admin Orders Tab Table Rendering
function renderOrders() {
  const tbody = document.getElementById("orders-tbody");
  tbody.innerHTML = "";
  
  const statusFilter = document.getElementById("order-status-filter").value;
  const searchQuery = document.getElementById("order-search").value.toLowerCase();
  
  const filtered = state.orders.filter(o => {
    const matchesStatus = (statusFilter === "all" || o.status === statusFilter);
    const matchesSearch = o.customer.toLowerCase().includes(searchQuery) || o.id.toLowerCase().includes(searchQuery);
    return matchesStatus && matchesSearch;
  });
  
  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align: center;" class="text-secondary">No orders found.</td></tr>`;
    return;
  }
  
  filtered.forEach(o => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>#${o.id}</strong></td>
      <td>${o.customer}</td>
      <td>${o.date}</td>
      <td>${o.items.map(item => `${item.qty}x ${item.product}`).join(", ")}</td>
      <td>$${o.total.toFixed(2)}</td>
      <td><span class="badge ${o.paymentStatus === 'Paid' ? 'badge-success' : 'badge-warning'}">${o.paymentStatus}</span></td>
      <td><span class="badge ${getStatusBadgeClass(o.status)}">${o.status}</span></td>
      <td>
        <button class="btn-outline" onclick="viewOrderDetails('${o.id}')">Manage</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

window.viewOrderDetails = function(id) {
  const o = state.orders.find(item => item.id === id);
  if (!o) return;
  
  document.getElementById("order-modal-title").textContent = `Order Details: #${o.id}`;
  document.getElementById("om-customer").textContent = `${o.customer} (${o.email})`;
  document.getElementById("om-date").textContent = o.date;
  document.getElementById("om-total").textContent = `$${o.total.toFixed(2)}`;
  
  const itemsContainer = document.getElementById("om-items-list");
  itemsContainer.innerHTML = "";
  o.items.forEach(item => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${item.product} (x${item.qty})</span>
      <span>$${(item.price * item.qty).toFixed(2)}</span>
    `;
    itemsContainer.appendChild(li);
  });
  
  const statusSelect = document.getElementById("om-status-select");
  statusSelect.value = o.status;
  statusSelect.dataset.activeOrderId = o.id;
  
  document.getElementById("order-modal").classList.add("active");
};

// 15. Admin Customers Tab rendering
function renderCustomers() {
  const tbody = document.getElementById("customers-tbody");
  tbody.innerHTML = "";
  
  const searchQuery = document.getElementById("customer-search").value.toLowerCase();
  
  const filtered = state.customers.filter(c => {
    return c.name.toLowerCase().includes(searchQuery) || c.email.toLowerCase().includes(searchQuery);
  });
  
  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align: center;" class="text-secondary">No customers found.</td></tr>`;
    return;
  }
  
  filtered.forEach(c => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>
        <div class="user-cell">
          <img src="https://api.dicebear.com/7.x/adventurer/svg?seed=${c.name}" alt="${c.name}">
          <span>${c.name}</span>
        </div>
      </td>
      <td>${c.email}</td>
      <td>${c.orders}</td>
      <td>$${c.spent.toFixed(2)}</td>
      <td>${c.joinDate}</td>
      <td><span class="badge ${c.status === 'Active' ? 'badge-success' : 'badge-danger'}">${c.status}</span></td>
      <td>
        <button class="btn-outline" onclick="toggleCustomerStatus('${c.email}')">
          ${c.status === 'Active' ? 'Suspend' : 'Activate'}
        </button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

window.toggleCustomerStatus = function(email) {
  const c = state.customers.find(item => item.email === email);
  if (!c) return;
  
  c.status = c.status === "Active" ? "Suspended" : "Active";
  saveState();
  renderCustomers();
  renderDashboard();
  
  addNotification(`Customer account status changed for ${c.name}`, "users", c.status === "Active" ? "rose" : "danger");
};

// 16. Admin General Settings
function initSettings() {
  const shopNameInput = document.getElementById("shop-name");
  const shopCurrencySelect = document.getElementById("shop-currency");
  const supportEmailInput = document.getElementById("support-email");
  const shopStatusCheckbox = document.getElementById("shop-status");
  const generalForm = document.getElementById("settings-general-form");
  
  shopNameInput.value = state.storeDetails.name;
  shopCurrencySelect.value = state.storeDetails.currency;
  supportEmailInput.value = state.storeDetails.email;
  shopStatusCheckbox.checked = state.storeDetails.status;
  
  generalForm.addEventListener("submit", (e) => {
    e.preventDefault();
    
    state.storeDetails.name = shopNameInput.value;
    state.storeDetails.currency = shopCurrencySelect.value;
    state.storeDetails.email = supportEmailInput.value;
    state.storeDetails.status = shopStatusCheckbox.checked;
    
    saveState();
    
    // Update logo brand values across headers
    document.querySelectorAll(".logo-brand").forEach(logo => {
      logo.textContent = state.storeDetails.name;
    });
    
    alert("Sweepkart settings saved successfully!");
    addNotification("Storefront general configurations updated", "settings", "rose");
  });
  
  // Set logo values initially
  document.querySelectorAll(".logo-brand").forEach(logo => {
    logo.textContent = state.storeDetails.name;
  });
  
  // Accent color selectors
  document.querySelectorAll(".color-accent-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".color-accent-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      
      const selectedAccent = btn.dataset.accent;
      setAccentColor(selectedAccent);
      
      addNotification(`Dashboard layout highlight color updated to ${selectedAccent}`, "palette", "rose");
    });
  });
}

function addNotification(text, icon = "bell", color = "rose") {
  const newNotif = {
    id: Date.now(),
    text: text,
    time: "Just now",
    read: false,
    icon: icon,
    color: color
  };
  state.notifications.unshift(newNotif);
  if (state.notifications.length > 10) {
    state.notifications.pop();
  }
  saveState();
  
  const notifDropdownWrapper = document.querySelector(".notification-dropdown-wrapper");
  if (notifDropdownWrapper) {
    initNotifications();
  }
}

// 17. CRUD Modal Actions Setup
function initModals() {
  const pModal = document.getElementById("product-modal");
  const pForm = document.getElementById("product-form");
  const addBtn = document.getElementById("add-product-btn");
  const closePModal = document.getElementById("close-product-modal");
  const cancelPBtn = document.getElementById("cancel-product-btn");
  
  addBtn.addEventListener("click", () => {
    document.getElementById("modal-title").textContent = "Add New Product";
    document.getElementById("product-id").value = "";
    pForm.reset();
    pModal.classList.add("active");
  });
  
  const hidePModal = () => pModal.classList.remove("active");
  closePModal.addEventListener("click", hidePModal);
  cancelPBtn.addEventListener("click", hidePModal);
  
  pForm.addEventListener("submit", (e) => {
    e.preventDefault();
    
    const pid = document.getElementById("product-id").value;
    const name = document.getElementById("p-name").value;
    const category = document.getElementById("p-category").value;
    const price = parseFloat(document.getElementById("p-price").value);
    const stock = parseInt(document.getElementById("p-stock").value);
    const image = document.getElementById("p-image-select").value;
    
    // Check template references and rewrite path if it is local asset
    let resolvedImage = image;
    if (image === "assets/smartwatch.png") {
      resolvedImage = window.STATIC_IMAGES.smartwatch || 'assets/smartwatch.png';
    } else if (image === "assets/headphones.png") {
      resolvedImage = window.STATIC_IMAGES.headphones || 'assets/headphones.png';
    }
    
    if (pid) {
      const idx = state.products.findIndex(p => p.id === parseInt(pid));
      if (idx !== -1) {
        state.products[idx] = {
          ...state.products[idx],
          name,
          category,
          price,
          stock,
          image: resolvedImage
        };
        addNotification(`Product "${name}" details modified`, "package", "rose");
      }
    } else {
      const newId = state.products.length > 0 ? Math.max(...state.products.map(p => p.id)) + 1 : 1;
      state.products.push({
        id: newId,
        name,
        category,
        price,
        stock,
        image: resolvedImage,
        salesCount: 0
      });
      addNotification(`New product "${name}" added to inventory catalog`, "plus", "rose");
    }
    
    saveState();
    renderProducts();
    renderStorefrontProducts();
    renderDashboard();
    hidePModal();
  });
  
  const oModal = document.getElementById("order-modal");
  const closeOModal = document.getElementById("close-order-modal");
  const closeOBtn = document.getElementById("close-order-btn");
  const omStatusSelect = document.getElementById("om-status-select");
  
  const hideOModal = () => {
    const activeId = omStatusSelect.dataset.activeOrderId;
    if (activeId) {
      const o = state.orders.find(item => item.id === activeId);
      if (o && o.status !== omStatusSelect.value) {
        const oldStatus = o.status;
        o.status = omStatusSelect.value;
        saveState();
        renderOrders();
        renderDashboard();
        addNotification(`Order #${o.id} status modified from ${oldStatus} to ${o.status}`, "shopping-cart", "rose");
      }
    }
    oModal.classList.remove("active");
  };
  
  closeOModal.addEventListener("click", hideOModal);
  closeOBtn.addEventListener("click", hideOModal);
}

// 18. Filters & Search Routing
function initSearch() {
  document.getElementById("product-search").addEventListener("input", renderProducts);
  document.getElementById("product-category-filter").addEventListener("change", renderProducts);
  
  document.getElementById("order-search").addEventListener("input", renderOrders);
  document.getElementById("order-status-filter").addEventListener("change", renderOrders);
  
  document.getElementById("customer-search").addEventListener("input", renderCustomers);
  
  const globSearch = document.getElementById("global-search");
  globSearch.addEventListener("input", (e) => {
    const val = e.target.value;
    const activeTabPanel = document.querySelector(".tab-panel.active");
    if (activeTabPanel.id === "tab-dashboard") {
      document.getElementById("product-search").value = val;
      document.getElementById("order-search").value = val;
      renderProducts();
      renderOrders();
    } else if (activeTabPanel.id === "tab-products") {
      document.getElementById("product-search").value = val;
      renderProducts();
    } else if (activeTabPanel.id === "tab-orders") {
      document.getElementById("order-search").value = val;
      renderOrders();
    } else if (activeTabPanel.id === "tab-customers") {
      document.getElementById("customer-search").value = val;
      renderCustomers();
    }
  });
}

function initMobileToggle() {
  const toggleBtn = document.getElementById("sidebar-toggle");
  const sidebar = document.querySelector(".sidebar");
  
  toggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    sidebar.classList.toggle("active");
  });
  
  document.addEventListener("click", (e) => {
    if (!sidebar.contains(e.target) && e.target !== toggleBtn) {
      sidebar.classList.remove("active");
    }
  });
}
