// =========================
// PRODUCT DATA (BMW M CARS)
// =========================

// BMW M images from Pexels – all valid direct image URLs
const IMG_M4_ANKARA =
  "https://images.pexels.com/photos/29764974/pexels-photo-29764974.jpeg?auto=compress&cs=tinysrgb&w=900&h=600&fit=crop";
const IMG_M4_LONDON =
  "https://images.pexels.com/photos/30166138/pexels-photo-30166138.jpeg?auto=compress&cs=tinysrgb&w=900&h=600&fit=crop";
const IMG_M4_BRICKWALL =
  "https://images.pexels.com/photos/33940050/pexels-photo-33940050.jpeg?auto=compress&cs=tinysrgb&w=900&h=600&fit=crop";

const IMG_M3_RED_WAREHOUSE =
  "https://images.pexels.com/photos/29725408/pexels-photo-29725408.jpeg?auto=compress&cs=tinysrgb&w=900&h=600&fit=crop";
const IMG_M3_SHOWROOM =
  "https://images.pexels.com/photos/31875669/pexels-photo-31875669.jpeg?auto=compress&cs=tinysrgb&w=900&h=600&fit=crop";

const IMG_M5_BLUE_TIRANA =
  "https://images.pexels.com/photos/20511375/pexels-photo-20511375.jpeg?auto=compress&cs=tinysrgb&w=900&h=600&fit=crop";
const IMG_M5_RED_E34 =
  "https://images.pexels.com/photos/29883936/pexels-photo-29883936.jpeg?auto=compress&cs=tinysrgb&w=900&h=600&fit=crop";

const IMG_M2_URBAN_WHITE =
  "https://images.pexels.com/photos/12249424/pexels-photo-12249424.jpeg?auto=compress&cs=tinysrgb&w=900&h=600&fit=crop";
const IMG_M2_TRACK =
  "https://images.pexels.com/photos/12249434/pexels-photo-12249434.jpeg?auto=compress&cs=tinysrgb&w=900&h=600&fit=crop";

// All products for the store
const products = [
  {
    id: 1,
    name: "BMW M4 Carbon Ceramic Brake Kit",
    category: "Brakes",
    price: 1450,
    description:
      "Complete OEM-style carbon ceramic brake kit for BMW M4 (F82/G82). Includes rotors, pads, and stainless braided lines for serious track performance.",
    image: IMG_M4_ANKARA
  },
  {
    id: 2,
    name: "BMW M4 Competition Front Splitter",
    category: "Body",
    price: 780,
    description:
      "High-downforce carbon fiber front splitter for BMW M4 Competition. Improves front-end grip and aggressive road presence.",
    image: IMG_M4_LONDON
  },
  {
    id: 3,
    name: "BMW M4 G82 Performance Rear Diffuser",
    category: "Body",
    price: 920,
    description:
      "Sculpted carbon rear diffuser for BMW M4 G82. Optimizes airflow and frames the exhaust tips for a motorsport look.",
    image: IMG_M4_BRICKWALL
  },
  {
    id: 4,
    name: "BMW M3 F80 Adjustable Coilover Kit",
    category: "Suspension",
    price: 1650,
    description:
      "Height and damping adjustable coilover suspension for BMW M3 F80. Perfect balance of daily comfort and track performance.",
    image: IMG_M3_RED_WAREHOUSE
  },
  {
    id: 5,
    name: "BMW M3 E30 Classic BBS Wheel Set",
    category: "Wheels",
    price: 2100,
    description:
      "Period-correct forged wheels for BMW M3 E30, finished in classic silver with polished lip. Lightweight and strong.",
    image: IMG_M3_SHOWROOM
  },
  {
    id: 6,
    name: "BMW M5 F90 Sport Exhaust System",
    category: "Exhaust",
    price: 2400,
    description:
      "Stainless steel cat-back exhaust for BMW M5 F90. Deep M growl with valve control for comfort or full attack mode.",
    image: IMG_M5_BLUE_TIRANA
  },
  {
    id: 7,
    name: "BMW M5 E34 Big Brake Upgrade",
    category: "Brakes",
    price: 1320,
    description:
      "Four-piston front calipers and larger rotors for BMW M5 E34. Designed to fit behind most OEM 18\" wheels.",
    image: IMG_M5_RED_E34
  },
  {
    id: 8,
    name: "BMW M2 Competition Rear Diffuser",
    category: "Body",
    price: 860,
    description:
      "Aggressive carbon rear diffuser for BMW M2 Competition, enhancing stability and giving a race-ready appearance.",
    image: IMG_M2_URBAN_WHITE
  },
  {
    id: 9,
    name: "BMW M2 Track Brake Cooling Kit",
    category: "Brakes",
    price: 540,
    description:
      "Ducting and backing plates to cool front brakes on BMW M2 during intense track sessions, extending pad life.",
    image: IMG_M2_TRACK
  }
];

