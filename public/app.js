// RAK Trading Co. – frontend (vanilla JS single-page app, talks to the Express API)
const $ = s => document.querySelector(s);
const app = $('#app');
const rupee = n => '₹' + Number(n).toLocaleString('en-IN');
const img = name => `/images/${name}.jpg`;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let INFO = null;

async function api(url, opts = {}) {
  const res = await fetch(url, { headers: { 'Content-Type': 'application/json' }, ...opts });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Something went wrong. Please call 099897 95786.');
  return data;
}
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2200); }

// ---------- cart (saved in the browser) ----------
const cart = {
  get() { try { return JSON.parse(localStorage.getItem('rak-cart')) || []; } catch { return []; } },
  save(items) { localStorage.setItem('rak-cart', JSON.stringify(items)); updateCount(); },
  add(p, qty = 1) { const c = this.get(); const f = c.find(i => i.id === p.id); f ? f.qty += qty : c.push({ id: p.id, name: p.name, price: p.price, unit: p.unit, image: p.image, qty }); this.save(c); toast(`Added ${p.name} to cart`); },
  set(id, qty) { this.save(this.get().map(i => i.id === id ? { ...i, qty: Math.max(1, qty) } : i)); },
  remove(id) { this.save(this.get().filter(i => i.id !== id)); },
  clear() { this.save([]); }
};
function updateCount() { $('#cart-count').textContent = cart.get().reduce((s, i) => s + i.qty, 0); }

const productCard = p => `<article class="card">
  <a href="#/product/${p.id}"><img src="${img(p.image)}" alt="${esc(p.name)}" loading="lazy"></a>
  <div class="body"><span class="brand-tag">${esc(p.brand)}</span>
  <a class="title" href="#/product/${p.id}">${esc(p.name)}</a>
  <div class="price">${rupee(p.price)} <small>per ${esc(p.unit)}</small></div>
  <button class="btn small" data-add="${p.id}">Add to cart</button></div></article>`;
let PRODUCT_CACHE = {};
function bindAdd(list) { list.forEach(p => PRODUCT_CACHE[p.id] = p); }
document.addEventListener('click', e => { const b = e.target.closest('[data-add]'); if (b) cart.add(PRODUCT_CACHE[b.dataset.add]); });
const reviewCard = r => `<div class="review"><div class="stars" aria-label="5 stars">★★★★★</div>
  <p>${esc(r.text)}</p><div class="who">${esc(r.name)}</div><div class="meta">${r.badge ? esc(r.badge) + ', ' : ''}${esc(r.when)}</div>
  ${r.reply ? `<div class="reply"><b>Reply from the owner:</b> ${esc(r.reply)}</div>` : ''}</div>`;

