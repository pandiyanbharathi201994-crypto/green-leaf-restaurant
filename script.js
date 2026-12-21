/* =========================================================
   GREEN LEAF — HERITAGE VEGETARIAN & BOTANICAL KITCHEN
   Interactive Menu, Mobile Delivery Checkout, Live Order
   Tracking, Reservations & UI Engine
   ========================================================= */

let MENU_ITEMS = [
    {
        id: "mallige-idli",
        name: "Mallige Soft Idli",
        category: "tiffins",
        price: 85,
        badge: "Bestseller",
        chefSpecial: true,
        tags: ["Jain Available", "Gluten-Free"],
        description: "Pillow-soft steamed jasmine idli & crisp medu vada served with trio of stone-ground chutneys and brass-pot sambar.",
        image: "images/dish-idli.jpg",
        fallback: "images/hero-feast.jpg"
    },
    {
        id: "ghee-masala-dosa",
        name: "Ghee Roast Masala Dosa",
        category: "tiffins",
        price: 145,
        badge: "Chef's Signature",
        chefSpecial: true,
        tags: ["A2 Cow Ghee", "Crisp Roast"],
        description: "Golden architectural crepe brushed with pure A2 ghee, folded over tempered turmeric potato masala and roasted cashews.",
        image: "images/dish-dosa.jpg",
        fallback: "images/hero-feast.jpg"
    },
    {
        id: "kaju-ven-pongal",
        name: "Kaju Ghee Ven Pongal",
        category: "tiffins",
        price: 120,
        badge: "Heritage Classic",
        chefSpecial: false,
        tags: ["Comfort Bowl", "A2 Ghee"],
        description: "Velvety moong-lentil and raw rice comfort simmered with Tellicherry black pepper, cumin, curry leaves, and golden cashews.",
        image: "https://images.unsplash.com/photo-1630383249896-424e482df921?w=800",
        fallback: "images/hero-feast.jpg"
    },
    {
        id: "royal-south-meals",
        name: "Royal South Indian Meals",
        category: "meals",
        price: 290,
        badge: "Signature Sadhya",
        chefSpecial: true,
        tags: ["Banana Leaf", "14-Item Feast"],
        description: "Complete heritage thali on fresh green banana leaf with ponni rice, sambar, milagu rasam, avial, poriyal, curd, appalam & payasam.",
        image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800",
        fallback: "images/hero-feast.jpg"
    },
    {
        id: "mini-sadhya-tiffin",
        name: "Grand Banana Leaf Tiffin",
        category: "meals",
        price: 220,
        badge: "Chef's Signature",
        chefSpecial: true,
        tags: ["Curated Trio", "Saffron Kesari"],
        description: "A celebratory sampling of mini ghee dosa, steamed idli, pongal, crispy vada, and warm saffron rava kesari on banana leaf.",
        image: "images/hero-feast.jpg",
        fallback: "images/dish-dosa.jpg"
    },
    {
        id: "evening-snacks-platter",
        name: "Artisan Evening Snacks",
        category: "snacks",
        price: 135,
        badge: "Crispy & Fresh",
        chefSpecial: true,
        tags: ["Fresh Batch", "4 PM – 8 PM"],
        description: "Crisp golden onion pakoda, stuffed mirchi bajji, and spiced masala vada paired with garden mint and tamarind dips.",
        image: "images/dish-snacks.jpg",
        fallback: "images/hero-feast.jpg"
    },
    {
        id: "podi-thatte-idli",
        name: "Ghee Podi Thatte Idli",
        category: "snacks",
        price: 115,
        badge: "House Favorite",
        chefSpecial: false,
        tags: ["Roasted Lentil Podi", "Hot"],
        description: "Generous plate-sized steamed idli basted in fragrant milagai podi and melted A2 ghee, served with cool coconut chutney.",
        image: "images/dish-idli.jpg",
        fallback: "images/hero-feast.jpg"
    },
    {
        id: "fresh-fruit-elixir",
        name: "Fresh Botanical Fruit Juice",
        category: "elixirs",
        price: 110,
        badge: "Cold-Pressed",
        chefSpecial: false,
        tags: ["Zero Sugar Added", "Refreshing"],
        description: "Seasonal orchard harvest cold-pressed to order with garden mint and Himalayan pink salt for natural botanical vitality.",
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=800",
        fallback: "images/about-heritage.jpg"
    },
    {
        id: "kumbakonam-kaapi",
        name: "Kumbakonam Filter Kaapi",
        category: "elixirs",
        price: 75,
        badge: "Estate Roast",
        chefSpecial: true,
        tags: ["Brass Davara", "Single Estate"],
        description: "Slow-dripped Chikmagalur Arabica decoction frothed with farm milk and served piping hot in a traditional brass davara tumbler.",
        image: "images/about-heritage.jpg",
        fallback: "images/hero-feast.jpg"
    }
];

const STORAGE_KEYS = {
    theme: "greenleaf_theme_v1",
    cart: "greenleaf_cart_v1",
    profile: "greenleaf_customer_v1",
    recentOrders: "greenleaf_recent_orders_v1",
    orders: "greenleaf_orders_v1",
    reservations: "greenleaf_reservations_v1"
};

const ORDER_STEPS = ["CONFIRMED", "PREPARING", "OUT_FOR_DELIVERY", "DELIVERED"];

