/* CONFIG */
const PAYSTACK_PUBLIC_KEY = "pk_test_14a804023a3e14fae12013b86bbf6421f0c73828"; 
const CURRENCY = "GHS";
const FREE_DELIVERY_OVER = 1500;
const DELIVERY_FEE = 30;

/* DATA */
const products = [
  { id: 1, name: "Arc Wireless Earbuds", price: 480, cat: "Audio", tag: "New", img: "images/products/arc-earbuds.jpg",
    desc: "Compact wireless earbuds with clear sound, noise reduction and a pocket-sized charging case.",
    specs: ["Bluetooth 5.3", "Up to 24 hours with case", "USB-C charging"] },
  { id: 2, name: "Tide Bluetooth Speaker", price: 390, cat: "Audio", img: "images/products/tide-speaker.jpg",
    desc: "A portable speaker with deep bass and a water-resistant body, made for home and travel.",
    specs: ["12-hour playtime", "Water resistant", "Built-in microphone"] },
  { id: 3, name: "Halo Wireless Charger", price: 220, cat: "Power", tag: "Popular", img: "images/products/halo-charger.jpg",
    desc: "A slim charging pad with a soft-touch finish that keeps your desk tidy.",
    specs: ["15W fast charging", "Non-slip surface", "Works through thin cases"] },
  { id: 4, name: "Slate Power Bank", price: 280, cat: "Power", img: "images/products/slate-powerbank.jpg",
    desc: "High-capacity power bank in a brushed metal shell with dual output ports.",
    specs: ["20,000 mAh", "Dual USB output", "Fast charging"] },
  { id: 5, name: "Form Mechanical Keyboard", price: 560, cat: "Desk", tag: "New", img: "images/products/form-keyboard.jpg",
    desc: "A compact keyboard with a satisfying tactile feel and soft backlighting.",
    specs: ["Tactile switches", "Wireless and wired", "Backlit keys"] },
  { id: 6, name: "Pebble Wireless Mouse", price: 180, cat: "Desk", img: "images/products/pebble-mouse.jpg",
    desc: "A quiet, ergonomic mouse with adjustable sensitivity and long battery life.",
    specs: ["Silent clicks", "Adjustable DPI", "Rechargeable"] },
  { id: 7, name: "Loom Desk Mat", price: 150, cat: "Desk", img: "images/products/loom-deskmat.jpg",
    desc: "A large felt desk mat that protects your surface and brings the setup together.",
    specs: ["80 x 40 cm", "Non-slip base", "Water resistant top"] },
  { id: 8, name: "Mono Laptop Sleeve", price: 320, cat: "Carry", tag: "Popular", img: "images/products/mono-sleeve.jpg",
    desc: "A protective sleeve with a soft lining and a clean, minimal exterior.",
    specs: ["Fits up to 15 inch", "Padded lining", "Magnetic closure"] },
  { id: 9, name: "Orbit Cable Organiser", price: 90, cat: "Carry", img: "images/products/orbit-organiser.jpg",
    desc: "A small zip pouch that keeps chargers, cables and adapters in one place.",
    specs: ["Zip closure", "Elastic dividers", "Fits in any bag"] },
  { id: 10, name: "Void Travel Backpack", price: 640, cat: "Carry", img: "images/products/void-backpack.jpg",
    desc: "A structured everyday backpack with a padded laptop compartment and hidden pockets.",
    specs: ["22 litre capacity", "Padded laptop pocket", "Water-resistant fabric"] }
];

/* STATE */
let cart = [];
try { cart = JSON.parse(localStorage.getItem("nova_cart")) || []; } catch (e) { cart = []; }
let category = "all";

/* HELPERS */
const $ = id => document.getElementById(id);
const money = n => "GH₵" + n.toLocaleString();
const getProduct = id => products.find(p => p.id === id);
const imgSlot = (p, ratio) =>
  `<div class="ph" style="aspect-ratio:${ratio}"><img src="${p.img}" alt="${p.name}" onerror="this.remove()"></div>`;

function toast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2200);
}

function showView(name) {
  $("storeView").hidden = name !== "store";
  $("checkoutView").hidden = name !== "checkout";
  $("successView").hidden = name !== "success";
  window.scrollTo(0, 0);
}