// ---------- pages ----------
async function home() {
  const products = await api('/api/products'); bindAdd(products);
  const b = INFO.business;
  const featured = ['gyproc-gypboard-plain', 'gyproc-xpert-plus', 'makita-m0600b', 'powerbilt-cid21', 'fevicol-sr998', 'ironking-dh6-810', 'gi-ceiling-channel', 'pop-cornice-border'].map(id => products.find(p => p.id === id));
  app.innerHTML = `
  <section class="hero"><div class="wrap">
    <div><h1>Gypsum, ceiling and power tools under one shutter</h1>
      <p class="lead">Gyproc boards, POP, GI channels, Fevicol and branded power tools in Jubilee Hills, Hyderabad. Fair prices and immediate delivery to your site.</p>
      <div class="actions"><a class="btn" href="#/products">Browse products</a><a class="btn alt" href="tel:+${b.phoneIntl}">Call ${b.phone}</a></div>
      <div class="facts"><div><b><span class="stars">★</span> ${b.rating.toFixed(1)}</b>${b.reviewCount} Google reviews</div><div><b>7 AM</b>Opening time</div><div><b>Same day</b>Site delivery</div></div>
    </div>
    <div class="hero-img"><img src="${img('board-stack')}" alt="Stacks of Gyproc gypsum boards at RAK Trading Co."></div>
  </div></section>
  <div class="stripe" aria-hidden="true"></div>
  <section><div class="wrap"><h2>What we stock</h2><div class="cats">
    ${INFO.categories.map(c => `<a class="cat" href="#/products?category=${c.id}"><img src="${img(c.image)}" alt=""><div><h3>${esc(c.name)}</h3><p>${esc(c.blurb)}</p></div></a>`).join('')}
  </div></div></section>
  <section style="background:#fff"><div class="wrap"><div class="split"><h2>Popular with contractors</h2><a href="#/products">See all products</a></div>
    <div class="grid">${featured.map(productCard).join('')}</div></div></section>
  <section><div class="wrap"><div class="split"><div><h2>What customers say</h2><p class="muted"><span class="stars">★★★★★</span> ${b.rating.toFixed(1)} from ${b.reviewCount} reviews on Google</p></div></div>
    <div class="reviews">${b.reviews.slice(0, 6).map(reviewCard).join('')}</div></div></section>
  <section style="background:#fff"><div class="wrap"><h2>Inside the shop</h2>
    <div class="gallery">${b.gallery.map(g => `<img src="${img(g)}" alt="RAK Trading Co. shop: ${g.replace(/-/g, ' ')}" loading="lazy">`).join('')}</div></div></section>
  <section><div class="wrap contact"><div><h2>Visit us in Jubilee Hills</h2><p>${esc(b.address)}</p><p>${esc(b.hours)}</p>
    <a class="btn" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.mapQuery)}" target="_blank" rel="noopener">Get directions</a></div>
    <iframe title="Map to RAK Trading Co." loading="lazy" src="https://maps.google.com/maps?q=${encodeURIComponent(b.mapQuery)}&output=embed"></iframe></div></section>`;
}

async function productsPage(params) {
  const category = params.get('category') || '', q = params.get('q') || '';
  const list = await api(`/api/products?category=${encodeURIComponent(category)}&q=${encodeURIComponent(q)}`); bindAdd(list);
  const cat = INFO.categories.find(c => c.id === category);
  app.innerHTML = `<section><div class="wrap">
    <h1>${cat ? esc(cat.name) : 'All products'}</h1>
    <div class="toolbar">
      <a class="chip ${!category ? 'on' : ''}" href="#/products">All</a>
      ${INFO.categories.map(c => `<a class="chip ${c.id === category ? 'on' : ''}" href="#/products?category=${c.id}">${esc(c.name)}</a>`).join('')}
    </div>
    <form id="search" class="toolbar"><input class="search" name="q" type="search" placeholder="Search Gyproc, Makita, Fevicol…" value="${esc(q)}" aria-label="Search products"><button class="btn small">Search</button></form>
    ${list.length ? `<div class="grid">${list.map(productCard).join('')}</div>` : `<p>No products match “${esc(q)}”. Try another word, or <a href="#/contact">ask us</a>: we stock more than we list.</p>`}
  </div></section>`;
  $('#search').onsubmit = e => { e.preventDefault(); const v = e.target.q.value.trim(); location.hash = `#/products?${category ? 'category=' + category + '&' : ''}q=${encodeURIComponent(v)}`; };
}

async function productPage(id) {
  const p = await api('/api/products/' + encodeURIComponent(id)); bindAdd([p, ...p.related]);
  const cat = INFO.categories.find(c => c.id === p.category);
  document.title = `${p.name} | RAK Trading Co.`;
  app.innerHTML = `<section><div class="wrap">
    <p><a href="#/products?category=${p.category}">${esc(cat.name)}</a></p>
    <div class="product"><img src="${img(p.image)}" alt="${esc(p.name)}">
      <div><span class="brand-tag">${esc(p.brand)}</span><h1 style="font-size:clamp(2rem,4vw,3rem)">${esc(p.name)}</h1>
      <div class="price">${rupee(p.price)} <small>per ${esc(p.unit)}, incl. taxes</small></div>
      <p>${esc(p.desc)}</p>
      <table class="specs">${Object.entries(p.specs).map(([k, v]) => `<tr><td>${esc(k)}</td><td>${esc(v)}</td></tr>`).join('')}</table>
      <p>${p.inStock ? '✔ In stock at Jubilee Hills' : 'Out of stock: call to check'}</p>
      <div class="qty"><button data-d="-1" aria-label="Decrease quantity">−</button><input id="qty" type="number" min="1" value="1" aria-label="Quantity"><button data-d="1" aria-label="Increase quantity">+</button></div>
      <div class="actions" style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" id="add">Add to cart</button><button class="btn alt" id="buy">Buy now</button></div>
      <p class="muted">Buying in bulk? <a href="https://wa.me/${INFO.business.phoneIntl}?text=${encodeURIComponent('Hi, I need a bulk price for ' + p.name)}" target="_blank" rel="noopener">Ask for a bulk price on WhatsApp</a></p></div></div>
    ${p.related.length ? `<h2 style="margin-top:48px">More in ${esc(cat.name)}</h2><div class="grid">${p.related.map(productCard).join('')}</div>` : ''}
  </div></section>`;
  const qty = $('#qty');
  app.querySelectorAll('[data-d]').forEach(b => b.onclick = () => qty.value = Math.max(1, (+qty.value || 1) + +b.dataset.d));
  $('#add').onclick = () => cart.add(p, Math.max(1, +qty.value || 1));
  $('#buy').onclick = () => { cart.add(p, Math.max(1, +qty.value || 1)); location.hash = '#/checkout'; };
}