const STATUS_META = {
    CONFIRMED: {
        label: "Order Confirmed",
        note: "Your order is saved on this device."
    },
    PREPARING: {
        label: "Preparing Freshly",
        note: "Your order is marked as preparing on this device."
    },
    OUT_FOR_DELIVERY: {
        label: "Out for Delivery",
        note: "Your order is marked as out for delivery on this device."
    },
    DELIVERED: {
        label: "Delivered",
        note: "Your order is marked as delivered on this device."
    },
    CANCELLED: {
        label: "Cancelled",
        note: "This order was cancelled."
    }
};

const state = {
    category: "all",
    chefSpecialOnly: false,
    searchQuery: "",
    orderMode: "Express Delivery",
    cart: loadJsonStorage(STORAGE_KEYS.cart, {}),
    activeOrderRef: null,
    activeOrderRecord: null,
    trackerPollTimer: null
};

// DOM References
const siteHeader = document.getElementById("siteHeader");
const navLinks = document.getElementById("navLinks");
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const themeToggleBtn = document.getElementById("themeToggleBtn");

const menuGrid = document.getElementById("menuGrid");
const menuEmptyState = document.getElementById("menuEmptyState");
const resetFiltersBtn = document.getElementById("resetFiltersBtn");
const menuSearchInput = document.getElementById("menuSearchInput");
const heroSearchForm = document.getElementById("heroSearchForm");
const menuSection = document.getElementById("menu");
const chefSpecialCheckbox = document.getElementById("chefSpecialOnly");
const categoryTabs = document.querySelectorAll(".tab-btn");

const cartCountEl = document.getElementById("cartCount");
const openCartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartBackdrop = document.getElementById("cartBackdrop");
const cartDrawer = document.getElementById("cartDrawer");
const cartItemsContainer = document.getElementById("cartItemsContainer");
const cartFooter = document.getElementById("cartFooter");

const orderCustomerNameInput = document.getElementById("orderCustomerName");
const orderCustomerPhoneInput = document.getElementById("orderCustomerPhone");
const orderDeliveryAddressInput = document.getElementById("orderDeliveryAddress");
const deliveryAddressWrap = document.getElementById("deliveryAddressWrap");
const orderPaymentMethodSelect = document.getElementById("orderPaymentMethod");
const kitchenNoteInput = document.getElementById("kitchenNote");

const cartSubtotalEl = document.getElementById("cartSubtotal");
const deliveryFeeRow = document.getElementById("deliveryFeeRow");
const freeDeliveryHintEl = document.getElementById("freeDeliveryHint");
const cartDeliveryFeeEl = document.getElementById("cartDeliveryFee");
const cartTaxEl = document.getElementById("cartTax");
const cartTotalEl = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");
const modeButtons = document.querySelectorAll(".mode-btn");

const mobileCartBar = document.getElementById("mobileCartBar");
const mobileCartCountText = document.getElementById("mobileCartCountText");
const mobileCartTotalText = document.getElementById("mobileCartTotalText");
const mobileOpenCartBtn = document.getElementById("mobileOpenCartBtn");

const reservationForm = document.getElementById("reservationForm");
const reserveDateInput = document.getElementById("reserveDate");
const newsletterForm = document.getElementById("newsletterForm");

const confirmModal = document.getElementById("confirmModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalDoneBtn = document.getElementById("modalDoneBtn");
const modalEyebrow = document.getElementById("modalEyebrow");
const modalTitle = document.getElementById("modalTitle");
const modalSubtitle = document.getElementById("modalSubtitle");
const modalDetails = document.getElementById("modalDetails");
const liveOrderTracker = document.getElementById("liveOrderTracker");
const trackerStepsEl = document.getElementById("trackerSteps");
const trackerRiderCard = document.getElementById("trackerRiderCard");
const trackerLiveNote = document.getElementById("trackerLiveNote");
const trackerAdvanceBtn = document.getElementById("trackerAdvanceBtn");

const openTrackBtn = document.getElementById("openTrackBtn");
const mobileTrackLink = document.getElementById("mobileTrackLink");
const trackModal = document.getElementById("trackModal");
const closeTrackModalBtn = document.getElementById("closeTrackModalBtn");
const trackSearchForm = document.getElementById("trackSearchForm");
const trackRefInput = document.getElementById("trackRefInput");
const recentOrdersList = document.getElementById("recentOrdersList");

const toastStack = document.getElementById("toastStack");
const pwaInstallBtn = document.getElementById("pwaInstallBtn");
const mobileInstallItem = document.getElementById("mobileInstallItem");
const mobileInstallLink = document.getElementById("mobileInstallLink");
let deferredInstallPrompt = null;

/* =========================================================
   UTILITIES & STORAGE
   ========================================================= */
function loadJsonStorage(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch {
        return fallback;
    }
}

function saveJsonStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch {
        return false;
    }
}

function getStoredOrders() {
    const orders = loadJsonStorage(STORAGE_KEYS.orders, []);
    return Array.isArray(orders) ? orders : [];
}

function getStoredOrder(orderRef) {
    return getStoredOrders().find((order) => order.orderRef === orderRef) || null;
}

function saveStoredOrder(order) {
    const orders = getStoredOrders().filter((saved) => saved.orderRef !== order.orderRef);
    orders.unshift(order);
    try {
        localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders.slice(0, 100)));
        return true;
    } catch (error) {
        console.error("Could not save this order in browser storage.", error);
        return false;
    }
}

function getOrderEta(orderMode, status) {
    const isDelivery = orderMode === "Express Delivery";
    if (status === "PREPARING") return isDelivery ? "18–25 mins" : "10–15 mins";
    if (status === "OUT_FOR_DELIVERY") return isDelivery ? "8–12 mins away" : "Ready for Pickup";
    if (status === "DELIVERED") return isDelivery ? "Delivered" : "Served / Picked Up";
    return isDelivery ? "25–35 mins" : "15–20 mins";
}