// =========================
// HELPERS
// =========================
function formatPrice(value) {
  return "$" + value.toFixed(2);
}

function isValidEmail(email) {
  return /\S+@\S+\.\S+/.test(email);
}

function getQueryParam(name) {
  const params = new URLSearchParams(window.location.search);
  return params.get(name);
}

// =========================
// GLOBAL STATE (localStorage)
// =========================
let cart = {};
let user = null;
let lastOrder = null;

function loadState() {
  const cartData = localStorage.getItem("bmwCart");
  const userData = localStorage.getItem("bmwUser");
  const orderData = localStorage.getItem("bmwLastOrder");

  if (cartData) cart = JSON.parse(cartData);
  if (userData) user = JSON.parse(userData);
  if (orderData) lastOrder = JSON.parse(orderData);
}

function saveCart() {
  localStorage.setItem("bmwCart", JSON.stringify(cart));
}

function saveUser() {
  if (user) localStorage.setItem("bmwUser", JSON.stringify(user));
  else localStorage.removeItem("bmwUser");
}

function saveLastOrder() {
  if (lastOrder) localStorage.setItem("bmwLastOrder", JSON.stringify(lastOrder));
}

function cartCount() {
  return Object.values(cart).reduce((sum, q) => sum + q, 0);
}

function cartTotal() {
  return Object.entries(cart).reduce((sum, [id, qty]) => {
    const p = products.find((prod) => prod.id === Number(id));
    return p ? sum + p.price * qty : sum;
  }, 0);
}

// =========================
// COMMON HEADER/FOOTER INIT
// =========================
function initCommon() {
  // Year in footer
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Greeting
  const greetingEl = document.getElementById("userGreeting");
  if (greetingEl) {
    greetingEl.textContent = user ? "Hi, " + user.name.split(" ")[0] : "Guest";
  }

  // Cart count
  const cartCountEl = document.getElementById("cartCount");
  if (cartCountEl) cartCountEl.textContent = cartCount();

  // Cart icon click
  const cartIndicator = document.getElementById("cartIndicator");
  if (cartIndicator) {
    cartIndicator.addEventListener("click", () => {
      window.location.href = "cart.html";
    });
  }

  // Search form (header)
  const searchForm = document.getElementById("searchForm");
  const searchInput = document.getElementById("searchInput");
  if (searchForm && searchInput) {
    const q = getQueryParam("q");
    if (q) searchInput.value = q;

    searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const term = searchInput.value.trim();
      const params = new URLSearchParams();
      if (term) params.set("q", term);
      window.location.href =
        "products.html" + (term ? "?" + params.toString() : "");
    });
  }
}

// =========================
function addToCart(productId) {
  if (!cart[productId]) cart[productId] = 0;
  cart[productId] += 1;
  saveCart();

  const cartCountEl = document.getElementById("cartCount");
  if (cartCountEl) cartCountEl.textContent = cartCount();

  alert("Added to cart!");
}

// =========================
// PRODUCT CARD
// =========================
function createProductCard(product) {
  const card = document.createElement("div");
  card.className = "product-card";

  // Image
  const imgWrapper = document.createElement("div");
  imgWrapper.className = "product-img";
  const img = document.createElement("img");
  img.src = product.image;
  img.alt = product.name;
  imgWrapper.appendChild(img);

  const name = document.createElement("div");
  name.className = "product-name";
  name.textContent = product.name;

  const meta = document.createElement("div");
  meta.className = "product-meta";
  meta.innerHTML = `
    <span class="badge">${product.category}</span>
    <span>${formatPrice(product.price)}</span>
  `;

  const actions = document.createElement("div");
  actions.className = "product-actions";

  const detailsBtn = document.createElement("button");
  detailsBtn.className = "btn btn-sm";
  detailsBtn.textContent = "Details";
  detailsBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    window.location.href = `product-detail.html?id=${product.id}`;
  });

  const addBtn = document.createElement("button");
  addBtn.className = "btn btn-primary btn-sm";
  addBtn.textContent = "Add to Cart";
  addBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    addToCart(product.id);
  });

  actions.appendChild(detailsBtn);
  actions.appendChild(addBtn);

  card.appendChild(imgWrapper);
  card.appendChild(name);
  card.appendChild(meta);
  card.appendChild(actions);

  card.addEventListener("click", () => {
    window.location.href = `product-detail.html?id=${product.id}`;
  });

  return card;
}