function checkoutPage() {
  const items = cart.get();
  if (!items.length) { app.innerHTML = `<section><div class="wrap center"><h1>Your cart is empty</h1><p>Add boards, tools or adhesives to place an order.</p><a class="btn" href="#/products">Browse products</a></div></section>`; return; }
  const saved = JSON.parse(localStorage.getItem('rak-customer') || '{}');
  app.innerHTML = `<section><div class="wrap"><h1>Checkout</h1><div class="checkout">
    <form id="co" class="panel" novalidate>
      <h3>Delivery or pickup</h3>
      <div class="opts"><label><input type="radio" name="delivery" value="delivery" checked>Deliver to my site</label><label><input type="radio" name="delivery" value="pickup">Pick up from shop</label></div>
      <label>Full name<input name="name" autocomplete="name" required value="${esc(saved.name)}"></label>
      <label>Mobile number<input name="phone" type="tel" inputmode="numeric" autocomplete="tel" required placeholder="10-digit number" value="${esc(saved.phone)}"></label>
      <div id="addr"><label>Delivery address<textarea name="address" rows="3" autocomplete="street-address">${esc(saved.address)}</textarea></label>
      <label>Pincode<input name="pincode" inputmode="numeric" maxlength="6" autocomplete="postal-code" value="${esc(saved.pincode)}"></label></div>
      <label>Email (optional)<input name="email" type="email" autocomplete="email" value="${esc(saved.email)}"></label>
      <label>Notes for the shop (optional)<textarea name="notes" rows="2" placeholder="Floor, site contact, preferred time"></textarea></label>
      <h3>Payment</h3>
      <div class="opts"><label><input type="radio" name="payment" value="cod" checked>Cash / UPI on delivery</label><label><input type="radio" name="payment" value="store">Pay at store</label></div>
      <p class="err" id="err"></p><button class="btn" id="place" style="width:100%">Place order</button>
    </form>
    <div class="panel"><h3>Your order</h3><div id="lines"></div><div id="sums"></div></div>
  </div></div></section>`;
  const form = $('#co');
  const render = () => {
    const c = cart.get(); if (!c.length) return checkoutPage();
    $('#lines').innerHTML = c.map(i => `<div class="line"><img src="${img(i.image)}" alt=""><div><div>${esc(i.name)}</div>
      <div class="qty"><button type="button" data-q="${i.id}" data-d="-1" aria-label="Decrease">−</button><input value="${i.qty}" data-set="${i.id}" type="number" min="1" aria-label="Quantity"><button type="button" data-q="${i.id}" data-d="1" aria-label="Increase">+</button></div>
      <button class="rm" data-rm="${i.id}">Remove</button></div><b>${rupee(i.price * i.qty)}</b></div>`).join('');
    const sub = c.reduce((s, i) => s + i.price * i.qty, 0);
    const pickup = form.delivery.value === 'pickup';
    const fee = pickup || sub >= 5000 ? 0 : 150;
    $('#sums').innerHTML = `<div class="sum"><span>Subtotal</span><span>${rupee(sub)}</span></div>
      <div class="sum"><span>Delivery</span><span>${fee ? rupee(fee) : 'Free'}</span></div>
      ${!pickup && sub < 5000 ? `<p class="muted" style="font-size:.85rem">Free delivery on orders above ₹5,000</p>` : ''}
      <div class="sum total"><span>Total</span><span>${rupee(sub + fee)}</span></div>`;
    $('#addr').hidden = pickup;
  };
  render();
  $('#lines').onclick = e => {
    const q = e.target.closest('[data-q]'), rm = e.target.closest('[data-rm]');
    if (q) { const i = cart.get().find(x => x.id === q.dataset.q); cart.set(i.id, i.qty + +q.dataset.d); render(); }
    if (rm) { cart.remove(rm.dataset.rm); render(); }
  };
  $('#lines').onchange = e => { if (e.target.dataset.set) { cart.set(e.target.dataset.set, +e.target.value || 1); render(); } };
  form.onchange = e => { if (e.target.name === 'delivery') render(); };
  form.onsubmit = async e => {
    e.preventDefault(); const btn = $('#place'); btn.disabled = true; $('#err').textContent = '';
    const f = Object.fromEntries(new FormData(form));
    const customer = { name: f.name, phone: f.phone, address: f.address, pincode: f.pincode, email: f.email, notes: f.notes };
    try {
      const order = await api('/api/orders', { method: 'POST', body: JSON.stringify({ items: cart.get().map(i => ({ id: i.id, qty: i.qty })), customer, delivery: f.delivery, payment: f.payment }) });
      localStorage.setItem('rak-customer', JSON.stringify({ ...customer, notes: '' }));
      localStorage.setItem('rak-phone', order.customer.phone);
      cart.clear(); confirmation(order);
    } catch (err) { $('#err').textContent = err.message; btn.disabled = false; }
  };
}