function escapeHtml(text) {
    return String(text ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function formatINR(amount) {
    return `₹${Number(amount || 0).toLocaleString("en-IN")}`;
}

function showToast(message) {
    if (!toastStack) return;
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    toastStack.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateY(8px)";
        toast.style.transition = "opacity 0.25s ease, transform 0.25s ease";
        setTimeout(() => toast.remove(), 260);
    }, 3200);
}

function getCartEntries() {
    return Object.entries(state.cart)
        .filter(([, qty]) => qty > 0)
        .map(([id, qty]) => {
            const item = MENU_ITEMS.find((m) => m.id === id);
            return item ? { ...item, qty } : null;
        })
        .filter(Boolean);
}

function computeTotals(entries) {
    const subtotal = entries.reduce((sum, item) => sum + item.price * item.qty, 0);
    const isDelivery = state.orderMode === "Express Delivery";
    const deliveryFee = isDelivery && subtotal > 0 ? (subtotal >= 299 ? 0 : 30) : 0;
    const tax = Math.round(subtotal * 0.05);
    const grandTotal = subtotal + deliveryFee + tax;
    return { subtotal, deliveryFee, tax, grandTotal, isDelivery };
}

function saveCustomerProfile() {
    saveJsonStorage(STORAGE_KEYS.profile, {
        name: orderCustomerNameInput?.value.trim() || "",
        phone: orderCustomerPhoneInput?.value.trim() || "",
        address: orderDeliveryAddressInput?.value.trim() || "",
        paymentMethod: orderPaymentMethodSelect?.value || "UPI (GPay / PhonePe)"
    });
}

function restoreCustomerProfile() {
    const profile = loadJsonStorage(STORAGE_KEYS.profile, null);
    if (!profile) return;
    if (orderCustomerNameInput && profile.name) orderCustomerNameInput.value = profile.name;
    if (orderCustomerPhoneInput && profile.phone) orderCustomerPhoneInput.value = profile.phone;
    if (orderDeliveryAddressInput && profile.address) orderDeliveryAddressInput.value = profile.address;
    if (orderPaymentMethodSelect && profile.paymentMethod) {
        orderPaymentMethodSelect.value = profile.paymentMethod;
    }
}

function saveRecentOrder(order) {
    if (!order || !order.orderRef) return;
    const stored = loadJsonStorage(STORAGE_KEYS.recentOrders, []);
    const existing = Array.isArray(stored) ? stored : [];
    const filtered = existing.filter((o) => o.orderRef !== order.orderRef);
    filtered.unshift({
        ...order,
        createdAt: order.createdAt || new Date().toISOString()
    });
    saveJsonStorage(STORAGE_KEYS.recentOrders, filtered.slice(0, 10));
}

function updateOrderModeUI() {
    const isDelivery = state.orderMode === "Express Delivery";
    if (deliveryAddressWrap) {
        deliveryAddressWrap.classList.toggle("hidden", !isDelivery);
    }
    if (deliveryFeeRow) {
        deliveryFeeRow.classList.toggle("hidden", !isDelivery);
    }
    if (checkoutBtn) {
        checkoutBtn.textContent = isDelivery ? "Place Delivery Order" : `Place ${state.orderMode} Order`;
    }
}

/* =========================================================
   MENU RENDERING & CART SYNC
   ========================================================= */
function getFilteredMenu() {
    const query = state.searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
        const matchesCategory = state.category === "all" || item.category === state.category;
        const matchesChef = !state.chefSpecialOnly || item.chefSpecial;
        const matchesQuery =
            !query ||
            item.name.toLowerCase().includes(query) ||
            item.description.toLowerCase().includes(query) ||
            item.tags.some((t) => t.toLowerCase().includes(query));
        return matchesCategory && matchesChef && matchesQuery;
    });
}

function renderMenu() {
    if (!menuGrid) return;
    const items = getFilteredMenu();

    if (items.length === 0) {
        menuGrid.innerHTML = "";
        menuEmptyState?.classList.remove("hidden");
        return;
    }

    menuEmptyState?.classList.add("hidden");
    menuGrid.innerHTML = items
        .map((item) => {
            const qty = state.cart[item.id] || 0;
            const tagsHtml = item.tags
                .map((tag) => `<span class="food-tag">${escapeHtml(tag)}</span>`)
                .join("");

            const actionHtml =
                qty > 0
                    ? `
                    <div class="card-qty-control" data-id="${escapeHtml(item.id)}">
                        <button type="button" class="qty-dec" data-id="${escapeHtml(item.id)}" aria-label="Decrease ${escapeHtml(item.name)}">−</button>
                        <span>${qty}</span>
                        <button type="button" class="qty-inc" data-id="${escapeHtml(item.id)}" aria-label="Increase ${escapeHtml(item.name)}">+</button>
                    </div>`
                    : `<button type="button" class="add-order-btn" data-id="${escapeHtml(item.id)}">Add to Order</button>`;

            return `
            <article class="food-card">
                <div class="food-media">
                    <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" loading="lazy" onerror="this.onerror=null;this.src='${escapeHtml(item.fallback)}';">
                    <span class="food-badge">${escapeHtml(item.badge)}</span>
                    <span class="veg-mark" title="100% Pure Vegetarian" aria-label="Pure Vegetarian"></span>
                </div>
                <div class="food-body">
                    <div class="food-tags">${tagsHtml}</div>
                    <h3>${escapeHtml(item.name)}</h3>
                    <p class="food-desc">${escapeHtml(item.description)}</p>
                    <div class="food-footer">
                        <div class="food-price">
                            ${formatINR(item.price)}
                            <small>Incl. traditional accompaniments</small>
                        </div>
                        ${actionHtml}
                    </div>
                </div>
            </article>`;
        })
        .join("");
}