// =========================
// LANDING PAGE
// =========================
function initLandingPage() {
  const featuredContainer = document.getElementById("featuredProducts");
  const shopNowBtn = document.getElementById("shopNowBtn");

  if (!featuredContainer) return;

  const featured = products.slice(0, 3);
  featuredContainer.innerHTML = "";
  featured.forEach((p) => {
    featuredContainer.appendChild(createProductCard(p));
  });

  if (shopNowBtn) {
    shopNowBtn.addEventListener("click", () => {
      window.location.href = "products.html";
    });
  }
}

// =========================
// AUTH PAGE (LOGIN / SIGNUP)
// =========================
function initAuthPage() {
  const loginTab = document.getElementById("loginTab");
  const signupTab = document.getElementById("signupTab");
  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");

  if (!loginTab || !signupTab || !loginForm || !signupForm) return;

  const loginError = document.getElementById("loginError");
  const signupError = document.getElementById("signupError");
  const signupSuccess = document.getElementById("signupSuccess");

  function switchTab(which) {
    const isLogin = which === "login";
    loginTab.classList.toggle("active", isLogin);
    signupTab.classList.toggle("active", !isLogin);
    loginForm.style.display = isLogin ? "flex" : "none";
    signupForm.style.display = isLogin ? "none" : "flex";

    if (loginError) loginError.textContent = "";
    if (signupError) signupError.textContent = "";
    if (signupSuccess) signupSuccess.textContent = "";
  }

  loginTab.addEventListener("click", () => switchTab("login"));
  signupTab.addEventListener("click", () => switchTab("signup"));

  // Login
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    if (!email || !password) {
      loginError.textContent = "Please fill in both fields.";
      return;
    }
    if (!isValidEmail(email)) {
      loginError.textContent = "Please enter a valid email.";
      return;
    }

    const stored = localStorage.getItem("bmwUser");
    if (!stored) {
      loginError.textContent = "No account found. Please sign up first.";
      return;
    }

    const u = JSON.parse(stored);
    if (u.email !== email || u.password !== password) {
      loginError.textContent = "Incorrect email or password.";
      return;
    }

    user = u;
    saveUser();
    alert("Logged in successfully!");
    window.location.href = "index.html";
  });

  // Signup
  signupForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value;
    const confirmPassword =
      document.getElementById("signupConfirmPassword").value;

    if (!name || !email || !password || !confirmPassword) {
      signupError.textContent = "Please fill in all fields.";
      return;
    }
    if (!isValidEmail(email)) {
      signupError.textContent = "Please enter a valid email.";
      return;
    }
    if (password.length < 6) {
      signupError.textContent = "Password should be at least 6 characters.";
      return;
    }
    if (password !== confirmPassword) {
      signupError.textContent = "Passwords do not match.";
      return;
    }

    user = { name, email, password };
    saveUser();
    signupSuccess.textContent =
      "Account created successfully. You are now logged in.";
  });
}

// =========================
// PRODUCTS PAGE
// =========================
function renderProducts(list) {
  const container = document.getElementById("productsGrid");
  if (!container) return;

  container.innerHTML = "";
  if (!list.length) {
    container.innerHTML = "<p>No products match your filters.</p>";
    return;
  }

  list.forEach((p) => container.appendChild(createProductCard(p)));
}

function initProductsPage() {
  const categoryFilter = document.getElementById("categoryFilter");
  const minPriceInput = document.getElementById("minPrice");
  const maxPriceInput = document.getElementById("maxPrice");
  const applyFiltersBtn = document.getElementById("applyFiltersBtn");
  const clearFiltersBtn = document.getElementById("clearFiltersBtn");
  const searchInput = document.getElementById("searchInput");

  function applyFilters() {
    let list = [...products];

    const qParam = getQueryParam("q");
    const searchTerm =
      (searchInput && searchInput.value) || qParam || "";

    const term = searchTerm.trim().toLowerCase();
    if (term) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(term) ||
          p.category.toLowerCase().includes(term) ||
          p.description.toLowerCase().includes(term)
      );
    }

    const cat = categoryFilter.value;
    if (cat) list = list.filter((p) => p.category === cat);

    const min = parseFloat(minPriceInput.value);
    const max = parseFloat(maxPriceInput.value);
    if (!isNaN(min)) list = list.filter((p) => p.price >= min);
    if (!isNaN(max)) list = list.filter((p) => p.price <= max);

    renderProducts(list);
  }

  if (applyFiltersBtn) {
    applyFiltersBtn.addEventListener("click", (e) => {
      e.preventDefault();
      applyFilters();
    });
  }

  if (clearFiltersBtn) {
    clearFiltersBtn.addEventListener("click", () => {
      categoryFilter.value = "";
      minPriceInput.value = "";
      maxPriceInput.value = "";
      if (searchInput) searchInput.value = "";
      renderProducts(products);
    });
  }

  applyFilters(); // initial load
}