function confirmation(o) {
  const msg = `New order ${o.id}\n${o.items.map(i => `${i.qty} × ${i.name}`).join('\n')}\nTotal: ${rupee(o.total)}\n${o.customer.name}, ${o.customer.phone}\n${o.delivery === 'pickup' ? 'Pickup from shop' : o.customer.address + ' ' + o.customer.pincode}`;
  app.innerHTML = `<section><div class="wrap center" style="max-width:640px"><div class="stripe" style="margin-bottom:24px;border-radius:4px"></div>
    <h1>Order placed</h1><p>Thank you, ${esc(o.customer.name)}. Your order number is <b>${o.id}</b> for <b>${rupee(o.total)}</b>.</p>
    <p>We will call you on ${o.customer.phone} to confirm ${o.delivery === 'pickup' ? 'your pickup time' : 'the delivery time'}. For a faster confirmation, send the order on WhatsApp.</p>
    <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:20px"><a class="btn" target="_blank" rel="noopener" href="https://wa.me/${INFO.business.phoneIntl}?text=${encodeURIComponent(msg)}">Send order on WhatsApp</a><a class="btn alt" href="#/orders">View my orders</a></div>
  </div></section>`;
  window.scrollTo(0, 0);
}

async function ordersPage() {
  const phone = localStorage.getItem('rak-phone') || '';
  app.innerHTML = `<section><div class="wrap" style="max-width:820px"><h1>My orders</h1>
    <form id="lookup" class="toolbar"><input class="search" name="phone" type="tel" inputmode="numeric" placeholder="Mobile number used to order" value="${esc(phone)}" aria-label="Mobile number"><button class="btn small">Show orders</button></form>
    <p class="err" id="err"></p><div id="list"></div></div></section>`;
  const load = async ph => {
    $('#err').textContent = ''; $('#list').innerHTML = '<p class="muted">Loading orders…</p>';
    try {
      const orders = await api('/api/orders?phone=' + encodeURIComponent(ph)); localStorage.setItem('rak-phone', ph.replace(/\D/g, '').slice(-10));
      $('#list').innerHTML = orders.length ? orders.map(o => `<div class="panel order"><header><b>${o.id}</b><span class="status">${esc(o.status)}</span></header>
        <p class="muted" style="margin:0 0 8px">${new Date(o.createdAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}, ${o.delivery === 'pickup' ? 'Pickup' : 'Delivery'}, ${esc(o.payment)}</p>
        ${o.items.map(i => `<div class="sum"><span>${i.qty} × ${esc(i.name)}</span><span>${rupee(i.total)}</span></div>`).join('')}
        <div class="sum total"><span>Total</span><span>${rupee(o.total)}</span></div></div>`).join('')
        : `<p>No orders found for this number. <a href="#/products">Start shopping</a>.</p>`;
    } catch (err) { $('#list').innerHTML = ''; $('#err').textContent = err.message; }
  };
  $('#lookup').onsubmit = e => { e.preventDefault(); load(e.target.phone.value); };
  if (phone) load(phone);
}

