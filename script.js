/* =========================================================
   KONFIGURASI UTAMA — Ubah data toko kamu di sini saja
   ========================================================= */
const BRAND_CONFIG = {
  brandName: "SAFWAN",
  whatsappNumber: "6285646661809", // Format internasional tanpa "+" atau spasi
  whatsappDisplay: "+62 856-4666-1809",
  instagramUsername: "inifaithh", // Tanpa tanda "@"
  instagramUrl: "https://www.instagram.com/inifaithh/",
  storeHours: "Senin-jumat · 07.00 – 12.00 WIB",
  storeLocation: "komplek pertanian atsiri permai, jalan pertanian IV",
};

/* =========================================================
   KATALOG PRODUK & MENU
   ========================================================= */
const PRODUCTS = [
  {
    id: "matcha-latte",
    name: "Matcha Latte",
    subtitle: "Ceremonial Uji Matcha & Fresh Milk",
    category: "matcha",
    categoryLabel: "Matcha",
    badge: "Best Seller",
    price: 10000,
    image: "assets/matcha-latte.jpg",
    bubbleTheme: "matcha",
    featured: true,
    hasMilk: true,
    shortDesc: "Matcha Uji murni dikocok lembut bersama susu dingin segar dan es kristal dalam cup 400ml.",
    fullDesc: "Perpaduan daun matcha Uji pilihan dengan aroma lembut berkarakter umami halus, dituang perlahan di atas susu segar dingin sehingga menciptakan gradasi hijau zamrud yang elegan.",
    tags: ["400ml", "Creamy"],
    taste: { manis: 3, creamy: 4, aroma: 5 },
  },
  {
    id: "coffee-dalgona",
    name: "Coffee Dalgona",
    subtitle: "Whipped Espresso Cloud Coffee",
    category: "dalgona",
    categoryLabel: "Dalgona",
    badge: "Classic Favorite",
    price: 8000,
    image: "assets/coffee-dalgona.jpg",
    bubbleTheme: "dalgona",
    featured: true,
    hasMilk: true,
    shortDesc: "Foam kopi dalgona kocok tangan bertekstur beludru di atas susu segar dingin 400ml.",
    fullDesc: "Espresso pilihan dikocok perlahan hingga menjadi krim karamel keemasan yang padat dan wangi, lalu dimahkotakan di atas susu dingin dan es batu pilihan Anda.",
    tags: ["400ml", "Velvet Foam"],
    taste: { manis: 3, creamy: 5, aroma: 5 },
  },
  {
    id: "americano",
    name: "Americano",
    subtitle: "Crisp & Bold Iced Black Coffee",
    category: "coffee",
    categoryLabel: "Kopi",
    badge: "Bold Classic",
    price: 5000,
    image: "assets/americano.jpg",
    bubbleTheme: "coffee",
    featured: true,
    hasMilk: false,
    shortDesc: "Espresso pekat dingin dengan crema keemasan, ringan, segar, dan beraroma kuat.",
    fullDesc: "Ekstraksi ganda espresso pilihan dipadukan dengan air dingin murni dan es batu kristal. Menghasilkan karakter kopi bersih, tegas, dan menyegarkan sepanjang hari.",
    tags: ["400ml", "Tanpa Susu"],
    taste: { manis: 1, creamy: 1, aroma: 5 },
  },
  {
    id: "aren-coffee",
    name: "Aren Coffee",
    subtitle: "Signature Palm Sugar Milk Coffee",
    category: "coffee",
    categoryLabel: "Kopi",
    badge: "House Signature",
    price: 10000,
    image: "assets/aren-coffee.jpg",
    bubbleTheme: "aren",
    featured: true,
    hasMilk: true,
    shortDesc: "Perpaduan espresso bold, susu dingin creamy, dan manis legit gula aren asli.",
    fullDesc: "Tiga lapisan ikonik khas Nusantara: sirup gula aren karamel di dasar cup, susu segar dingin yang halus di tengah, dan tuangan espresso harum di bagian atas.",
    tags: ["400ml", "Gula Aren"],
    taste: { manis: 4, creamy: 4, aroma: 5 },
  },
];