function updateCartUI() {
    const entries = getCartEntries();
    const totalItems = entries.reduce((sum, item) => sum + item.qty, 0);
    const { subtotal, deliveryFee, tax, grandTotal, isDelivery } = computeTotals(entries);

    if (cartCountEl) {
        cartCountEl.textContent = totalItems;
    }

    if (mobileCartBar) {
        mobileCartBar.classList.toggle("hidden", totalItems === 0);
        if (mobileCartCountText) {
            mobileCartCountText.textContent = `${totalItems} Item${totalItems === 1 ? "" : "s"}`;
        }
        if (mobileCartTotalText) {
            mobileCartTotalText.textContent = `${formatINR(grandTotal)} · ${state.orderMode}`;
        }
    }

    updateOrderModeUI();

    if (!cartItemsContainer || !cartFooter) return;

    if (entries.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="cart-empty">
                <strong>Your tray awaits its first course</strong>
                <p>Explore our Signature Menu to add freshly prepared South Indian delicacies.</p>
            </div>`;
        cartFooter.classList.add("hidden");
        return;
    }

    cartFooter.classList.remove("hidden");
    cartItemsContainer.innerHTML = entries
        .map(
            (item) => `
        <div class="cart-item">
            <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" onerror="this.onerror=null;this.src='${escapeHtml(item.fallback)}';">
            <div class="cart-item-info">
                <h4>${escapeHtml(item.name)}</h4>
                <span>${formatINR(item.price)} × ${item.qty} = ${formatINR(item.price * item.qty)}</span>
            </div>
            <div class="cart-item-actions">
                <button type="button" class="qty-mini" data-cart-dec="${escapeHtml(item.id)}" aria-label="Decrease quantity">−</button>
                <strong>${item.qty}</strong>
                <button type="button" class="qty-mini" data-cart-inc="${escapeHtml(item.id)}" aria-label="Increase quantity">+</button>
            </div>
        </div>`
        )
        .join("");

    if (cartSubtotalEl) cartSubtotalEl.textContent = formatINR(subtotal);
    if (cartDeliveryFeeEl) {
        cartDeliveryFeeEl.textContent = deliveryFee === 0 ? "FREE" : formatINR(deliveryFee);
    }
    if (freeDeliveryHintEl && isDelivery) {
        freeDeliveryHintEl.textContent =
            subtotal >= 299
                ? "(Free delivery unlocked!)"
                : `(Add ${formatINR(299 - subtotal)} for FREE)`;
    }
    if (cartTaxEl) cartTaxEl.textContent = formatINR(tax);
    if (cartTotalEl) cartTotalEl.textContent = formatINR(grandTotal);
}

function adjustCartItem(id, delta) {
    const item = MENU_ITEMS.find((m) => m.id === id);
    if (!item) return;

    const current = state.cart[id] || 0;
    const next = Math.max(0, current + delta);

    if (next === 0) {
        delete state.cart[id];
    } else {
        state.cart[id] = next;
    }

    saveJsonStorage(STORAGE_KEYS.cart, state.cart);

    if (current === 0 && next === 1) {
        showToast(`${item.name} added to your Order Tray.`);
    }

    renderMenu();
    updateCartUI();
}

/* =========================================================
   DRAWER, TRACKER & MODAL CONTROLS
   ========================================================= */
function openCartDrawer() {
    if (!cartDrawer || !cartBackdrop) return;
    updateOrderModeUI();
    cartDrawer.classList.add("open");
    cartBackdrop.classList.add("open");
    cartDrawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}

function closeCartDrawer() {
    if (!cartDrawer || !cartBackdrop) return;
    cartDrawer.classList.remove("open");
    cartBackdrop.classList.remove("open");
    cartDrawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

function stopOrderPolling() {
    if (state.trackerPollTimer) {
        clearInterval(state.trackerPollTimer);
        state.trackerPollTimer = null;
    }
}

function renderOrderTrackerState(orderData) {
    if (!liveOrderTracker || !trackerStepsEl) return;

    const status = (orderData.orderStatus || "CONFIRMED").toUpperCase();
    const activeIndex = ORDER_STEPS.indexOf(status);
    const stepEls = trackerStepsEl.querySelectorAll(".tracker-step");

    stepEls.forEach((stepEl, idx) => {
        stepEl.classList.remove("done", "active");
        if (status === "CANCELLED") return;
        if (idx < activeIndex) {
            stepEl.classList.add("done");
        } else if (idx === activeIndex) {
            stepEl.classList.add(status === "DELIVERED" ? "done" : "active");
        }
    });

    const meta = STATUS_META[status] || STATUS_META.CONFIRMED;
    if (trackerLiveNote) {
        trackerLiveNote.textContent = meta.note;
    }

    if (trackerRiderCard) {
        const isDelivery = String(orderData.orderMode || "").toLowerCase().includes("delivery");
        if (isDelivery && orderData.riderName && status !== "CANCELLED") {
            trackerRiderCard.classList.remove("hidden");
            trackerRiderCard.innerHTML = `
                <div class="rider-badge">🛵</div>
                <div class="rider-info">
                    <strong>Delivery Partner: ${escapeHtml(orderData.riderName)}</strong>
                    <small>${status === "OUT_FOR_DELIVERY" ? "On the way to your doorstep" : "Assigned for your delivery"} · ${escapeHtml(orderData.riderPhone || "+91 98401 22310")}</small>
                </div>
            `;
        } else {
            trackerRiderCard.classList.add("hidden");
            trackerRiderCard.innerHTML = "";
        }
    }

    if (trackerAdvanceBtn) {
        const finished = status === "DELIVERED" || status === "CANCELLED";
        trackerAdvanceBtn.classList.toggle("hidden", finished);
    }

    saveRecentOrder(orderData);
}

function buildOrderDetailsRows(orderData) {
    const feeText =
        Number(orderData.deliveryFee || 0) === 0
            ? (String(orderData.orderMode || "").toLowerCase().includes("delivery") ? "FREE" : "₹0")
            : formatINR(orderData.deliveryFee);

    const rows = [
        ["Order Reference", `#${orderData.orderRef}`],
        ["Live Status", (STATUS_META[(orderData.orderStatus || "CONFIRMED").toUpperCase()] || STATUS_META.CONFIRMED).label],
        ["Service Mode", orderData.orderMode || "Express Delivery"],
        ["Customer", `${orderData.customerName || "Guest"} (${orderData.customerPhone || "—"})`],
        ["Delivery / Pickup", orderData.deliveryAddress || "—"],
        ["Payment", orderData.paymentMethod || "UPI"],
        ["Dishes Ordered", orderData.itemsSummary || "—"],
        ["Kitchen Note", orderData.kitchenNote || "Standard heritage preparation"]
    ];

    if (orderData.subtotal != null) {
        rows.push(["Item Subtotal", formatINR(orderData.subtotal)]);
    }
    if (String(orderData.orderMode || "").toLowerCase().includes("delivery")) {
        rows.push(["Delivery Fee", feeText]);
    }
    if (orderData.tax != null) {
        rows.push(["Hospitality & GST (5%)", formatINR(orderData.tax)]);
    }
    rows.push(["Total Payable", formatINR(orderData.total)]);
    rows.push(["Estimated Time", orderData.estimatedReady || "25–35 mins"]);
    return rows;
}

