// Hameedeya Traders & Hardwares - App JavaScript

// 1. Mock Product Database
const PRODUCTS_DATA = [
    // Plumbing Segment
    {
        id: 1,
        name: "Lyric Single Lever Basin Mixer",
        brand: "Jaquar",
        category: "plumbing",
        price: 4500,
        image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=400",
        specs: "Chrome finish, smooth water flow, high durability"
    },
    {
        id: 2,
        name: "Cascade One-Piece Toilet Closet",
        brand: "Parryware",
        category: "plumbing",
        price: 6800,
        image: "https://images.unsplash.com/photo-1564540574859-0dfb63985953?auto=format&fit=crop&q=80&w=400",
        specs: "Dual flush system, soft-close seat cover, vitreous china"
    },
    {
        id: 3,
        name: "CPVC Pipe SDR 11 (1 inch, 3m)",
        brand: "Ashirvad",
        category: "plumbing",
        price: 450,
        image: "https://images.unsplash.com/photo-1615840287214-7fe58a8b668f?auto=format&fit=crop&q=80&w=400",
        specs: "Lead-free, hot and cold water compatible, corrosion resistant"
    },
    {
        id: 4,
        name: "Triple Layer Water Tank (1000L)",
        brand: "Sintex",
        category: "plumbing",
        price: 8200,
        image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&q=80&w=400",
        specs: "UV stabilized, 100% food-grade material, heat reflective"
    },
    
    // Electrical Segment
    {
        id: 5,
        name: "FR PVC Insulated Wire (1.5 Sq mm, 90m)",
        brand: "Finolex",
        category: "electrical",
        price: 2100,
        image: "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?auto=format&fit=crop&q=80&w=400",
        specs: "Flame retardant, 100% electrolytic grade copper, high insulation"
    },
    {
        id: 6,
        name: "FR PVC Insulated Wire (2.5 Sq mm, 90m)",
        brand: "Finolex",
        category: "electrical",
        price: 3400,
        image: "https://images.unsplash.com/photo-1601524909162-be87252be2ff?auto=format&fit=crop&q=80&w=400",
        specs: "Ideal for power sockets and AC wiring, flame retardant"
    },
    {
        id: 7,
        name: "Apex 1.0 HP Centrifugal Pump",
        brand: "Crompton",
        category: "electrical",
        price: 7500,
        image: "https://images.unsplash.com/photo-1590398019300-999dd67bc75b?auto=format&fit=crop&q=80&w=400",
        specs: "Self-priming, high-grade copper motor, rust-free impeller"
    },
    {
        id: 8,
        name: "High Breeze 1200mm Ceiling Fan",
        brand: "Crompton",
        category: "electrical",
        price: 2800,
        image: "https://images.unsplash.com/photo-1618944847828-82e943c3dba7?auto=format&fit=crop&q=80&w=400",
        specs: "Double ball bearing, high speed 380 RPM, broad blades for air delivery"
    },

    // Paints & Adhesives
    {
        id: 9,
        name: "Royale Luxury Emulsion (Interior, 20L)",
        brand: "Asian Paints",
        category: "paint",
        price: 8900,
        image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&q=80&w=400",
        specs: "Teflon protective shield, high washability, anti-bacterial finish"
    },
    {
        id: 10,
        name: "Apex Weatherproof Exterior Emulsion (20L)",
        brand: "Asian Paints",
        category: "paint",
        price: 6500,
        image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=400",
        specs: "Silicon additives for water resistance, anti-algal, UV protection"
    },
    {
        id: 11,
        name: "LW+ Waterproofing Liquid (5L)",
        brand: "Dr. Fixit",
        category: "paint",
        price: 950,
        image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=400",
        specs: "Integral liquid waterproofing compound for concrete and plaster"
    },
    {
        id: 12,
        name: "Fevicol SH Synthetic Wood Adhesive (5kg)",
        brand: "Fevicol",
        category: "paint",
        price: 1200,
        image: "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&q=80&w=400",
        specs: "Standard synthetic resin adhesive for superior wood bonding"
    }
];

// 2. Application State
let cart = [];
let currentCategory = "all";
let searchQuery = "";
let sortBy = "featured";

// Cache DOM Elements
const productsGrid = document.getElementById("products-grid");
const searchInput = document.getElementById("search-input");
const sortSelect = document.getElementById("sort-select");
const filterBtns = document.querySelectorAll(".filter-btn");
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const navLinks = document.getElementById("nav-links");