/* =========================================================
   STATE
   ========================================================= */
let currentFilter = "all";
let activeModalProduct = null;
let modalSelection = { size: "400ml", sizeExtra: 0, milk: "Fresh Milk", milkExtra: 0, ice: "Es Normal", qty: 1 };
let cart = [];

try {
  const saved = localStorage.getItem("safwan_cart_v3");
  if (saved) cart = JSON.parse(saved);
} catch {
  cart = [];
}

/* =========================================================
   HELPERS
   ========================================================= */
function formatRupiah(amount) {
  return "Rp " + Number(amount).toLocaleString("id-ID");
}

function buildWaLink(message) {
  return `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function saveCart() {
  try {
    localStorage.setItem("safwan_cart_v3", JSON.stringify(cart));
  } catch {
    // Abaikan jika penyimpanan lokal dibatasi
  }
}

let toastTimer = null;
function showToast(text) {
  const toast = document.getElementById("toast");
  const msg = document.getElementById("toast-message");
  msg.textContent = text;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

/* =========================================================
   GLOSSY BUBBLE CLICK EFFECT ENGINE
   Efek gelembung mengkilap ketika mengklik setiap tombol
   ========================================================= */
const BUBBLE_PALETTES = {
  gold: [
    { rim: "rgba(255, 244, 214, 0.85)", tint: "rgba(223, 193, 133, 0.52)", glow: "rgba(200, 167, 103, 0.30)", shadow: "rgba(200, 167, 103, 0.25)", spark: "#fff1c6" },
    { rim: "rgba(255, 255, 255, 0.86)", tint: "rgba(247, 232, 194, 0.48)", glow: "rgba(223, 193, 133, 0.22)", shadow: "rgba(192, 155, 87, 0.22)", spark: "#fff8e6" },
  ],
  matcha: [
    { rim: "rgba(224, 250, 224, 0.85)", tint: "rgba(104, 165, 108, 0.50)", glow: "rgba(95, 140, 92, 0.30)", shadow: "rgba(56, 104, 62, 0.25)", spark: "#e4fbe2" },
    { rim: "rgba(255, 255, 255, 0.88)", tint: "rgba(182, 226, 184, 0.45)", glow: "rgba(143, 196, 144, 0.22)", shadow: "rgba(95, 140, 92, 0.2)", spark: "#f5fff3" },
  ],
  dalgona: [
    { rim: "rgba(255, 234, 210, 0.86)", tint: "rgba(186, 128, 72, 0.52)", glow: "rgba(168, 117, 68, 0.30)", shadow: "rgba(128, 82, 38, 0.26)", spark: "#ffe7cb" },
    { rim: "rgba(255, 248, 238, 0.88)", tint: "rgba(226, 194, 156, 0.48)", glow: "rgba(186, 140, 90, 0.24)", shadow: "rgba(150, 102, 54, 0.2)", spark: "#fff5e8" },
  ],
  coffee: [
    { rim: "rgba(240, 224, 204, 0.86)", tint: "rgba(116, 78, 52, 0.52)", glow: "rgba(92, 60, 38, 0.30)", shadow: "rgba(56, 36, 22, 0.28)", spark: "#f0dcc0" },
    { rim: "rgba(255, 245, 228, 0.84)", tint: "rgba(166, 118, 76, 0.42)", glow: "rgba(140, 96, 56, 0.22)", shadow: "rgba(92, 60, 36, 0.2)", spark: "#fff0d6" },
  ],
  aren: [
    { rim: "rgba(255, 228, 186, 0.88)", tint: "rgba(176, 108, 42, 0.52)", glow: "rgba(156, 92, 32, 0.30)", shadow: "rgba(110, 62, 18, 0.26)", spark: "#ffdfad" },
    { rim: "rgba(255, 246, 226, 0.88)", tint: "rgba(218, 168, 104, 0.46)", glow: "rgba(184, 128, 62, 0.24)", shadow: "rgba(130, 86, 34, 0.2)", spark: "#fff4d9" },
  ],
  fusion: [
    { rim: "rgba(224, 250, 224, 0.86)", tint: "rgba(104, 165, 108, 0.48)", glow: "rgba(95, 140, 92, 0.28)", shadow: "rgba(56, 104, 62, 0.22)", spark: "#e6fbe2" },
    { rim: "rgba(255, 234, 210, 0.86)", tint: "rgba(186, 128, 72, 0.48)", glow: "rgba(168, 117, 68, 0.28)", shadow: "rgba(128, 82, 38, 0.22)", spark: "#ffe4c4" },
    { rim: "rgba(255, 244, 214, 0.88)", tint: "rgba(223, 193, 133, 0.5)", glow: "rgba(200, 167, 103, 0.26)", shadow: "rgba(200, 167, 103, 0.22)", spark: "#fff2c9" },
  ],
  pearl: [
    { rim: "rgba(255, 255, 255, 0.9)", tint: "rgba(228, 234, 228, 0.46)", glow: "rgba(244, 239, 230, 0.26)", shadow: "rgba(160, 170, 162, 0.22)", spark: "#ffffff" },
    { rim: "rgba(255, 244, 219, 0.86)", tint: "rgba(223, 193, 133, 0.36)", glow: "rgba(223, 193, 133, 0.18)", shadow: "rgba(190, 165, 115, 0.2)", spark: "#fff9eb" },
  ],
};

const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function spawnBubbles(x, y, theme = "gold") {
  const layer = document.getElementById("bubble-layer");
  if (!layer) return;

  const palette = BUBBLE_PALETTES[theme] || BUBBLE_PALETTES.gold;

  // Expanding liquid ripple ring right at the click point
  const ring = document.createElement("span");
  ring.className = "bubble-ring";
  ring.style.left = `${x}px`;
  ring.style.top = `${y}px`;
  ring.style.width = "64px";
  ring.style.height = "64px";
  ring.style.setProperty("--r-color", palette[0].rim);
  layer.appendChild(ring);

  ring.animate(
    [
      { transform: "translate(-50%, -50%) scale(0.2)", opacity: 0.85 },
      { transform: "translate(-50%, -50%) scale(1.65)", opacity: 0 },
    ],
    { duration: 540, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }
  ).onfinish = () => ring.remove();

  if (prefersReducedMotion) return;

  // Glossy floating bubbles burst
  const count = 13 + Math.floor(Math.random() * 5);
  for (let i = 0; i < count; i++) {
    const bubble = document.createElement("span");
    bubble.className = "click-bubble";

    const color = palette[i % palette.length];
    const size = 8 + Math.random() * 24;
    const angle = Math.random() * Math.PI * 2;
    const spread = 24 + Math.random() * 72;
    const driftX = Math.cos(angle) * spread + (Math.random() - 0.5) * 28;
    const riseY = -(56 + Math.random() * 110) + Math.sin(angle) * 22;
    const wobbleX = (Math.random() - 0.5) * 34;
    const duration = 680 + Math.random() * 560;
    const delay = Math.random() * 90;

    bubble.style.width = `${size}px`;
    bubble.style.height = `${size}px`;
    bubble.style.left = `${x - size / 2}px`;
    bubble.style.top = `${y - size / 2}px`;
    bubble.style.setProperty("--b-rim", color.rim);
    bubble.style.setProperty("--b-tint", color.tint);
    bubble.style.setProperty("--b-glow", color.glow);
    bubble.style.setProperty("--b-shadow", color.shadow);

    layer.appendChild(bubble);

    bubble.animate(
      [
        { transform: "translate3d(0, 0, 0) scale(0.18)", opacity: 0 },
        { transform: `translate3d(${driftX * 0.35}px, ${riseY * 0.28}px, 0) scale(1.06)`, opacity: 0.96, offset: 0.24 },
        { transform: `translate3d(${driftX * 0.78 + wobbleX}px, ${riseY * 0.68}px, 0) scale(0.96)`, opacity: 0.78, offset: 0.68 },
        { transform: `translate3d(${driftX}px, ${riseY}px, 0) scale(1.22)`, opacity: 0 },
      ],
      { duration, delay, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }
    ).onfinish = () => bubble.remove();
  }

  // Tiny champagne micro-droplet sparkles
  const sparkCount = 6;
  for (let i = 0; i < sparkCount; i++) {
    const spark = document.createElement("span");
    spark.className = "bubble-spark";
    const color = palette[i % palette.length];
    const angle = (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.5;
    const dist = 28 + Math.random() * 44;

    spark.style.left = `${x - 2}px`;
    spark.style.top = `${y - 2}px`;
    spark.style.setProperty("--s-color", color.spark);
    layer.appendChild(spark);

    spark.animate(
      [
        { transform: "translate3d(0, 0, 0) scale(0.6)", opacity: 1 },
        { transform: `translate3d(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist - 14}px, 0) scale(0.2)`, opacity: 0 },
      ],
      { duration: 480 + Math.random() * 220, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "forwards" }
    ).onfinish = () => spark.remove();
  }
}

function initBubbleListeners() {
  document.addEventListener("click", (event) => {
    const target = event.target.closest("[data-bubble], button, .btn, .nav-link, .channel-card, .floating-wa");
    if (!target) return;

    const theme = target.getAttribute("data-bubble") || "gold";
    let x = event.clientX;
    let y = event.clientY;

    // Jika diaktifkan lewat keyboard (Enter/Space)
    if (x === 0 && y === 0) {
      const rect = target.getBoundingClientRect();
      x = rect.left + rect.width / 2;
      y = rect.top + rect.height / 2;
    }

    spawnBubbles(x, y, theme);

    target.classList.remove("is-popping");
    void target.offsetWidth;
    target.classList.add("is-popping");
    setTimeout(() => target.classList.remove("is-popping"), 170);
  });
}

/* =========================================================
   RENDER: BRAND CONFIG
   ========================================================= */
function applyBrandConfig() {
  document.querySelectorAll("[data-brand-name]").forEach((el) => {
    el.textContent = BRAND_CONFIG.brandName;
  });
  document.querySelectorAll("[data-wa-display]").forEach((el) => {
    el.textContent = BRAND_CONFIG.whatsappDisplay;
  });
  document.querySelectorAll("[data-ig-handle]").forEach((el) => {
    el.textContent = `@${BRAND_CONFIG.instagramUsername}`;
  });
  document.querySelectorAll("[data-store-hours]").forEach((el) => {
    el.textContent = BRAND_CONFIG.storeHours;
  });
  document.querySelectorAll("[data-store-location]").forEach((el) => {
    el.textContent = BRAND_CONFIG.storeLocation;
  });

  const defaultWaMsg = `Halo ${BRAND_CONFIG.brandName}! Saya tertarik dengan menu Matcha Latte, Coffee Dalgona, Americano, dan Aren Coffee. Boleh info pemesanannya?`;
  document.querySelectorAll(".js-wa-link").forEach((el) => {
    el.href = buildWaLink(defaultWaMsg);
  });
  document.querySelectorAll(".js-ig-link").forEach((el) => {
    el.href = BRAND_CONFIG.instagramUrl;
  });

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/* =========================================================
   RENDER: MENU GRID
   ========================================================= */
function renderMenu() {
  const container = document.getElementById("menu-grid");
  if (!container) return;

  const list = currentFilter === "all"
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.category === currentFilter);

  container.innerHTML = list
    .map(
      (item) => `
      <article class="menu-card reveal visible">
        <div class="menu-thumb">
          <img src="${item.image}" alt="${item.name}" loading="lazy" />
        </div>
        <div class="menu-info">
          <div class="menu-top-row">
            <h3 class="menu-name">${item.name}</h3>
            <span class="menu-leader" aria-hidden="true"></span>
            <span class="menu-price">${formatRupiah(item.price)}</span>
          </div>
          <p class="menu-desc">${item.shortDesc}</p>
          <div class="menu-bottom-row">
            <div class="menu-tags">
              <span class="tag-chip ${item.category}">${item.badge}</span>
              ${item.tags.slice(0, 1).map((t) => `<span class="tag-chip">${t}</span>`).join("")}
            </div>
            <button
              type="button"
              class="menu-add-btn"
              data-open-modal="${item.id}"
              data-bubble="${item.bubbleTheme}"
            >
              + Pesan
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  container.querySelectorAll("[data-open-modal]").forEach((btn) => {
    btn.addEventListener("click", () => openProductModal(btn.getAttribute("data-open-modal")));
  });
}