function openConfirmModal({ eyebrow, title, subtitle, details, showTracker = false, orderData = null }) {
    if (!confirmModal) return;

    modalEyebrow.textContent = eyebrow;
    modalTitle.textContent = title;
    modalSubtitle.textContent = subtitle;
    modalDetails.innerHTML = details
        .map(
            ([label, value]) => `
        <div class="modal-detail-row">
            <span>${escapeHtml(label)}</span>
            <strong>${escapeHtml(value)}</strong>
        </div>`
        )
        .join("");

    if (liveOrderTracker) {
        liveOrderTracker.classList.toggle("hidden", !showTracker);
    }

    stopOrderPolling();
    state.activeOrderRef = orderData?.orderRef || null;
    state.activeOrderRecord = orderData || null;

    if (showTracker && orderData) {
        renderOrderTrackerState(orderData);
        startOrderPolling(orderData.orderRef);
    }

    confirmModal.classList.add("open");
    confirmModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}

function openOrderTrackerModal(orderData, isFreshOrder = false) {
    const status = (orderData.orderStatus || "CONFIRMED").toUpperCase();
    const meta = STATUS_META[status] || STATUS_META.CONFIRMED;

    openConfirmModal({
        eyebrow: isFreshOrder ? "ORDER PLACED SUCCESSFULLY" : `LIVE TRACKER · #${orderData.orderRef}`,
        title: isFreshOrder
            ? `Thank You, ${orderData.customerName || "Guest"}!`
            : meta.label,
        subtitle: isFreshOrder
            ? "Your order is saved on this device and can be viewed on the Kitchen Board in this browser."
            : meta.note,
        details: buildOrderDetailsRows(orderData),
        showTracker: true,
        orderData
    });
}

function startOrderPolling(orderRef) {
    if (!orderRef) return;
    stopOrderPolling();

    state.trackerPollTimer = setInterval(() => {
        if (!confirmModal?.classList.contains("open") || state.activeOrderRef !== orderRef) {
            stopOrderPolling();
            return;
        }
        const latest = getStoredOrder(orderRef);
        if (latest && latest.orderStatus !== state.activeOrderRecord?.orderStatus) {
            state.activeOrderRecord = latest;
            refreshTrackerModalContent(latest);
            if (latest.orderStatus === "DELIVERED" || latest.orderStatus === "CANCELLED") {
                stopOrderPolling();
            }
        }
    }, 1000);
}

function refreshTrackerModalContent(orderData) {
    const status = (orderData.orderStatus || "CONFIRMED").toUpperCase();
    const meta = STATUS_META[status] || STATUS_META.CONFIRMED;
    if (modalTitle && !modalEyebrow.textContent.includes("PLACED")) {
        modalTitle.textContent = meta.label;
        modalSubtitle.textContent = meta.note;
    }
    if (modalDetails) {
        modalDetails.innerHTML = buildOrderDetailsRows(orderData)
            .map(
                ([label, value]) => `
            <div class="modal-detail-row">
                <span>${escapeHtml(label)}</span>
                <strong>${escapeHtml(value)}</strong>
            </div>`
            )
            .join("");
    }
    renderOrderTrackerState(orderData);
}