// Cart DOM Elements
const cartSidebar = document.getElementById("cart-sidebar");
const cartOverlay = document.getElementById("cart-overlay");
const floatingCartBtn = document.getElementById("floating-cart-btn");
const closeCartBtn = document.getElementById("close-cart-btn");
const cartItemsContainer = document.getElementById("cart-items");
const cartCountBadge = document.getElementById("cart-count");
const cartTotalElement = document.getElementById("cart-total");
const checkoutWhatsappBtn = document.getElementById("checkout-whatsapp-btn");

// Contact Form DOM Elements
const contactForm = document.getElementById("inquiry-form");

// 3. Initialize App
document.addEventListener("DOMContentLoaded", () => {
    // Load cart from localStorage if exists
    const storedCart = localStorage.getItem("hameedeya_cart");
    if (storedCart) {
        cart = JSON.parse(storedCart);
    }
    
    // Initial renders & binding events
    renderProducts();
    updateCartUI();
    setupEventListeners();
});

// 4. Setup Event Listeners
function setupEventListeners() {
    // Live Search
    searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value.toLowerCase();
        renderProducts();
    });

    // Sorting
    sortSelect.addEventListener("change", (e) => {
        sortBy = e.target.value;
        renderProducts();
    });

    // Filtering Tabs
    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            filterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentCategory = btn.getAttribute("data-category");
            renderProducts();
        });
    });

    // Mobile Navigation Toggle
    mobileMenuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("open");
        const icon = mobileMenuBtn.querySelector("i");
        if (navLinks.classList.contains("open")) {
            icon.className = "fas fa-times";
        } else {
            icon.className = "fas fa-bars";
        }
    });

    // Cart Sidebar Toggle Actions
    floatingCartBtn.addEventListener("click", openCart);
    closeCartBtn.addEventListener("click", closeCart);
    cartOverlay.addEventListener("click", closeCart);

    // WhatsApp Quote checkout action
    checkoutWhatsappBtn.addEventListener("click", sendWhatsAppInquiry);

    // Add listener to contact form
    if (contactForm) {
        contactForm.addEventListener("submit", handleInquirySubmit);
    }
}

// 5. Render Products
function renderProducts() {
    // Clear existing products
    productsGrid.innerHTML = "";

    // Filter products based on search query and category
    let filtered = PRODUCTS_DATA.filter(product => {
        const matchesCategory = currentCategory === "all" || product.category === currentCategory;
        const matchesSearch = product.name.toLowerCase().includes(searchQuery) ||
                              product.brand.toLowerCase().includes(searchQuery) ||
                              product.specs.toLowerCase().includes(searchQuery);
        return matchesCategory && matchesSearch;
    });

    // Sort products
    if (sortBy === "price-low") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === "name-asc") {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    // Display empty message if no products match
    if (filtered.length === 0) {
        productsGrid.innerHTML = `
            <div class="glass" style="grid-column: 1 / -1; padding: 4rem 2rem; text-align: center;">
                <i class="fas fa-search-minus" style="font-size: 3rem; color: var(--text-muted); margin-bottom: 1rem;"></i>
                <p style="color: var(--text-secondary); font-size: 1.1rem;">No products match your criteria. Try adjusting filters or search term.</p>
            </div>
        `;
        return;
    }

    // Render cards
    filtered.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card glass";
        card.innerHTML = `
            <div class="product-image-container">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <span class="product-category-tag">${product.category}</span>
            </div>
            <div class="product-info">
                <span class="product-brand">${product.brand}</span>
                <h4 class="product-title">${product.name}</h4>
                <p class="product-specs">${product.specs}</p>
                <div class="product-footer">
                    <span class="product-price">₹${product.price.toLocaleString("en-IN")}</span>
                    <button class="btn-add-cart" onclick="addToCart(${product.id})" title="Add to Quote Cart">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
            </div>
        `;
        productsGrid.appendChild(card);
    });
}

// 6. Cart Management Functions
function openCart() {
    cartSidebar.classList.add("open");
    cartOverlay.classList.add("open");
    document.body.style.overflow = "hidden"; // disable scrolling background
}

function closeCart() {
    cartSidebar.classList.remove("open");
    cartOverlay.classList.remove("open");
    document.body.style.overflow = ""; // enable scrolling background
}

window.addToCart = function(productId) {
    const product = PRODUCTS_DATA.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.product.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ product, quantity: 1 });
    }

    saveCart();
    updateCartUI();
    
    // Highlight or animate floating cart button to notify user
    floatingCartBtn.style.transform = "scale(1.2)";
    setTimeout(() => {
        floatingCartBtn.style.transform = "";
    }, 200);

    // Prompt user with choice to open cart
    openCart();
};