// =========================
// PRODUCT DETAIL PAGE
// =========================
function initDetailPage() {
  const backBtn = document.getElementById("backToProductsBtn");
  const nameEl = document.getElementById("detailName");
  const metaEl = document.getElementById("detailMeta");
  const priceEl = document.getElementById("detailPrice");
  const descEl = document.getElementById("detailDescription");
  const imgContainer = document.getElementById("detailImage");
  const addBtn = document.getElementById("detailAddToCartBtn");
  const goCartBtn = document.getElementById("goToCartFromDetailBtn");

  if (!nameEl || !imgContainer) return;

  const id = Number(getQueryParam("id"));
  const product = products.find((p) => p.id === id);

  if (!product) {
    nameEl.textContent = "Product not found";
    return;
  }

  nameEl.textContent = product.name;
  priceEl.textContent = formatPrice(product.price);
  descEl.textContent = product.description;
  metaEl.innerHTML = `
    <span class="badge">${product.category}</span>
    <span>BMW M Series</span>
    <span>In Stock</span>
  `;

  imgContainer.innerHTML = "";
  imgContainer.className = "detail-img";
  const img = document.createElement("img");
  img.src = product.image;
  img.alt = product.name;
  imgContainer.appendChild(img);

  if (backBtn) {
    backBtn.addEventListener("click", () => {
      window.location.href = "products.html";
    });
  }

  if (addBtn) {
    addBtn.addEventListener("click", () => addToCart(product.id));
  }

  if (goCartBtn) {
    goCartBtn.addEventListener("click", () => {
      window.location.href = "cart.html";
    });
  }

  // Feedback form
  const feedbackForm = document.getElementById("feedbackForm");
  const fbError = document.getElementById("feedbackError");
  const fbSuccess = document.getElementById("feedbackSuccess");

  if (feedbackForm) {
    feedbackForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      fbError.textContent = "";
      fbSuccess.textContent = "";

      const name = document.getElementById("feedbackName").value.trim();
      const rating = document
        .getElementById("feedbackRating")
        .value.trim();
      const comment = document
        .getElementById("feedbackComment")
        .value.trim();

      if (!name || !rating || !comment) {
        fbError.textContent = "Please fill all feedback fields.";
        return;
      }

      const SHEETDB_URL = "https://sheetdb.io/api/v1/YOUR_API_ID"; // replace with real endpoint

      try {
        await fetch(SHEETDB_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            data: {
              name,
              rating,
              comment,
              productId: product.id,
              timestamp: new Date().toISOString()
            }
          })
        });
        fbSuccess.textContent = "Thank you for your feedback!";
        feedbackForm.reset();
      } catch (err) {
        fbSuccess.textContent =
          "Feedback captured locally (API not configured).";
      }
    });
  }
}

// =========================
// CART PAGE
// =========================
function initCartPage() {
  const tbody = document.getElementById("cartTableBody");
  const totalCell = document.getElementById("cartTotalCell");
  const emptyMessage = document.getElementById("cartEmptyMessage");
  const cartContent = document.getElementById("cartContent");
  const proceedBtn = document.getElementById("proceedToPaymentBtn");

  if (!tbody) return;

  function renderCart() {
    const entries = Object.entries(cart);
    tbody.innerHTML = "";

    if (!entries.length) {
      emptyMessage.style.display = "block";
      cartContent.style.display = "none";
      totalCell.textContent = "$0.00";
      return;
    }

    emptyMessage.style.display = "none";
    cartContent.style.display = "block";

    entries.forEach(([id, qty]) => {
      const product = products.find((p) => p.id === Number(id));
      if (!product) return;

      const tr = document.createElement("tr");

      const tdName = document.createElement("td");
      tdName.textContent = product.name;

      const tdCat = document.createElement("td");
      tdCat.textContent = product.category;

      const tdPrice = document.createElement("td");
      tdPrice.textContent = formatPrice(product.price);

      const tdQty = document.createElement("td");
      const input = document.createElement("input");
      input.type = "number";
      input.min = "1";
      input.value = qty;
      input.className = "qty-input";
      input.addEventListener("change", () => {
        const newQty = parseInt(input.value, 10) || 1;
        if (newQty <= 0) {
          delete cart[product.id];
        } else {
          cart[product.id] = newQty;
        }
        saveCart();
        const cartCountEl = document.getElementById("cartCount");
        if (cartCountEl) cartCountEl.textContent = cartCount();
        renderCart();
      });
      tdQty.appendChild(input);

      const tdSubtotal = document.createElement("td");
      tdSubtotal.className = "text-right";
      tdSubtotal.textContent = formatPrice(product.price * qty);

      const tdRemove = document.createElement("td");
      const removeBtn = document.createElement("button");
      removeBtn.className = "btn btn-sm";
      removeBtn.textContent = "Remove";
      removeBtn.addEventListener("click", () => {
        delete cart[product.id];
        saveCart();
        const cartCountEl = document.getElementById("cartCount");
        if (cartCountEl) cartCountEl.textContent = cartCount();
        renderCart();
      });
      tdRemove.appendChild(removeBtn);

      tr.appendChild(tdName);
      tr.appendChild(tdCat);
      tr.appendChild(tdPrice);
      tr.appendChild(tdQty);
      tr.appendChild(tdSubtotal);
      tr.appendChild(tdRemove);
      tbody.appendChild(tr);
    });

    totalCell.textContent = formatPrice(cartTotal());
  }

  renderCart();

  if (proceedBtn) {
    proceedBtn.addEventListener("click", () => {
      if (!Object.keys(cart).length) {
        alert("Your cart is empty.");
        return;
      }
      window.location.href = "payment.html";
    });
  }
}