function closeConfirmModal() {
    if (!confirmModal) return;
    stopOrderPolling();
    state.activeOrderRef = null;
    state.activeOrderRecord = null;
    confirmModal.classList.remove("open");
    confirmModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

async function openTrackModal() {
    if (!trackModal) return;
    trackModal.classList.add("open");
    trackModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    await renderRecentOrdersInTrackModal();
}

function closeTrackModal() {
    if (!trackModal) return;
    trackModal.classList.remove("open");
    trackModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

async function renderRecentOrdersInTrackModal() {
    if (!recentOrdersList) return;
    const storedRecent = loadJsonStorage(STORAGE_KEYS.recentOrders, []);
    const localRecent = Array.isArray(storedRecent) ? storedRecent : [];
    const savedOrders = getStoredOrders();
    const orders = savedOrders.length > 0 ? savedOrders : localRecent;

    if (!orders || orders.length === 0) {
        recentOrdersList.innerHTML = `
            <p class="recent-empty">No recent orders found yet. Place a dish order from the Signature Menu to track it live!</p>`;
        return;
    }

    recentOrdersList.innerHTML = orders
        .map((order) => {
            const status = (order.orderStatus || "CONFIRMED").toUpperCase();
            const label = (STATUS_META[status] || STATUS_META.CONFIRMED).label;
            return `
            <button type="button" class="recent-order-item" data-track-ref="${escapeHtml(order.orderRef)}">
                <div>
                    <strong>#${escapeHtml(order.orderRef)} · ${formatINR(order.total)}</strong>
                    <small>${escapeHtml(order.itemsSummary || order.orderMode || "Green Leaf Order")}</small>
                </div>
                <span class="status-pill">${escapeHtml(label)}</span>
            </button>`;
        })
        .join("");
}

async function lookupAndShowOrder(rawRef) {
    let ref = String(rawRef || "").replace("#", "").trim().toUpperCase();
    if (!ref) return;
    if (/^\d{6}$/.test(ref)) {
        ref = `GL-${ref}`;
    }

    const allOrders = getStoredOrders();
    const storedRecent = loadJsonStorage(STORAGE_KEYS.recentOrders, []);
    const localRecent = Array.isArray(storedRecent) ? storedRecent : [];
    const match = allOrders.concat(localRecent)
        .find((order) => String(order.orderRef).toUpperCase() === ref);
    if (match) {
        closeTrackModal();
        openOrderTrackerModal(match, false);
        return;
    }

    showToast(`Order #${ref} was not found. Please verify your Order ID.`);
}

document.addEventListener("DOMContentLoaded", () => {
    if ("serviceWorker" in navigator && window.isSecureContext) {
        navigator.serviceWorker.register("./service-worker.js")
            .catch((error) => console.error("Green Leaf offline support could not be enabled.", error));
    }

    if (reserveDateInput) {
        const today = new Date().toISOString().split("T")[0];
        reserveDateInput.min = today;
        reserveDateInput.value = today;
    }

    restoreCustomerProfile();
    renderMenu();
    updateCartUI();

    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12 }
        );
        revealEls.forEach((el) => observer.observe(el));
    } else {
        revealEls.forEach((el) => el.classList.add("visible"));
    }
});

window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    pwaInstallBtn?.classList.remove("hidden");
    mobileInstallItem?.classList.remove("hidden");
});

async function promptInstallApp(event) {
    event.preventDefault();
    if (!deferredInstallPrompt) return;

    await deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    pwaInstallBtn?.classList.add("hidden");
    mobileInstallItem?.classList.add("hidden");
}

pwaInstallBtn?.addEventListener("click", promptInstallApp);
mobileInstallLink?.addEventListener("click", promptInstallApp);

window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    pwaInstallBtn?.classList.add("hidden");
    mobileInstallItem?.classList.add("hidden");
    showToast("Green Leaf has been added to your home screen.");
});

window.addEventListener("offline", () => {
    showToast("Offline mode: this demo saves orders on this device.");
});

window.addEventListener("online", () => {
    showToast("You are back online. Your local orders are unchanged.");
});

window.addEventListener("storage", (event) => {
    if (event.key !== STORAGE_KEYS.orders) return;

    const updatedOrder = state.activeOrderRef
        ? getStoredOrder(state.activeOrderRef)
        : null;
    if (updatedOrder) {
        state.activeOrderRecord = updatedOrder;
        refreshTrackerModalContent(updatedOrder);
    }

    if (trackModal?.classList.contains("open")) {
        renderRecentOrdersInTrackModal();
    }
});

// Sticky Header & Active Nav Link Highlight
window.addEventListener("scroll", () => {
    if (siteHeader) {
        siteHeader.classList.toggle("scrolled", window.scrollY > 36);
    }

    const sections = document.querySelectorAll("main section[id], footer[id]");
    const scrollPos = window.scrollY + 140;
    sections.forEach((sec) => {
        const top = sec.offsetTop;
        const height = sec.offsetHeight;
        const id = sec.getAttribute("id");
        const matchingLink = document.querySelector(`.nav-link[href="#${id}"]`);
        if (matchingLink && scrollPos >= top && scrollPos < top + height) {
            document.querySelectorAll(".nav-link").forEach((l) => l.classList.remove("active"));
            matchingLink.classList.add("active");
        }
    });
});

// Mobile Nav Toggle
if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
            mobileMenuBtn.setAttribute("aria-expanded", "false");
        });
    });
}

function applyTheme(theme) {
    const activeTheme = theme === "dark" ? "dark" : "light";
    document.body.dataset.theme = activeTheme;
    if (themeToggleBtn) {
        const nextThemeLabel = activeTheme === "dark" ? "Switch to light mode" : "Switch to dark mode";
        themeToggleBtn.setAttribute("aria-label", nextThemeLabel);
        themeToggleBtn.title = nextThemeLabel;
    }

    const themeColorMeta = document.querySelector('meta[name="theme-color"]');
    if (themeColorMeta) themeColorMeta.content = activeTheme === "dark" ? "#111915" : "#0F4D32";
    return activeTheme;
}