function saveCart() {
    localStorage.setItem("hameedeya_cart", JSON.stringify(cart));
}

function updateCartUI() {
    // Clear items container
    cartItemsContainer.innerHTML = "";

    // Count items and sum total price
    let totalItems = 0;
    let totalPrice = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="cart-empty-message">
                <i class="fas fa-shopping-basket"></i>
                <p>Your Quote Cart is empty.</p>
                <p style="font-size: 0.85rem; margin-top: 0.5rem;">Add some hardware, electrical or painting items to send an inquiry!</p>
            </div>
        `;
        checkoutWhatsappBtn.disabled = true;
        checkoutWhatsappBtn.style.opacity = "0.5";
        checkoutWhatsappBtn.style.cursor = "not-allowed";
    } else {
        checkoutWhatsappBtn.disabled = false;
        checkoutWhatsappBtn.style.opacity = "";
        checkoutWhatsappBtn.style.cursor = "";

        cart.forEach(item => {
            totalItems += item.quantity;
            totalPrice += item.product.price * item.quantity;

            const itemElement = document.createElement("div");
            itemElement.className = "cart-item";
            itemElement.innerHTML = `
                <img src="${item.product.image}" alt="${item.product.name}" class="cart-item-img">
                <div class="cart-item-details">
                    <div>
                        <span class="cart-item-brand">${item.product.brand}</span>
                        <h5 class="cart-item-title">${item.product.name}</h5>
                    </div>
                    <div class="cart-item-price">₹${(item.product.price * item.quantity).toLocaleString("en-IN")}</div>
                    <div class="cart-item-qty">
                        <button class="qty-btn" onclick="changeQuantity(${item.product.id}, -1)">-</button>
                        <span class="qty-val">${item.quantity}</span>
                        <button class="qty-btn" onclick="changeQuantity(${item.product.id}, 1)">+</button>
                    </div>
                </div>
                <button class="btn-remove-item" onclick="removeItem(${item.product.id})" title="Remove item">
                    <i class="fas fa-trash-alt"></i>
                </button>
            `;
            cartItemsContainer.appendChild(itemElement);
        });
    }

    // Update totals and badge
    cartCountBadge.textContent = totalItems;
    cartTotalElement.textContent = `₹${totalPrice.toLocaleString("en-IN")}`;
}

window.changeQuantity = function(productId, delta) {
    const item = cart.find(item => item.product.id === productId);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
        removeItem(productId);
    } else {
        saveCart();
        updateCartUI();
    }
};

window.removeItem = function(productId) {
    cart = cart.filter(item => item.product.id !== productId);
    saveCart();
    updateCartUI();
};

// 7. WhatsApp Formatter & Redirection
function sendWhatsAppInquiry() {
    if (cart.length === 0) return;

    const phoneNumber = "919884063707"; // Hameedeya shop primary number
    let message = `Hello Hameedeya Traders,\n\nI would like to get a quote for the following items:\n\n`;

    let totalEstimate = 0;
    cart.forEach((item, index) => {
        const itemTotal = item.product.price * item.quantity;
        totalEstimate += itemTotal;
        message += `${index + 1}. *[${item.product.brand}]* ${item.product.name}\n`;
        message += `   Qty: ${item.quantity} x ₹${item.product.price.toLocaleString("en-IN")} = ₹${itemTotal.toLocaleString("en-IN")}\n\n`;
    });

    message += `*Estimated Total*: ₹${totalEstimate.toLocaleString("en-IN")}\n\n`;
    message += `Please confirm availability and best price. Thank you!`;

    // Encode message for URL
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    // Open WhatsApp in new tab
    window.open(whatsappUrl, "_blank");
}

// 8. Contact Form Quick Inquiry
function handleInquirySubmit(e) {
    e.preventDefault();
    const name = document.getElementById("inquiry-name").value;
    const phone = document.getElementById("inquiry-phone").value;
    const notes = document.getElementById("inquiry-notes").value;

    const phoneNumber = "919884063707";
    const message = `Hello Hameedeya Traders,\n\nI have a general inquiry:\n\n*Name*: ${name}\n*Phone*: ${phone}\n*Details*: ${notes}\n\nPlease get back to me. Thank you!`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    window.open(whatsappUrl, "_blank");
    contactForm.reset();
}
