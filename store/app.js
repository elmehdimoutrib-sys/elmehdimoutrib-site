/* ASSER SPORT — store logic */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const dh = n => `${Number(n).toLocaleString("fr-FR")} DH`;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* Line icons used as placeholders until real photos are added */
  const ICONS = {
    shirt: '<path d="M8 3 3 6l2 5 2-1v11h10V10l2 1 2-5-5-3a4 4 0 0 1-8 0z"/>',
    jersey: '<path d="M8 3 3 6l2 5 2-1v11h10V10l2 1 2-5-5-3a4 4 0 0 1-8 0z"/><path d="M10 12h4M12 10v6"/>',
    bra: '<path d="M6 4v5a6 6 0 0 0 6 6 6 6 0 0 0 6-6V4"/><path d="M6 9c2 0 4 1 6 4 2-3 4-4 6-4"/><path d="M6 15v5h12v-5"/>',
    kid: '<circle cx="12" cy="5" r="2.5"/><path d="M8 21v-6l-2-1 1-5h10l1 5-2 1v6"/><path d="M12 15v6"/>',
    shoe: '<path d="M2 16c0-3 .5-6 2-8l4 2c2 1 3 0 4-1l1 2c1 2 3 3 6 3.5 2 .4 3 1.5 3 3V19H2z"/><path d="M2 16h20M8 13l1.5-1.5M10.5 14l1.5-1.5"/>',
    ball: '<circle cx="12" cy="12" r="9"/><path d="m12 7 4 3-1.5 5h-5L8 10z"/><path d="M12 3v4M16 10l4.5-1.5M14.5 15l2.5 4M9.5 15 7 19M8 10 3.5 8.5"/>',
    bag: '<rect x="3" y="8" width="18" height="12" rx="3"/><path d="M8 8V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
    heart: '<path d="M12 21s-7.5-4.6-9.5-9.3C1.2 8.4 3.3 5 6.7 5c2 0 3.6 1.1 4.3 2.6h2C13.7 6.1 15.3 5 17.3 5c3.4 0 5.5 3.4 4.2 6.7C19.5 16.4 12 21 12 21z"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>'
  };
  const icon = (name, extra = "") => `<svg viewBox="0 0 24 24" ${extra}>${ICONS[name] || ICONS.shirt}</svg>`;
  const catOf = id => CATEGORIES.find(c => c.id === id) || { name: id, icon: "shirt" };
  const catIcon = p => p.category === "chaussures" ? "shoe" : catOf(p.category).icon;

  const media = (p, color) => p.image
    ? `<img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy">`
    : `<div class="ph" style="--c:${color || "#1f9a52"}">${icon(catIcon(p))}</div>`;

  /* State */
  const store = {
    get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
    set: (k, v) => localStorage.setItem(k, JSON.stringify(v))
  };
  let cart = store.get("as_cart", []);
  let favs = store.get("as_favs", []);
  let filter = "all", query = "", sort = "default", onlyFavs = false;

  /* Static fills */
  $("#freeShip").textContent = STORE.freeShippingFrom;
  $("#year").textContent = new Date().getFullYear();
  $("#ctAddr").textContent = STORE.address;
  $("#ctPhone").textContent = STORE.phone; $("#ctPhone").href = `tel:${STORE.phone.replace(/\s/g, "")}`;
  $("#ctMail").textContent = STORE.email; $("#ctMail").href = `mailto:${STORE.email}`;
  const wa = (text = "") => `https://wa.me/${STORE.whatsapp}${text ? "?text=" + encodeURIComponent(text) : ""}`;
  $("#waFloat").href = wa("Salam Asser Sport 👋");
  $("#lnkWa").href = wa();
  $("#lnkIg").href = STORE.instagram; $("#lnkFb").href = STORE.facebook; $("#lnkTt").href = STORE.tiktok;
  $$(".hero-art").forEach(el => el.innerHTML = icon(el.dataset.icon));

  /* Categories */
  $("#catGrid").innerHTML = CATEGORIES.map(c => {
    const n = PRODUCTS.filter(p => p.category === c.id).length;
    return `<a href="#boutique" class="cat" data-goto="${c.id}"><div class="c-ico">${icon(c.icon)}</div><b>${esc(c.name)}</b><small>${n} produit${n > 1 ? "s" : ""}</small></a>`;
  }).join("");
  $("#footCats").innerHTML = CATEGORIES.map(c => `<li><a href="#boutique" data-goto="${c.id}">${esc(c.name)}</a></li>`).join("");
  $("#chips").innerHTML = [{ id: "all", name: "Tout" }, ...CATEGORIES, { id: "promo", name: "Promos" }]
    .map(c => `<button class="chip${c.id === "all" ? " active" : ""}" data-filter="${c.id}">${esc(c.name)}</button>`).join("");

  /* Cards */
  const card = p => {
    const promo = p.oldPrice && p.oldPrice > p.price;
    const pct = promo ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
    const badge = promo ? `<span class="badge promo">-${pct}%</span>` : p.badge ? `<span class="badge">${esc(p.badge)}</span>` : "";
    return `<article class="card" data-id="${p.id}">
      <div class="card-media" data-open>
        ${media(p, p.colors?.[0] === "#fff" ? "#1f9a52" : p.colors?.[0])}
        ${badge}
        <div class="card-actions">
          <button data-fav class="${favs.includes(p.id) ? "on" : ""}" aria-label="Favori">${icon("heart")}</button>
          <button data-open aria-label="Aperçu">${icon("eye")}</button>
        </div>
        <button class="quick-add" data-quick>+ Ajouter au panier</button>
      </div>
      <div class="card-body">
        <div class="card-cat">${esc(catOf(p.category).name)}</div>
        <h3 class="card-title" data-open>${esc(p.name)}</h3>
        <div class="price"><b>${dh(p.price)}</b>${promo ? `<s>${dh(p.oldPrice)}</s>` : ""}</div>
        <div class="swatches">${(p.colors || []).map(c => `<i style="background:${c}"></i>`).join("")}</div>
      </div>
    </article>`;
  };

  const renderFeatured = () => $("#featured").innerHTML = PRODUCTS.filter(p => p.featured).map(card).join("");

  const renderGrid = () => {
    let list = PRODUCTS.filter(p =>
      (filter === "all" || (filter === "promo" ? p.oldPrice && p.oldPrice > p.price : p.category === filter)) &&
      (!onlyFavs || favs.includes(p.id)) &&
      (!query || (p.name + " " + catOf(p.category).name).toLowerCase().includes(query))
    );
    const sorts = {
      "price-asc": (a, b) => a.price - b.price,
      "price-desc": (a, b) => b.price - a.price,
      "promo": (a, b) => (b.oldPrice ? 1 : 0) - (a.oldPrice ? 1 : 0),
      "name": (a, b) => a.name.localeCompare(b.name, "fr")
    };
    if (sorts[sort]) list = [...list].sort(sorts[sort]);
    $("#grid").innerHTML = list.map(card).join("");
    $("#empty").hidden = list.length > 0;
  };

  const setFilter = f => {
    filter = f; onlyFavs = false;
    $$(".chip").forEach(c => c.classList.toggle("active", c.dataset.filter === f));
    renderGrid();
  };

  /* Toast */
  let tt;
  const toast = msg => { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 2200); };

  /* Favorites */
  const toggleFav = id => {
    favs = favs.includes(id) ? favs.filter(x => x !== id) : [...favs, id];
    store.set("as_favs", favs);
    $("#favCount").textContent = favs.length;
    $$(`.card[data-id="${id}"] [data-fav]`).forEach(b => b.classList.toggle("on", favs.includes(id)));
    toast(favs.includes(id) ? "Ajouté aux favoris ❤" : "Retiré des favoris");
    if (onlyFavs) renderGrid();
  };

  /* Cart */
  const keyOf = (id, size, color) => `${id}|${size || ""}|${color || ""}`;
  const addToCart = (id, size, color, qty = 1) => {
    const k = keyOf(id, size, color);
    const line = cart.find(l => l.k === k);
    line ? line.qty += qty : cart.push({ k, id, size, color, qty });
    saveCart(); toast("Ajouté au panier ✓");
  };
  const saveCart = () => { store.set("as_cart", cart); renderCart(); };
  const cartTotal = () => cart.reduce((s, l) => s + (PRODUCTS.find(p => p.id === l.id)?.price || 0) * l.qty, 0);

  const renderCart = () => {
    cart = cart.filter(l => PRODUCTS.some(p => p.id === l.id));
    $("#cartCount").textContent = cart.reduce((s, l) => s + l.qty, 0);
    const total = cartTotal();
    $("#cartTotal").textContent = dh(total);
    const left = STORE.freeShippingFrom - total;
    $("#shipProgress").innerHTML = (left > 0
      ? `Plus que <b>${dh(left)}</b> pour la livraison gratuite`
      : `🎉 Livraison gratuite !`) + `<div class="bar"><i style="width:${Math.min(100, total / STORE.freeShippingFrom * 100)}%"></i></div>`;
    $("#cartItems").innerHTML = cart.length ? cart.map(l => {
      const p = PRODUCTS.find(x => x.id === l.id);
      return `<div class="c-item" data-k="${esc(l.k)}">
        <div class="c-thumb">${media(p, l.color === "#fff" ? null : l.color)}</div>
        <div><b>${esc(p.name)}</b><small>${[l.size && "Taille " + l.size].filter(Boolean).join(" · ")}${l.color ? ` <i style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${l.color};border:1px solid #ccc"></i>` : ""}</small>
          <div><div class="qty"><button data-q="-1">−</button><span>${l.qty}</span><button data-q="1">+</button></div></div>
        </div>
        <div class="c-price">${dh(p.price * l.qty)}<br><button class="rm" data-rm>Retirer</button></div>
      </div>`;
    }).join("") : `<div class="drawer-empty">Ton panier est vide 🛒</div>`;
    $(".drawer-foot").style.display = cart.length ? "" : "none";
  };

  /* Panels */
  const overlay = $("#overlay");
  const closeAll = () => { $$(".modal,.drawer,.nav,#overlay").forEach(e => e.classList.remove("show")); document.body.style.overflow = ""; };
  const openPanel = el => { closeAll(); el.classList.add("show"); overlay.classList.add("show"); document.body.style.overflow = "hidden"; };
  overlay.addEventListener("click", closeAll);
  document.addEventListener("keydown", e => e.key === "Escape" && closeAll());

  /* Product modal */
  const openProduct = id => {
    const p = PRODUCTS.find(x => x.id === id);
    let size = p.sizes?.[0] || "", color = p.colors?.[0] || "", qty = 1;
    const promo = p.oldPrice && p.oldPrice > p.price;
    const m = $("#modal");
    m.innerHTML = `
      <div class="m-media">${media(p, p.colors?.[0] === "#fff" ? null : p.colors?.[0])}</div>
      <div class="m-body">
        <button class="icon-btn m-close" data-close aria-label="Fermer">${icon("close")}</button>
        <div class="card-cat">${esc(catOf(p.category).name)}</div>
        <h3>${esc(p.name)}</h3>
        <div class="price"><b>${dh(p.price)}</b>${promo ? `<s>${dh(p.oldPrice)}</s>` : ""}</div>
        ${p.sizes?.length ? `<div class="opt-label">Taille</div><div class="sizes">${p.sizes.map((s, i) => `<button class="${i ? "" : "sel"}" data-size="${esc(s)}">${esc(s)}</button>`).join("")}</div>` : ""}
        ${p.colors?.length > 1 ? `<div class="opt-label">Couleur</div><div class="colors">${p.colors.map((c, i) => `<button class="${i ? "" : "sel"}" data-color="${c}" style="background:${c}" aria-label="Couleur"></button>`).join("")}</div>` : ""}
        <div class="opt-label">Quantité</div>
        <div class="qty"><button data-mq="-1">−</button><span id="mQty">1</span><button data-mq="1">+</button></div>
        <div class="m-actions">
          <button class="btn btn-primary" data-madd>Ajouter au panier</button>
          <a class="btn btn-wa" data-mwa target="_blank" rel="noopener">Commander sur WhatsApp</a>
        </div>
      </div>`;
    const updWa = () => m.querySelector("[data-mwa]").href = wa(
      `Salam, je veux commander :\n• ${p.name}${size ? " — Taille " + size : ""} × ${qty}\nPrix : ${dh(p.price * qty)}`);
    updWa();
    m.onclick = e => {
      const t = e.target.closest("button,a"); if (!t) return;
      if (t.dataset.size) { size = t.dataset.size; $$("[data-size]", m).forEach(b => b.classList.toggle("sel", b === t)); }
      if (t.dataset.color) { color = t.dataset.color; $$("[data-color]", m).forEach(b => b.classList.toggle("sel", b === t)); }
      if (t.dataset.mq) { qty = Math.max(1, qty + +t.dataset.mq); $("#mQty").textContent = qty; }
      if (t.hasAttribute("data-madd")) { addToCart(p.id, size, color, qty); closeAll(); }
      if (t.hasAttribute("data-close")) closeAll();
      updWa();
    };
    openPanel(m);
  };

  /* Global clicks */
  document.addEventListener("click", e => {
    const goto = e.target.closest("[data-goto]");
    if (goto) { setFilter(goto.dataset.goto); closeAll(); }

    const c = e.target.closest(".card");
    if (c) {
      const id = +c.dataset.id;
      if (e.target.closest("[data-fav]")) return toggleFav(id);
      if (e.target.closest("[data-quick]")) {
        const p = PRODUCTS.find(x => x.id === id);
        return p.sizes?.length > 1 ? openProduct(id) : addToCart(id, p.sizes?.[0], p.colors?.[0]);
      }
      if (e.target.closest("[data-open]")) return openProduct(id);
    }

    const chip = e.target.closest("[data-filter]");
    if (chip) setFilter(chip.dataset.filter);

    const item = e.target.closest(".c-item");
    if (item) {
      const l = cart.find(x => x.k === item.dataset.k);
      const q = e.target.closest("[data-q]");
      if (q) { l.qty += +q.dataset.q; if (l.qty < 1) cart = cart.filter(x => x !== l); saveCart(); }
      if (e.target.closest("[data-rm]")) { cart = cart.filter(x => x !== l); saveCart(); }
    }
    if (e.target.closest(".drawer [data-close]")) closeAll();
  });

  $("#cartBtn").onclick = () => openPanel($("#drawer"));
  $("#burger").onclick = () => openPanel($("#nav"));
  $$("#nav a").forEach(a => a.addEventListener("click", closeAll));
  $("#favBtn").onclick = () => {
    if (!favs.length) return toast("Aucun favori pour l'instant");
    filter = "all"; onlyFavs = true;
    $$(".chip").forEach(c => c.classList.remove("active"));
    renderGrid(); $("#boutique").scrollIntoView();
  };
  $("#searchBtn").onclick = () => { $("#searchBar").classList.toggle("open"); $("#searchInput").focus(); };
  $("#searchInput").addEventListener("input", e => {
    query = e.target.value.trim().toLowerCase(); renderGrid();
    if (query) $("#boutique").scrollIntoView({ behavior: "smooth" });
  });
  $("#sort").onchange = e => { sort = e.target.value; renderGrid(); };
  $("#showPromos").onclick = () => { setFilter("promo"); $("#boutique").scrollIntoView({ behavior: "smooth" }); };

  /* Order via WhatsApp */
  $("#orderForm").addEventListener("submit", e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    const lines = cart.map(l => {
      const p = PRODUCTS.find(x => x.id === l.id);
      return `• ${p.name}${l.size ? " — Taille " + l.size : ""} × ${l.qty} = ${dh(p.price * l.qty)}`;
    });
    const msg = `🛒 Nouvelle commande Asser Sport\n\n${lines.join("\n")}\n\nTotal : ${dh(cartTotal())}\n\n👤 ${f.name}\n📞 ${f.phone}\n📍 ${f.city}${f.address ? ", " + f.address : ""}`;
    window.open(wa(msg), "_blank");
  });

  $("#newsForm").addEventListener("submit", e => { e.preventDefault(); e.target.reset(); toast("Merci ! Tu es inscrit ✓"); });

  /* Featured slider buttons */
  $$("[data-slide]").forEach(b => b.onclick = () => {
    const s = $("#featured"); s.scrollBy({ left: +b.dataset.slide * (s.clientWidth / 2), behavior: "smooth" });
  });

  /* Hero slider */
  const slides = $$(".hero-slide");
  let cur = 0, timer;
  $("#heroDots").innerHTML = slides.map((_, i) => `<button class="${i ? "" : "active"}" aria-label="Slide ${i + 1}"></button>`).join("");
  const dots = $$("#heroDots button");
  const go = i => {
    slides[cur].classList.remove("active"); dots[cur].classList.remove("active");
    cur = (i + slides.length) % slides.length;
    slides[cur].classList.add("active"); dots[cur].classList.add("active");
    clearInterval(timer); timer = setInterval(() => go(cur + 1), 6000);
  };
  dots.forEach((d, i) => d.onclick = () => go(i));
  go(0);

  /* Countdown: to the end of the current week (Sunday 23:59) */
  const end = new Date(); end.setDate(end.getDate() + ((7 - end.getDay()) % 7)); end.setHours(23, 59, 59, 0);
  const pad = n => String(n).padStart(2, "0");
  const tick = () => {
    let s = Math.max(0, Math.floor((end - Date.now()) / 1000));
    $("#cdD").textContent = pad(Math.floor(s / 86400)); s %= 86400;
    $("#cdH").textContent = pad(Math.floor(s / 3600)); s %= 3600;
    $("#cdM").textContent = pad(Math.floor(s / 60));
    $("#cdS").textContent = pad(s % 60);
  };
  tick(); setInterval(tick, 1000);

  /* Header shadow */
  addEventListener("scroll", () => $("#header").classList.toggle("scrolled", scrollY > 10), { passive: true });

  $("#favCount").textContent = favs.length;
  renderFeatured(); renderGrid(); renderCart();
})();