if (themeToggleBtn) {
    applyTheme(loadJsonStorage(STORAGE_KEYS.theme, "light"));
    themeToggleBtn.addEventListener("click", () => {
        const nextTheme = applyTheme(document.body.dataset.theme === "dark" ? "light" : "dark");
        if (!saveJsonStorage(STORAGE_KEYS.theme, nextTheme)) {
            showToast("Theme changed, but this device could not save your preference.");
        }
    });
}

// Menu Category Tabs
categoryTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
        categoryTabs.forEach((t) => {
            t.classList.remove("active");
            t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("active");
        tab.setAttribute("aria-selected", "true");
        state.category = tab.dataset.category;
        renderMenu();
        if (menuSection) menuSection.scrollIntoView({ behavior: "smooth" });
    });
});

// Menu Search & Chef Toggle
if (heroSearchForm) {
    heroSearchForm.addEventListener("submit", (event) => {
        event.preventDefault();
        if (menuSection) menuSection.scrollIntoView({ behavior: "smooth" });
    });
}

if (menuSearchInput) {
    menuSearchInput.addEventListener("input", (e) => {
        state.searchQuery = e.target.value;
        if (state.searchQuery.trim()) {
            state.category = "all";
            categoryTabs.forEach((tab) => {
                const isAll = tab.dataset.category === "all";
                tab.classList.toggle("active", isAll);
                tab.setAttribute("aria-selected", String(isAll));
            });
        }
        renderMenu();
    });
}

if (chefSpecialCheckbox) {
    chefSpecialCheckbox.addEventListener("change", (e) => {
        state.chefSpecialOnly = e.target.checked;
        renderMenu();
    });
}

if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener("click", () => {
        state.category = "all";
        state.chefSpecialOnly = false;
        state.searchQuery = "";
        if (menuSearchInput) menuSearchInput.value = "";
        if (chefSpecialCheckbox) chefSpecialCheckbox.checked = false;
        categoryTabs.forEach((t) => {
            const isAll = t.dataset.category === "all";
            t.classList.toggle("active", isAll);
            t.setAttribute("aria-selected", String(isAll));
        });
        renderMenu();
    });
}

// Delegated Menu Grid Clicks
if (menuGrid) {
    menuGrid.addEventListener("click", (e) => {
        const addBtn = e.target.closest(".add-order-btn");
        const incBtn = e.target.closest(".qty-inc");
        const decBtn = e.target.closest(".qty-dec");

        if (addBtn) adjustCartItem(addBtn.dataset.id, 1);
        else if (incBtn) adjustCartItem(incBtn.dataset.id, 1);
        else if (decBtn) adjustCartItem(decBtn.dataset.id, -1);
    });
}

// Delegated Cart Drawer Clicks
if (cartItemsContainer) {
    cartItemsContainer.addEventListener("click", (e) => {
        const inc = e.target.closest("[data-cart-inc]");
        const dec = e.target.closest("[data-cart-dec]");
        if (inc) adjustCartItem(inc.dataset.cartInc, 1);
        else if (dec) adjustCartItem(dec.dataset.cartDec, -1);
    });
}

// Order Mode Switch
modeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        modeButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.orderMode = btn.dataset.mode;
        updateCartUI();
    });
});

// Drawer Open/Close
if (openCartBtn) openCartBtn.addEventListener("click", openCartDrawer);
if (mobileOpenCartBtn) mobileOpenCartBtn.addEventListener("click", openCartDrawer);
if (closeCartBtn) closeCartBtn.addEventListener("click", closeCartDrawer);
if (cartBackdrop) cartBackdrop.addEventListener("click", closeCartDrawer);

// Checkout Flow (Stores orders in this browser)
if (checkoutBtn) {
    checkoutBtn.addEventListener("click", async () => {
        const entries = getCartEntries();
        if (entries.length === 0) {
            showToast("Please add at least one dish to your Order Tray.");
            return;
        }

        const customerName = orderCustomerNameInput?.value.trim() || "";
        const customerPhone = orderCustomerPhoneInput?.value.trim() || "";
        const deliveryAddress = orderDeliveryAddressInput?.value.trim() || "";
        const paymentMethod = orderPaymentMethodSelect?.value || "UPI (GPay / PhonePe)";
        const note = kitchenNoteInput?.value.trim() || "Standard heritage preparation";
        const isDelivery = state.orderMode === "Express Delivery";

        if (customerName.length < 2) {
            showToast("Please enter your name to place the order.");
            orderCustomerNameInput?.focus();
            return;
        }

        const phoneDigits = customerPhone.replace(/\D/g, "");
        if (phoneDigits.length < 10) {
            showToast("Please enter a valid 10-digit mobile number.");
            orderCustomerPhoneInput?.focus();
            return;
        }

        if (isDelivery && deliveryAddress.length < 5) {
            showToast("Please enter your full delivery address (Door No, Street, Area).");
            orderDeliveryAddressInput?.focus();
            return;
        }

        saveCustomerProfile();
        const { subtotal, deliveryFee, tax, grandTotal } = computeTotals(entries);

        const orderData = {
            createdAt: new Date().toISOString(),
            orderRef: `GL-${Math.floor(100000 + Math.random() * 900000)}`,
            orderMode: state.orderMode,
            customerName,
            customerPhone,
            deliveryAddress: isDelivery ? deliveryAddress : `${state.orderMode} Pickup / Table`,
            paymentMethod,
            orderStatus: "CONFIRMED",
            riderName: null,
            riderPhone: null,
            itemsSummary: entries.map((e) => `${e.qty}× ${e.name}`).join(", "),
            kitchenNote: note,
            subtotal,
            deliveryFee,
            tax,
            total: grandTotal,
            estimatedReady: getOrderEta(state.orderMode, "CONFIRMED")
        };

        if (!saveStoredOrder(orderData)) {
            showToast("Could not save your order in this browser. Check available storage and try again.");
            return;
        }

        saveRecentOrder(orderData);
        state.cart = {};
        saveJsonStorage(STORAGE_KEYS.cart, state.cart);
        if (kitchenNoteInput) kitchenNoteInput.value = "";
        renderMenu();
        updateCartUI();
        closeCartDrawer();
        openOrderTrackerModal(orderData, true);
    });
}