function contactPage() {
  const b = INFO.business;
  app.innerHTML = `<section><div class="wrap"><h1>Contact us</h1><div class="contact">
    <div class="info">
      <p><b>Address</b>${esc(b.address)}</p><p><b>Plus code</b>${esc(b.plusCode)}</p>
      <p><b>Phone</b><a href="tel:+${b.phoneIntl}">${b.phone}</a></p><p><b>Hours</b>${esc(b.hours)}</p>
      <p style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn" href="tel:+${b.phoneIntl}">Call now</a><a class="btn alt" href="https://wa.me/${b.phoneIntl}" target="_blank" rel="noopener">WhatsApp</a><a class="btn alt" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.mapQuery)}" target="_blank" rel="noopener">Get directions</a></p>
      <iframe title="Map to RAK Trading Co." loading="lazy" src="https://maps.google.com/maps?q=${encodeURIComponent(b.mapQuery)}&output=embed"></iframe>
    </div>
    <form id="cf" class="panel"><h3>Send us a message</h3><p class="muted">Ask for a quote, stock check or bulk price. We reply on the same day.</p>
      <label>Name<input name="name" required autocomplete="name"></label>
      <label>Mobile number<input name="phone" type="tel" inputmode="numeric" required autocomplete="tel"></label>
      <label>Message<textarea name="message" rows="5" required placeholder="e.g. 60 Gyproc plain boards + channels for a 1,200 sq ft ceiling"></textarea></label>
      <p class="err" id="err"></p><button class="btn">Send message</button></form>
  </div>
  <h2 style="margin-top:56px">Reviews <span class="stars">★★★★★</span> ${b.rating.toFixed(1)} (${b.reviewCount})</h2>
  <div class="reviews">${b.reviews.map(reviewCard).join('')}</div></div></section>`;
  $('#cf').onsubmit = async e => {
    e.preventDefault(); $('#err').textContent = '';
    try { await api('/api/contact', { method: 'POST', body: JSON.stringify(Object.fromEntries(new FormData(e.target))) }); e.target.reset(); toast('Message sent. We will call you back soon.'); }
    catch (err) { $('#err').textContent = err.message; }
  };
}

// ---------- router ----------
async function route() {
  const [path, qs] = (location.hash.slice(1) || '/').split('?');
  const params = new URLSearchParams(qs); const parts = path.split('/').filter(Boolean);
  document.querySelectorAll('.nav a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#/' + (parts[0] || '')));
  $('.nav').classList.remove('open'); document.title = 'RAK Trading Co. | Gypsum, False Ceiling & Power Tools, Hyderabad';
  try {
    if (!INFO) INFO = await api('/api/info');
    if (!parts.length) await home();
    else if (parts[0] === 'products') await productsPage(params);
    else if (parts[0] === 'product') await productPage(parts[1]);
    else if (parts[0] === 'checkout') checkoutPage();
    else if (parts[0] === 'orders') await ordersPage();
    else if (parts[0] === 'contact') contactPage();
    else app.innerHTML = `<section><div class="wrap center"><h1>Page not found</h1><a class="btn" href="#/">Go to home page</a></div></section>`;
  } catch (err) { app.innerHTML = `<section><div class="wrap center"><h1>Could not load this page</h1><p>${esc(err.message)}</p><a class="btn" href="#/">Go to home page</a></div></section>`; }
  window.scrollTo(0, 0);
}
$('.menu-btn').onclick = e => { const open = $('.nav').classList.toggle('open'); e.target.setAttribute('aria-expanded', open); };
$('#yr').textContent = new Date().getFullYear();
window.addEventListener('hashchange', route); updateCount(); route();