/* =========================================================
   RENDER: FEATURED PRODUCTS SHOWCASE (3 SIGNATURE)
   ========================================================= */
function renderTasteDots(score) {
  return Array.from({ length: 5 }, (_, idx) =>
    `<span class="taste-dot ${idx < score ? "filled" : ""}"></span>`
  ).join("");
}

function renderProducts() {
  const container = document.getElementById("products-grid");
  if (!container) return;

  const featured = PRODUCTS.filter((p) => p.featured);

  container.innerHTML = featured
    .map(
      (item) => `
      <article class="product-card reveal visible">
        <div class="product-media">
          <img src="${item.image}" alt="${item.name} — ${item.subtitle}" loading="lazy" />
          <span class="product-badge">${item.badge}</span>
          <span class="product-price-pill">${formatRupiah(item.price)}</span>
        </div>
        <div class="product-body">
          <span class="product-subtitle">${item.subtitle}</span>
          <h3 class="product-title">${item.name}</h3>
          <p class="product-desc">${item.fullDesc}</p>

          <div class="taste-profile" aria-label="Profil rasa">
            <div class="taste-item">
              <span class="taste-label">Manis</span>
              <div class="taste-dots">${renderTasteDots(item.taste.manis)}</div>
            </div>
            <div class="taste-item">
              <span class="taste-label">Creamy</span>
              <div class="taste-dots">${renderTasteDots(item.taste.creamy)}</div>
            </div>
            <div class="taste-item">
              <span class="taste-label">Aroma</span>
              <div class="taste-dots">${renderTasteDots(item.taste.aroma)}</div>
            </div>
          </div>

          <div class="product-actions">
            <button
              type="button"
              class="btn btn-gold"
              data-open-modal="${item.id}"
              data-bubble="${item.bubbleTheme}"
            >
              Kustom &amp; Pesan
            </button>
            <button
              type="button"
              class="btn-quick-add"
              data-quick-add="${item.id}"
              data-bubble="${item.bubbleTheme}"
              title="Tambah cepat ${item.name}"
              aria-label="Tambah cepat ${item.name}"
            >
              +
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  container.querySelectorAll("[data-open-modal]").forEach((btn) => {
    btn.addEventListener("click", () => openProductModal(btn.getAttribute("data-open-modal")));
  });
  container.querySelectorAll("[data-quick-add]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const product = PRODUCTS.find((p) => p.id === btn.getAttribute("data-quick-add"));
      if (!product) return;
      addToCart(product, {
        size: "400ml",
        sizeExtra: 0,
        milk: product.hasMilk ? "Fresh Milk" : "Tanpa Susu",
        milkExtra: 0,
        ice: "Es Normal",
        qty: 1,
      });
    });
  });
}

/* =========================================================
   PRODUCT CUSTOMIZATION MODAL
   ========================================================= */
function updateModalTotal() {
  if (!activeModalProduct) return;
  const unit = activeModalProduct.price + modalSelection.sizeExtra + modalSelection.milkExtra;
  document.getElementById("modal-total-price").textContent = formatRupiah(unit * modalSelection.qty);
  document.getElementById("qty-value").textContent = modalSelection.qty;
}

function openProductModal(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  activeModalProduct = product;
  modalSelection = {
    size: "400ml",
    sizeExtra: 0,
    milk: product.hasMilk ? "Fresh Milk" : "Tanpa Susu",
    milkExtra: 0,
    ice: "Es Normal",
    qty: 1,
  };

  document.getElementById("modal-img").src = product.image;
  document.getElementById("modal-img").alt = product.name;
  document.getElementById("modal-badge").textContent = product.badge;
  document.getElementById("modal-category").textContent = product.categoryLabel;
  document.getElementById("modal-product-title").textContent = product.name;
  document.getElementById("modal-product-desc").textContent = product.fullDesc;
  document.getElementById("modal-price").textContent = formatRupiah(product.price);
  document.getElementById("modal-add-cart").setAttribute("data-bubble", product.bubbleTheme);

  // Toggle milk options visibility for non-milk drinks like Americano
  const milkGroup = document.getElementById("milk-group");
  if (milkGroup) {
    milkGroup.style.display = product.hasMilk ? "" : "none";
  }

  // Reset active option pills
  document.querySelectorAll("#size-options .option-pill").forEach((b, i) => b.classList.toggle("active", i === 0));
  document.querySelectorAll("#milk-options .option-pill").forEach((b, i) => b.classList.toggle("active", i === 0));
  document.querySelectorAll("#ice-options .option-pill").forEach((b) => b.classList.toggle("active", b.dataset.value === "Es Normal"));

  updateModalTotal();
  const backdrop = document.getElementById("product-modal-backdrop");
  backdrop.classList.add("open");
  backdrop.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
}

function closeProductModal() {
  const backdrop = document.getElementById("product-modal-backdrop");
  backdrop.classList.remove("open");
  backdrop.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
}

/* =========================================================
   CART LOGIC & DRAWER
   ========================================================= */
function addToCart(product, opts) {
  const unitPrice = product.price + (opts.sizeExtra || 0) + (opts.milkExtra || 0);
  const milkLabel = product.hasMilk ? opts.milk : "Tanpa Susu";
  const key = `${product.id}|${opts.size}|${milkLabel}|${opts.ice}`;
  const existing = cart.find((item) => item.key === key);

  if (existing) {
    existing.qty += opts.qty;
  } else {
    cart.push({
      key,
      id: product.id,
      name: product.name,
      image: product.image,
      size: opts.size,
      milk: milkLabel,
      ice: opts.ice,
      unitPrice,
      qty: opts.qty,
      bubbleTheme: product.bubbleTheme,
    });
  }

  saveCart();
  renderCart();
  showToast(`${opts.qty}× ${product.name} ditambahkan ke pesanan`);
}

function renderCart() {
  const badge = document.getElementById("cart-badge");
  const container = document.getElementById("cart-items-container");
  const totalEl = document.getElementById("cart-total-amount");

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);

  if (badge) badge.textContent = totalItems;
  if (totalEl) totalEl.textContent = formatRupiah(totalPrice);
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <path d="M16 10a4 4 0 0 1-8 0"></path>
          </svg>
        </div>
        <p>Belum ada minuman di pesanan Anda.</p>
        <p style="font-size:0.8rem;opacity:0.75;">Pilih Matcha Latte, Coffee Dalgona, Americano, atau Aren Coffee favorit Anda.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = cart
    .map(
      (item, index) => `
      <div class="cart-item">
        <img class="cart-item-img" src="${item.image}" alt="${item.name}" />
        <div class="cart-item-info">
          <h4 class="cart-item-name">${item.name}</h4>
          <p class="cart-item-meta">${item.size} &middot; ${item.milk} &middot; ${item.ice}</p>
          <div class="cart-item-bottom">
            <span class="cart-item-price">${formatRupiah(item.unitPrice * item.qty)}</span>
            <div class="cart-qty-mini">
              <button type="button" data-cart-dec="${index}" data-bubble="pearl" aria-label="Kurangi">&minus;</button>
              <span>${item.qty}</span>
              <button type="button" data-cart-inc="${index}" data-bubble="${item.bubbleTheme}" aria-label="Tambah">+</button>
            </div>
          </div>
        </div>
      </div>
    `
    )
    .join("");

  container.querySelectorAll("[data-cart-dec]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.cartDec);
      cart[idx].qty -= 1;
      if (cart[idx].qty <= 0) cart.splice(idx, 1);
      saveCart();
      renderCart();
    });
  });

  container.querySelectorAll("[data-cart-inc]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.cartInc);
      cart[idx].qty += 1;
      saveCart();
      renderCart();
    });
  });
}

function openCartDrawer() {
  document.getElementById("cart-drawer").classList.add("open");
  document.getElementById("cart-backdrop").classList.add("open");
  document.body.classList.add("no-scroll");
}

function closeCartDrawer() {
  document.getElementById("cart-drawer").classList.remove("open");
  document.getElementById("cart-backdrop").classList.remove("open");
  document.body.classList.remove("no-scroll");
}

/* =========================================================
   NAV, SCROLLSPY & REVEAL
   ========================================================= */
function initScrollEffects() {
  const header = document.getElementById("site-header");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = ["beranda", "menu", "produk", "kontak"].map((id) => document.getElementById(id)).filter(Boolean);

  function onScroll() {
    if (window.scrollY > 40) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }

    const pos = window.scrollY + 180;
    let activeId = "beranda";
    for (const sec of sections) {
      if (sec.offsetTop <= pos) activeId = sec.id;
    }
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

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
      { threshold: 0.14 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
  }
}

/* =========================================================
   THEME TOGGLE (DARK / LIGHT MODE)
   ========================================================= */
function initThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  const root = document.documentElement;

  function applyTheme(theme, notify = false) {
    const next = theme === "light" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("safwan_theme", next);
    } catch {
      // Abaikan jika penyimpanan lokal dibatasi
    }
    if (toggleBtn) {
      const label = next === "dark" ? "Ganti ke mode terang" : "Ganti ke mode gelap";
      toggleBtn.setAttribute("aria-label", label);
      toggleBtn.setAttribute("title", label);
    }
    if (notify) {
      showToast(next === "light" ? "Mode Terang diaktifkan" : "Mode Gelap diaktifkan");
    }
  }

  applyTheme(root.getAttribute("data-theme") || "dark", false);

  toggleBtn?.addEventListener("click", () => {
    const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
    applyTheme(current === "dark" ? "light" : "dark", true);
  });
}

/* =========================================================
   INITIALIZE
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  applyBrandConfig();
  renderMenu();
  renderProducts();
  renderCart();
  initBubbleListeners();
  initScrollEffects();

  // Category filter buttons
  document.querySelectorAll(".filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      currentFilter = pill.dataset.filter;
      document.querySelectorAll(".filter-pill").forEach((p) => {
        const isActive = p === pill;
        p.classList.toggle("active", isActive);
        p.setAttribute("aria-selected", String(isActive));
      });
      renderMenu();
    });
  });

  // Scroll to products button
  const scrollProdBtn = document.getElementById("scroll-to-products");
  if (scrollProdBtn) {
    scrollProdBtn.addEventListener("click", () => {
      document.getElementById("produk")?.scrollIntoView({ behavior: "smooth" });
    });
  }

  // Modal option handlers
  document.querySelectorAll("#size-options .option-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#size-options .option-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      modalSelection.size = btn.dataset.value;
      modalSelection.sizeExtra = Number(btn.dataset.extra || 0);
      updateModalTotal();
    });
  });

  document.querySelectorAll("#milk-options .option-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#milk-options .option-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      modalSelection.milk = btn.dataset.value;
      modalSelection.milkExtra = Number(btn.dataset.extra || 0);
      updateModalTotal();
    });
  });

  document.querySelectorAll("#ice-options .option-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#ice-options .option-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      modalSelection.ice = btn.dataset.value;
    });
  });

  document.getElementById("qty-minus")?.addEventListener("click", () => {
    if (modalSelection.qty > 1) {
      modalSelection.qty -= 1;
      updateModalTotal();
    }
  });

  document.getElementById("qty-plus")?.addEventListener("click", () => {
    modalSelection.qty += 1;
    updateModalTotal();
  });

  document.getElementById("modal-add-cart")?.addEventListener("click", () => {
    if (!activeModalProduct) return;
    addToCart(activeModalProduct, { ...modalSelection });
    closeProductModal();
  });

  document.getElementById("modal-close")?.addEventListener("click", closeProductModal);
  document.getElementById("product-modal-backdrop")?.addEventListener("click", (e) => {
    if (e.target.id === "product-modal-backdrop") closeProductModal();
  });

  // Cart drawer controls
  document.getElementById("cart-trigger")?.addEventListener("click", openCartDrawer);
  document.getElementById("cart-close")?.addEventListener("click", closeCartDrawer);
  document.getElementById("cart-backdrop")?.addEventListener("click", closeCartDrawer);

  document.getElementById("clear-cart-btn")?.addEventListener("click", () => {
    if (cart.length === 0) return;
    cart = [];
    saveCart();
    renderCart();
    showToast("Keranjang pesanan dikosongkan");
  });

  document.getElementById("checkout-wa-btn")?.addEventListener("click", () => {
    if (cart.length === 0) {
      showToast("Pilih minuman terlebih dahulu ya");
      return;
    }
    const lines = cart.map(
      (item, i) =>
        `${i + 1}. ${item.name} (${item.size}, ${item.milk}, ${item.ice}) x${item.qty} — ${formatRupiah(item.unitPrice * item.qty)}`
    );
    const total = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
    const message = [
      `Halo ${BRAND_CONFIG.brandName}, saya ingin memesan:`,
      "",
      ...lines,
      "",
      `Total Estimasi: ${formatRupiah(total)}`,
      "Mohon konfirmasi ketersediaan & pengiriman ya. Terima kasih!",
    ].join("\n");

    window.open(buildWaLink(message), "_blank", "noopener,noreferrer");
  });

  // Contact quick WhatsApp form
  document.getElementById("contact-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("customer-name").value.trim();
    const drink = document.getElementById("drink-choice").value;
    const note = document.getElementById("customer-note").value.trim();

    if (!name || !note) {
      showToast("Mohon lengkapi nama dan catatan pesanan Anda");
      return;
    }

    const message = [
      `Halo ${BRAND_CONFIG.brandName}!`,
      `Nama: ${name}`,
      `Minuman Pilihan: ${drink}`,
      `Pesan: ${note}`,
    ].join("\n");

    showToast("Membuka WhatsApp...");
    setTimeout(() => {
      window.open(buildWaLink(message), "_blank", "noopener,noreferrer");
    }, 320);
  });

  // Mobile menu drawer
  const mobileNav = document.getElementById("mobile-nav");
  const mobileBackdrop = document.getElementById("mobile-nav-backdrop");
  const toggleBtn = document.getElementById("menu-toggle");

  function openMobileMenu() {
    mobileNav.classList.add("open");
    mobileBackdrop.classList.add("open");
    toggleBtn?.setAttribute("aria-expanded", "true");
    document.body.classList.add("no-scroll");
  }

  function closeMobileMenu() {
    mobileNav.classList.remove("open");
    mobileBackdrop.classList.remove("open");
    toggleBtn?.setAttribute("aria-expanded", "false");
    document.body.classList.remove("no-scroll");
  }

  toggleBtn?.addEventListener("click", openMobileMenu);
  document.getElementById("mobile-nav-close")?.addEventListener("click", closeMobileMenu);
  mobileBackdrop?.addEventListener("click", closeMobileMenu);
  document.querySelectorAll(".mobile-link").forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  // Close overlays with Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeProductModal();
      closeCartDrawer();
      closeMobileMenu();
    }
  });
});