// Advance the local order status from the customer tracker.
if (trackerAdvanceBtn) {
    trackerAdvanceBtn.addEventListener("click", () => {
        if (!state.activeOrderRef || !state.activeOrderRecord) return;

        const current = (state.activeOrderRecord.orderStatus || "CONFIRMED").toUpperCase();
        const idx = ORDER_STEPS.indexOf(current);
        if (idx >= 0 && idx < ORDER_STEPS.length - 1) {
            const updated = {
                ...state.activeOrderRecord,
                orderStatus: ORDER_STEPS[idx + 1],
                estimatedReady: getOrderEta(state.activeOrderRecord.orderMode, ORDER_STEPS[idx + 1])
            };
            if (!saveStoredOrder(updated)) {
                showToast("Could not save the updated order status in this browser.");
                return;
            }
            state.activeOrderRecord = updated;
            refreshTrackerModalContent(updated);
        }
    });
}

// Track Order Modal Controls
if (openTrackBtn) openTrackBtn.addEventListener("click", openTrackModal);
if (mobileTrackLink) {
    mobileTrackLink.addEventListener("click", (e) => {
        e.preventDefault();
        openTrackModal();
    });
}
if (closeTrackModalBtn) closeTrackModalBtn.addEventListener("click", closeTrackModal);
if (trackModal) {
    trackModal.addEventListener("click", (e) => {
        if (e.target === trackModal) closeTrackModal();
    });
}
if (trackSearchForm) {
    trackSearchForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        await lookupAndShowOrder(trackRefInput?.value);
    });
}
if (recentOrdersList) {
    recentOrdersList.addEventListener("click", async (e) => {
        const item = e.target.closest("[data-track-ref]");
        if (item) {
            await lookupAndShowOrder(item.dataset.trackRef);
        }
    });
}

// Table Reservation Form (Stores reservations in this browser)
if (reservationForm) {
    reservationForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const guestName = document.getElementById("guestName").value.trim();
        const guestPhone = document.getElementById("guestPhone").value.trim();
        const reserveDate = document.getElementById("reserveDate").value;
        const reserveTime = document.getElementById("reserveTime").value;
        const guestCount = document.getElementById("guestCount").value;
        const seatingZone = document.getElementById("seatingZone").value;
        const specialNotes = document.getElementById("specialNotes").value.trim();

        if (!guestName || guestPhone.length < 7 || !reserveDate) {
            showToast("Please enter your name, phone number, and preferred date.");
            return;
        }

        const bookingData = {
            bookingRef: `TBL-${Math.floor(1000 + Math.random() * 9000)}`,
            guestName,
            guestPhone,
            reserveDate,
            reserveTime,
            guestCount,
            seatingZone,
            specialNotes: specialNotes || "None specified"
        };

        const savedReservations = loadJsonStorage(STORAGE_KEYS.reservations, []);
        const reservations = Array.isArray(savedReservations) ? savedReservations : [];
        reservations.unshift(bookingData);
        if (!saveJsonStorage(STORAGE_KEYS.reservations, reservations.slice(0, 50))) {
            showToast("Could not save your reservation in this browser.");
            return;
        }

        openConfirmModal({
            eyebrow: "TABLE RESERVATION CONFIRMED",
            title: `We Await You, ${bookingData.guestName}`,
            subtitle: "Your table has been reserved with complimentary welcome brass filter water & jasmine.",
            showTracker: false,
            details: [
                ["Booking Pass", `#${bookingData.bookingRef}`],
                ["Date & Time", `${bookingData.reserveDate} at ${bookingData.reserveTime}`],
                ["Party Size", bookingData.guestCount],
                ["Dining Room", bookingData.seatingZone],
                ["Contact", bookingData.guestPhone],
                ["Special Notes", bookingData.specialNotes]
            ]
        });

        reservationForm.reset();
        if (reserveDateInput) {
            reserveDateInput.value = new Date().toISOString().split("T")[0];
        }
    });
}

// Newsletter Form
if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const emailInput = document.getElementById("newsletterEmail");
        if (!emailInput || !emailInput.value.trim()) return;
        showToast("Subscribed to Green Leaf Seasonal Sadhya invitations.");
        emailInput.value = "";
    });
}

// One-Click Copy Buttons in Footer
document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
        const text = btn.dataset.copy;
        try {
            await navigator.clipboard.writeText(text);
            showToast(`Copied to clipboard: ${text}`);
        } catch {
            showToast(text);
        }
    });
});

// Modal Close Controls & Escape Key
if (closeModalBtn) closeModalBtn.addEventListener("click", closeConfirmModal);
if (modalDoneBtn) modalDoneBtn.addEventListener("click", closeConfirmModal);
if (confirmModal) {
    confirmModal.addEventListener("click", (e) => {
        if (e.target === confirmModal) closeConfirmModal();
    });
}

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        closeCartDrawer();
        closeConfirmModal();
        closeTrackModal();
    }
});