/* PRODUCTS */
function renderProducts() {
  const list = products.filter(p => category === "all" || p.cat === category);
  $("products").innerHTML = list.map(p => `
    <div class="card">
      <div class="thumb" onclick="openProduct(${p.id})">
        ${p.tag ? `<span class="tag">${p.tag}</span>` : ""}
        ${imgSlot(p, "4/5")}
      </div>
      <div class="card-desc">
        <span>
          <p class="cat">${p.cat}</p>
          <h4 onclick="openProduct(${p.id})">${p.name}</h4>
          <p class="price">${money(p.price)}</p>
        </span>
        <span>
          <button class="btn" onclick="addToCart(${p.id})">Add to cart</button>
        </span>
      </div>
    </div>`).join("");
}

function openProduct(id) {
  const p = getProduct(id);
  $("modalBox").innerHTML = `
    <button class="x" onclick="closeModal()" aria-label="Close"><svg class="i"><use href="#i-close"/></svg></button>
    ${imgSlot(p, "1/1")}
    <div class="body">
      <p class="eyebrow">${p.cat}</p>
      <h3>${p.name}</h3>
      <p>${p.desc}</p>
      <ul>${p.specs.map(s => `<li>${s}</li>`).join("")}</ul>
      <p class="price" style="color:var(--ink);font-size:1.3rem">${money(p.price)}</p>
      <button class="btn full" onclick="addToCart(${p.id}); closeModal()">Add to cart</button>
    </div>`;
  $("modal").classList.add("show");
}
function closeModal() { $("modal").classList.remove("show"); }

/* CART */
function saveCart() { try { localStorage.setItem("nova_cart", JSON.stringify(cart)); } catch (e) {} }

function addToCart(id) {
  const item = cart.find(i => i.id === id);
  if (item) item.qty++; else cart.push({ id, qty: 1 });
  updateCart();
  toast(getProduct(id).name + " added to cart");
}

function changeQty(id, change) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += change;
  if (item.qty <= 0) return removeItem(id);
  updateCart();
}

function removeItem(id) {
  cart = cart.filter(i => i.id !== id);
  updateCart();
}

const getSubtotal = () => cart.reduce((s, i) => s + getProduct(i.id).price * i.qty, 0);
const getShipping = subtotal => (!cart.length || subtotal >= FREE_DELIVERY_OVER) ? 0 : DELIVERY_FEE;

function updateCart() {
  saveCart();
  $("cartCount").textContent = cart.reduce((s, i) => s + i.qty, 0);

  $("cartItems").innerHTML = cart.length ? cart.map(i => {
    const p = getProduct(i.id);
    return `
      <div class="item">
        ${imgSlot(p, "1/1")}
        <div class="info">
          <div>${p.name}</div>
          <small>${money(p.price)}</small>
          <div class="qty">
            <button onclick="changeQty(${p.id}, -1)" aria-label="Decrease"><svg class="i"><use href="#i-minus"/></svg></button>
            <span>${i.qty}</span>
            <button onclick="changeQty(${p.id}, 1)" aria-label="Increase"><svg class="i"><use href="#i-plus"/></svg></button>
          </div>
        </div>
        <button class="remove" onclick="removeItem(${p.id})" aria-label="Remove"><svg class="i"><use href="#i-trash"/></svg></button>
      </div>`;
  }).join("") : `<p class="empty">Your cart is empty.</p>`;

  $("subtotal").textContent = money(getSubtotal());
  if (!$("checkoutView").hidden) renderCheckoutSummary();
}

function openCart() { $("cart").classList.add("open"); $("overlay").classList.add("show"); }
function closeCart() { $("cart").classList.remove("open"); $("overlay").classList.remove("show"); }

/* CHECKOUT */
function renderCheckoutSummary() {
  if (!cart.length) { showView("store"); return; }
  const subtotal = getSubtotal();
  const shipping = getShipping(subtotal);
  $("checkoutItems").innerHTML = cart.map(i => {
    const p = getProduct(i.id);
    return `<div class="co-item"><span>${p.name} x ${i.qty}</span><span>${money(p.price * i.qty)}</span></div>`;
  }).join("");
  $("coSubtotal").textContent = money(subtotal);
  $("coShipping").textContent = shipping ? money(shipping) : "Free";
  $("coTotal").textContent = money(subtotal + shipping);
}

