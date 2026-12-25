(function () {
  "use strict";

  const fmt = (n) => n.toLocaleString("fr-FR") + " FCFA";

  /* ---------------- Hero carousel ---------------- */
  const heroSlides = PRODUCTS.slice(0, 2);
  const heroMedia = document.getElementById("heroMedia");
  const heroRef = document.getElementById("heroRef");
  const heroName = document.getElementById("heroName");
  const heroPrice = document.getElementById("heroPrice");
  const heroDots = document.getElementById("heroDots");
  let heroIndex = 0;

  function renderHero() {
    const p = heroSlides[heroIndex];
    heroMedia.innerHTML = `<img src="${p.image}" alt="${p.name}">`;
    heroRef.textContent = p.ref;
    heroName.textContent = p.name;
    heroPrice.textContent = fmt(p.price);
    [...heroDots.children].forEach((d, i) => d.classList.toggle("is-active", i === heroIndex));
  }

  heroSlides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.addEventListener("click", () => { heroIndex = i; renderHero(); });
    heroDots.appendChild(dot);
  });
  renderHero();
  setInterval(() => { heroIndex = (heroIndex + 1) % heroSlides.length; renderHero(); }, 6000);

  /* ---------------- Catalogue filters + grid ---------------- */
  const filtersEl = document.getElementById("filters");
  const gridEl = document.getElementById("catalogueGrid");
  const allColors = [...new Set(PRODUCTS.flatMap((p) => p.colors))];
  let activeFilter = "all";
  let onlyAvailable = false;

  function buildFilters() {
    const chips = [{ key: "all", label: "Tout voir" }, ...allColors.map((c) => ({ key: c, label: c }))];
    filtersEl.innerHTML = "";

    const availChip = document.createElement("button");
    availChip.className = "filter-chip";
    availChip.textContent = "Disponible maintenant";
    availChip.addEventListener("click", () => {
      onlyAvailable = !onlyAvailable;
      availChip.classList.toggle("is-active", onlyAvailable);
      renderGrid();
    });
    filtersEl.appendChild(availChip);

    chips.forEach((c) => {
      const btn = document.createElement("button");
      btn.className = "filter-chip" + (c.key === activeFilter ? " is-active" : "");
      btn.textContent = c.label;
      btn.addEventListener("click", () => {
        activeFilter = c.key;
        [...filtersEl.querySelectorAll(".filter-chip")].forEach((b) => b.classList.remove("is-active"));
        if (c.key !== "__avail__") btn.classList.add("is-active");
        renderGrid();
      });
      filtersEl.appendChild(btn);
    });
  }

  function renderGrid() {
    let items = PRODUCTS.filter((p) => activeFilter === "all" || p.colors.includes(activeFilter));
    if (onlyAvailable) items = items.filter((p) => p.status === "Disponible");

    if (!items.length) {
      gridEl.innerHTML = `<div class="catalogue-empty">Aucune pièce ne correspond à ce filtre pour le moment.</div>`;
      return;
    }

    gridEl.innerHTML = items.map((p) => `
      <button class="product-card" data-ref="${p.ref}">
        <div class="product-media">
          <span class="product-status${p.status === "Dernières pièces" ? " is-low" : ""}">${p.status}</span>
          <img src="${p.image}" alt="${p.name}" loading="lazy">
        </div>
        <div class="product-info">
          <p class="product-ref">${p.ref}</p>
          <p class="product-name">${p.name}</p>
          <p class="product-price">dès <strong>${fmt(p.price)}</strong></p>
        </div>
      </button>
    `).join("");

    [...gridEl.querySelectorAll(".product-card")].forEach((card) => {
      card.addEventListener("click", () => openModal(card.dataset.ref));
    });
  }

  buildFilters();
  renderGrid();

  /* ---------------- Services ---------------- */
  document.getElementById("servicesList").innerHTML = SERVICES.map((s) => `
    <div class="service-row">
      <h3>${s.name}</h3>
      <p>${s.description}</p>
    </div>
  `).join("");

  /* ---------------- Product modal ---------------- */
  const modal = document.getElementById("productModal");
  let currentProduct = null;
  let selectedColor = null;
  let selectedSize = null;
  let qty = 1;

  function openModal(ref) {
    currentProduct = PRODUCTS.find((p) => p.ref === ref);
    if (!currentProduct) return;
    selectedColor = currentProduct.colors[0];
    selectedSize = null;
    qty = 1;

    document.getElementById("modalImg").src = currentProduct.image;
    document.getElementById("modalImg").alt = currentProduct.name;
    document.getElementById("modalStatus").textContent = currentProduct.status;
    document.getElementById("modalRef").textContent = currentProduct.ref;
    document.getElementById("modalName").textContent = currentProduct.name;
    document.getElementById("modalPrice").textContent = "dès " + fmt(currentProduct.price);
    document.getElementById("modalDescription").textContent = currentProduct.description;
    document.getElementById("modalError").textContent = "";
    document.getElementById("qtyValue").textContent = "1";

    document.getElementById("modalColors").innerHTML = currentProduct.colors.map((c) => `
      <button class="swatch${c === selectedColor ? " is-selected" : ""}" data-color="${c}">${c}</button>
    `).join("");
    document.getElementById("modalSizes").innerHTML = currentProduct.sizes.map((s) => `
      <button class="size-btn" data-size="${s}">${s}</button>
    `).join("");

    [...document.getElementById("modalColors").children].forEach((b) => {
      b.addEventListener("click", () => {
        selectedColor = b.dataset.color;
        [...b.parentElement.children].forEach((x) => x.classList.remove("is-selected"));
        b.classList.add("is-selected");
      });
    });
    [...document.getElementById("modalSizes").children].forEach((b) => {
      b.addEventListener("click", () => {
        selectedSize = b.dataset.size;
        [...b.parentElement.children].forEach((x) => x.classList.remove("is-selected"));
        b.classList.add("is-selected");
        document.getElementById("modalError").textContent = "";
      });
    });

    modal.classList.add("is-open");
  }

  document.getElementById("modalClose").addEventListener("click", () => modal.classList.remove("is-open"));
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("is-open"); });

  document.getElementById("qtyMinus").addEventListener("click", () => {
    qty = Math.max(1, qty - 1);
    document.getElementById("qtyValue").textContent = qty;
  });
  document.getElementById("qtyPlus").addEventListener("click", () => {
    qty += 1;
    document.getElementById("qtyValue").textContent = qty;
  });

  /* ---------------- Cart ---------------- */
  let cart = [];
  const cartCount = document.getElementById("cartCount");
  const cartItemsEl = document.getElementById("cartItems");
  const cartTotalEl = document.getElementById("cartTotal");
  const cartDrawer = document.getElementById("cartDrawer");
  const scrim = document.getElementById("scrim");

  function openCart() { cartDrawer.classList.add("is-open"); scrim.classList.add("is-open"); }
  function closeCart() { cartDrawer.classList.remove("is-open"); scrim.classList.remove("is-open"); }

  document.getElementById("cartToggle").addEventListener("click", openCart);
  document.getElementById("cartClose").addEventListener("click", closeCart);
  scrim.addEventListener("click", closeCart);

  document.getElementById("addToCart").addEventListener("click", () => {
    if (!selectedSize) {
      document.getElementById("modalError").textContent = "Choisissez une taille avant d'ajouter cette pièce.";
      return;
    }
    cart.push({
      ref: currentProduct.ref,
      name: currentProduct.name,
      image: currentProduct.image,
      color: selectedColor,
      size: selectedSize,
      qty,
      price: currentProduct.price
    });
    renderCart();
    modal.classList.remove("is-open");
    openCart();
  });

  function renderCart() {
    cartCount.textContent = cart.reduce((n, i) => n + i.qty, 0);
    if (!cart.length) {
      cartItemsEl.innerHTML = `<div class="cart-empty">Votre sélection est vide pour le moment.</div>`;
    } else {
      cartItemsEl.innerHTML = cart.map((item, idx) => `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.name}">
          <div>
            <p class="ci-name">${item.name}</p>
            <p class="ci-meta">${item.color} · Taille ${item.size} · Qté ${item.qty}</p>
            <p class="ci-price">${fmt(item.price * item.qty)}</p>
          </div>
        </div>
      `).join("");
    }
    const total = cart.reduce((n, i) => n + i.price * i.qty, 0);
    cartTotalEl.textContent = fmt(total);
  }
  renderCart();

  document.getElementById("sendWhatsapp").addEventListener("click", () => {
    if (!cart.length) return;
    const name = document.getElementById("buyerName").value.trim();
    const phone = document.getElementById("buyerPhone").value.trim();
    const lines = cart.map((i) => `• ${i.name} (${i.ref}) — ${i.color}, taille ${i.size}, qté ${i.qty} — ${fmt(i.price * i.qty)}`);
    const total = cart.reduce((n, i) => n + i.price * i.qty, 0);
    const message = [
      "Bonjour J-pro, je souhaite commander :",
      ...lines,
      `Total indicatif : ${fmt(total)}`,
      name ? `Nom : ${name}` : null,
      phone ? `Numéro : ${phone}` : null,
      "Boutique : J-pro One"
    ].filter(Boolean).join("\n");
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank");
  });

  /* ---------------- Footer year ---------------- */
  document.getElementById("copyrightLine").textContent = `© ${new Date().getFullYear()} J-pro. Tous droits réservés.`;
})();