// =========================
// PAYMENT PAGE
// =========================
function initPaymentPage() {
  const summaryItems = document.getElementById("summaryItems");
  const summaryTotal = document.getElementById("summaryTotal");
  const paymentForm = document.getElementById("paymentForm");
  const paymentError = document.getElementById("paymentError");

  if (!paymentForm) return;

  const itemsCount = cartCount();
  const total = cartTotal();

  summaryItems.textContent = itemsCount;
  summaryTotal.textContent = formatPrice(total);

  paymentForm.addEventListener("submit", (e) => {
    e.preventDefault();
    paymentError.textContent = "";

    if (!itemsCount) {
      paymentError.textContent = "Your cart is empty.";
      return;
    }

    const requiredIds = [
      "shipName",
      "shipEmail",
      "shipAddress",
      "shipCity",
      "shipCountry",
      "shipZip",
      "cardName",
      "cardNumber",
      "cardExpiry",
      "cardCVV"
    ];

    for (const id of requiredIds) {
      const el = document.getElementById(id);
      if (!el || !el.value.trim()) {
        paymentError.textContent = "Please fill in all required fields.";
        return;
      }
    }

    const email = document.getElementById("shipEmail").value.trim();
    if (!isValidEmail(email)) {
      paymentError.textContent = "Please enter a valid email.";
      return;
    }

    const cardNumber = document
      .getElementById("cardNumber")
      .value.replace(/\s+/g, "");
    if (cardNumber.length < 12) {
      paymentError.textContent =
        "Please enter a valid (fake) card number.";
      return;
    }

    const cvv = document.getElementById("cardCVV").value.trim();
    if (cvv.length < 3) {
      paymentError.textContent = "Please enter a valid (fake) CVV.";
      return;
    }

    const orderId = "BMW-" + Date.now().toString().slice(-6);
    lastOrder = { id: orderId, total };
    saveLastOrder();

    cart = {};
    saveCart();

    window.location.href = "confirmation.html";
  });
}

// =========================
// CONFIRMATION PAGE
// =========================
function initConfirmationPage() {
  const orderIdEl = document.getElementById("orderId");
  const orderTotalEl = document.getElementById("orderTotal");

  if (!orderIdEl || !orderTotalEl) return;

  if (!lastOrder) {
    const data = localStorage.getItem("bmwLastOrder");
    if (!data) {
      window.location.href = "products.html";
      return;
    }
    lastOrder = JSON.parse(data);
  }

  orderIdEl.textContent = lastOrder.id;
  orderTotalEl.textContent = formatPrice(lastOrder.total);
}

// =========================
// ENTRY POINT
// =========================
document.addEventListener("DOMContentLoaded", () => {
  loadState();
  initCommon();

  const page = document.body.dataset.page;
  switch (page) {
    case "landing":
      initLandingPage();
      break;
    case "auth":
      initAuthPage();
      break;
    case "products":
      initProductsPage();
      break;
    case "detail":
      initDetailPage();
      break;
    case "cart":
      initCartPage();
      break;
    case "payment":
      initPaymentPage();
      break;
    case "confirmation":
      initConfirmationPage();
      break;
  }
});