function goCheckout() {
  if (!cart.length) return toast("Your cart is empty");
  closeCart();
  showView("checkout");
  renderCheckoutSummary();
}

function validateForm(form) {
  let ok = true;
  form.querySelectorAll("input").forEach(el => {
    const valid = el.checkValidity();
    el.classList.toggle("invalid", !valid);
    if (!valid) ok = false;
  });
  if (!ok) {
    form.querySelector(".invalid").focus();
    toast("Please fix the highlighted fields");
  }
  return ok;
}

function buildOrder(form) {
  const data = Object.fromEntries(new FormData(form));
  const subtotal = getSubtotal();
  const shipping = getShipping(subtotal);
  return {
    ref: "NV" + Date.now(),
    customer: data,
    items: cart.map(i => ({ name: getProduct(i.id).name, qty: i.qty, price: getProduct(i.id).price })),
    subtotal, shipping, total: subtotal + shipping
  };
}

/* PAYSTACK */
function payWithPaystack(order) {

  const btn = $("payBtn");
  btn.disabled = true;
  btn.textContent = "Opening Paystack...";
  const reset = () => { btn.disabled = false; btn.textContent = "Pay with Paystack"; };

  const popup = new PaystackPop();
  popup.newTransaction({
    key: PAYSTACK_PUBLIC_KEY,
    email: order.customer.email,
    amount: Math.round(order.total * 100),  // pesewas
    currency: CURRENCY,
    metadata: {
      custom_fields: [
        { display_name: "Customer", variable_name: "customer", value: order.customer.name },
        { display_name: "Phone", variable_name: "phone", value: order.customer.phone }
      ]
    },
    onLoad: reset,
    onSuccess: transaction => { reset(); onPaymentSuccess(order, transaction.reference); },
    onCancel: () => { reset(); toast("Payment cancelled"); },
    onError: error => { reset(); toast(error.message || "Payment failed. Please try again."); }
  });
}

function onPaymentSuccess(order, reference) {
  $("sEmail").textContent = order.customer.email;
  $("sRef").textContent = reference;
  $("sItems").innerHTML = order.items.map(i =>
    `<div class="co-item"><span>${i.name} x ${i.qty}</span><span>${money(i.price * i.qty)}</span></div>`).join("");
  $("sTotal").textContent = money(order.total);
  cart = [];
  updateCart();
  $("checkoutForm").reset();
  showView("success");
}

/* EVENTS */
$("cartBtn").onclick = openCart;
$("closeCart").onclick = closeCart;
$("overlay").onclick = closeCart;
$("goCheckout").onclick = goCheckout;
$("backToShop").onclick = () => showView("store");
$("newOrder").onclick = () => showView("store");
$("logo").onclick = e => { e.preventDefault(); showView("store"); };
$("modal").onclick = e => { if (e.target.id === "modal") closeModal(); };

$("menuBtn").onclick = () => $("nav").classList.toggle("open");
$("nav").onclick = e => { if (e.target.tagName === "A") $("nav").classList.remove("open"); };

function setCategory(cat) {
  category = cat;
  document.querySelectorAll("#filters button").forEach(b =>
    b.classList.toggle("active", b.dataset.cat === cat));
  renderProducts();
}
$("filters").onclick = e => { if (e.target.tagName === "BUTTON") setCategory(e.target.dataset.cat); };
document.querySelectorAll(".tile").forEach(t => t.addEventListener("click", () => setCategory(t.dataset.cat)));

$("newsForm").onsubmit = e => { e.preventDefault(); e.target.reset(); toast("Thank you for subscribing"); };

$("checkoutForm").onsubmit = e => {
  e.preventDefault();
  if (!cart.length) return toast("Your cart is empty");
  if (!validateForm(e.target)) return;
  payWithPaystack(buildOrder(e.target));
};

/* INIT */
renderProducts();
updateCart();
