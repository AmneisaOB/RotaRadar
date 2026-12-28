let state = {
  search: "",
  style: "All",
  groupType: "All",
  duration: "All",
  maxPriceUSD: 3000,
  dealsOnly: false,
  sort: "popular",
  currency: "USD",
  showFavoritesOnly: false,
  favorites: JSON.parse(localStorage.getItem("rotaradar_favs") || "[]"),
};

// DOM Elements
const toursList = document.getElementById("toursList");
const resultsCount = document.getElementById("resultsCount");
const favCount = document.getElementById("favCount");
const priceRange = document.getElementById("priceRange");
const priceRangeVal = document.getElementById("priceRangeVal");
const minPriceLabel = document.getElementById("minPriceLabel");
const maxPriceLabel = document.getElementById("maxPriceLabel");
const currencySelect = document.getElementById("currencySelect");
const favoritesFilterBtn = document.getElementById("favoritesFilterBtn");
const tourModal = document.getElementById("tourModal");
const modalBody = document.getElementById("modalBody");
const toastEl = document.getElementById("toast");
const sidebarFilters = document.getElementById("sidebarFilters");

let toastTimer;
function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 3000);
}

function formatPrice(usdAmount) {
  const { symbol, rate } = CURRENCIES[state.currency];
  const converted = Math.round(usdAmount * rate);
  return `${symbol}${converted.toLocaleString()}`;
}

function getDiscountPercent(price, original) {
  if (!original || original <= price) return 0;
  return Math.round(((original - price) / original) * 100);
}

function toggleFavorite(id, event) {
  if (event) event.stopPropagation();
  const tour = TOURS.find((t) => t.id === id);
  if (state.favorites.includes(id)) {
    state.favorites = state.favorites.filter((favId) => favId !== id);
    showToast(`Removed "${tour?.title || "tour"}" from saved list`);
  } else {
    state.favorites.push(id);
    showToast(`Saved "${tour?.title || "tour"}" to favorites ♥`);
  }
  localStorage.setItem("rotaradar_favs", JSON.stringify(state.favorites));
  render();
}

function syncQuickChips() {
  document.querySelectorAll("#quickChips .chip[data-style]").forEach((btn) => {
    btn.classList.toggle(
      "active",
      !state.dealsOnly && btn.dataset.style === state.style,
    );
  });
  document
    .getElementById("chipDealsBtn")
    .classList.toggle("active", state.dealsOnly);
}

function getFilteredTours() {
  let list = TOURS.filter((tour) => {
    const q = state.search.toLowerCase();
    const matchesSearch =
      tour.title.toLowerCase().includes(q) ||
      tour.destination.toLowerCase().includes(q) ||
      tour.route.toLowerCase().includes(q) ||
      tour.operator.toLowerCase().includes(q);

    const matchesStyle = state.style === "All" || tour.style === state.style;
    const matchesGroup =
      state.groupType === "All" || tour.groupType === state.groupType;

    let matchesDuration = true;
    if (state.duration === "short") matchesDuration = tour.durationDays <= 5;
    if (state.duration === "medium")
      matchesDuration = tour.durationDays >= 6 && tour.durationDays <= 8;
    if (state.duration === "long") matchesDuration = tour.durationDays >= 9;

    const matchesPrice = tour.priceUSD <= state.maxPriceUSD;
    const matchesDeals =
      !state.dealsOnly || tour.originalPriceUSD > tour.priceUSD;
    const matchesFav =
      !state.showFavoritesOnly || state.favorites.includes(tour.id);

    return (
      matchesSearch &&
      matchesStyle &&
      matchesGroup &&
      matchesDuration &&
      matchesPrice &&
      matchesDeals &&
      matchesFav
    );
  });

  if (state.sort === "price-low") list.sort((a, b) => a.priceUSD - b.priceUSD);
  if (state.sort === "price-high") list.sort((a, b) => b.priceUSD - a.priceUSD);
  if (state.sort === "rating") list.sort((a, b) => b.rating - a.rating);
  if (state.sort === "duration")
    list.sort((a, b) => a.durationDays - b.durationDays);
  if (state.sort === "popular") list.sort((a, b) => b.reviews - a.reviews);

  return list;
}

function openTourModal(id) {
  const tour = TOURS.find((t) => t.id === id);
  if (!tour) return;

  const isSaved = state.favorites.includes(tour.id);
  const itineraryHtml = tour.itinerary
    .map(
      (item, idx) => `
      <div class="accordion-item ${idx === 0 ? "open" : ""}">
        <button type="button" class="accordion-trigger" onclick="this.parentElement.classList.toggle('open')">
          <span>${item.day}: ${item.title}</span>
          <span>▾</span>
        </button>
        <div class="accordion-body">${item.detail}</div>
      </div>
    `,
    )
    .join("");

  const inclusionsHtml = tour.inclusions
    .map((inc) => `<li>✓ ${inc}</li>`)
    .join("");
  const exclusionsHtml = tour.exclusions
    .map((exc) => `<li>✕ ${exc}</li>`)
    .join("");

  modalBody.innerHTML = `
    <img src="${tour.image}" alt="${tour.title}" class="modal-img" onerror="this.style.visibility='hidden'" />
    <div class="modal-header-row">
      <div>
        <span class="style-pill">${tour.style} • ${tour.groupType}</span>
        <h2 style="margin-top:6px;">${tour.title}</h2>
      </div>
      <button class="btn-outline ${isSaved ? "active" : ""}" id="modalSaveBtn">
        ${isSaved ? "♥ Saved" : "♡ Save tour"}
      </button>
    </div>
    <p class="modal-meta">
      Operated by <strong>${tour.operator}</strong> • ${tour.route} • ${tour.durationDays} Days • ★ ${tour.rating.toFixed(1)} (${tour.reviews} reviews)
    </p>
    <p style="margin-bottom:14px; font-size:1.6rem;">${tour.description}</p>

    <div class="inc-exc-grid">
      <div class="inc-exc-box">
        <h4 style="color:#0284c7;">What's Included</h4>
        <ul>${inclusionsHtml}</ul>
      </div>
      <div class="inc-exc-box">
        <h4 style="color:#64748b;">Not Included</h4>
        <ul>${exclusionsHtml}</ul>
      </div>
    </div>

    <h3 style="margin:18px 0 10px;">Day-by-Day Itinerary</h3>
    ${itineraryHtml}

    <div class="booking-box">
      <div class="booking-field">
        <label for="bookDate" style="font-size:1.2rem; border-radius:6px;"><strong>Departure Date</strong></label>
        <input type="date" id="bookDate" value="2027-05-15" />
      </div>
      <div class="booking-field">
        <label for="bookGuests" style="font-size:1.2rem; border-radius:6px;"><strong>Travelers</strong></label>
        <select id="bookGuests">
          <option value="1">1 Traveler</option>
          <option value="2" selected>2 Travelers</option>
          <option value="3">3 Travelers</option>
          <option value="4">4 Travelers</option>
        </select>
      </div>
      <div>
        <div style="font-size:1.2rem; color:#475569;">Total Price</div>
        <div id="bookingTotal" class="price-now">${formatPrice(tour.priceUSD * 2)}</div>
      </div>
      <button id="confirmBookBtn" class="btn-primary">Confirm Reservation</button>
    </div>
  `;

  document.getElementById("modalSaveBtn").addEventListener("click", (e) => {
    toggleFavorite(tour.id);
    const nowSaved = state.favorites.includes(tour.id);
    e.target.classList.toggle("active", nowSaved);
    e.target.textContent = nowSaved ? "♥ Saved" : "♡ Save tour";
  });

  const bookGuests = document.getElementById("bookGuests");
  const bookingTotal = document.getElementById("bookingTotal");
  const confirmBookBtn = document.getElementById("confirmBookBtn");

  bookGuests.addEventListener("change", () => {
    const qty = Number(bookGuests.value);
    bookingTotal.textContent = formatPrice(tour.priceUSD * qty);
  });

  confirmBookBtn.addEventListener("click", () => {
    const qty = Number(bookGuests.value);
    const date = document.getElementById("bookDate").value;
    tourModal.classList.add("hidden");
    showToast(
      `✓ Reservation confirmed: ${qty} traveler(s), ${date} (${formatPrice(tour.priceUSD * qty)})`,
    );
  });

  tourModal.classList.remove("hidden");
}

function render() {
  favCount.textContent = state.favorites.length;
  priceRangeVal.textContent = formatPrice(state.maxPriceUSD);
  minPriceLabel.textContent = formatPrice(500);
  maxPriceLabel.textContent = formatPrice(3000);
  favoritesFilterBtn.classList.toggle("active", state.showFavoritesOnly);
  syncQuickChips();

  const tours = getFilteredTours();
  resultsCount.textContent = tours.length;

  if (tours.length === 0) {
    toursList.innerHTML = `
      <div style="background:#fff; padding:40px 24px; border-radius:12px; border:1px solid #e2e8f0; text-align:center;">
        <h3 style="margin-bottom:6px;">No matching adventures found</h3>
        <p style="color:#64748b; margin-bottom:14px;">Try widening your price range or clearing some filters.</p>
        <button class="btn-primary" onclick="document.getElementById('resetFiltersBtn').click()">Reset all filters</button>
      </div>
    `;
    return;
  }

  toursList.innerHTML = tours
    .map((tour) => {
      const isSaved = state.favorites.includes(tour.id);
      const discount = getDiscountPercent(tour.priceUSD, tour.originalPriceUSD);
      const inclusionsHtml = tour.inclusions
        .map((i) => `<span class="inc-tag">✓ ${i}</span>`)
        .join("");

      return `
        <article class="tour-card">
          <div class="card-img-wrap">
            <img src="${tour.image}" alt="${tour.title}" loading="lazy" onerror="this.style.visibility='hidden'" />
            ${discount > 0 ? `<span class="discount-badge">-${discount}% OFF</span>` : ""}
            <button class="fav-btn ${isSaved ? "saved" : ""}" onclick="toggleFavorite(${tour.id}, event)" title="Save tour">♥</button>
          </div>

          <div class="card-center">
            <div class="card-top-meta">
              <span class="style-pill">${tour.style}</span>
              <span class="rating-text">★ ${tour.rating.toFixed(1)}</span>
              <span class="reviews-count">(${tour.reviews} reviews)</span>
            </div>
            <h3 class="card-title" onclick="openTourModal(${tour.id})">${tour.title}</h3>
            <p class="card-route">${tour.route}</p>
            <div class="card-specs">
              <div><strong>Operator:</strong> ${tour.operator}</div>
              <div><strong>Group:</strong> ${tour.groupType} (max ${tour.maxGroup})</div>
              <div><strong>Age range:</strong> ${tour.ageRange}</div>
              <div><strong>Destination:</strong> ${tour.destination}</div>
            </div>
            <div class="inclusions-row">${inclusionsHtml}</div>
          </div>

          <div class="card-right">
            <div class="duration-box">
              Tour length
              <strong>${tour.durationDays} days</strong>
            </div>
            <div class="price-box">
              <span class="price-from">From</span>
              ${discount > 0 ? `<span class="price-old">${formatPrice(tour.originalPriceUSD)}</span>` : ""}
              <span class="price-now">${formatPrice(tour.priceUSD)}</span>
            </div>
            <button class="btn-primary" onclick="openTourModal(${tour.id})">View tour</button>
          </div>
        </article>
      `;
    })
    .join("");
}

// Event Listeners
document.getElementById("searchInput").addEventListener("input", (e) => {
  state.search = e.target.value;
  render();
});

document.getElementById("searchBtn").addEventListener("click", () => {
  state.search = document.getElementById("searchInput").value;
  state.duration = document.getElementById("heroDuration").value;
  document.getElementById("durationFilter").value = state.duration;
  document.getElementById("results").scrollIntoView({ behavior: "smooth" });
  render();
});

document.getElementById("styleFilter").addEventListener("change", (e) => {
  state.style = e.target.value;
  render();
});

document.getElementById("groupFilter").addEventListener("change", (e) => {
  state.groupType = e.target.value;
  render();
});

document.getElementById("durationFilter").addEventListener("change", (e) => {
  state.duration = e.target.value;
  document.getElementById("heroDuration").value = state.duration;
  render();
});

priceRange.addEventListener("input", (e) => {
  state.maxPriceUSD = Number(e.target.value);
  render();
});

document.getElementById("dealsOnlyCheck").addEventListener("change", (e) => {
  state.dealsOnly = e.target.checked;
  render();
});

document.getElementById("sortSelect").addEventListener("change", (e) => {
  state.sort = e.target.value;
  render();
});

currencySelect.addEventListener("change", (e) => {
  state.currency = e.target.value;
  render();
});

favoritesFilterBtn.addEventListener("click", () => {
  state.showFavoritesOnly = !state.showFavoritesOnly;
  render();
});

// Quick Chips
document.querySelectorAll("#quickChips .chip[data-style]").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.style = btn.dataset.style;
    state.dealsOnly = false;
    document.getElementById("styleFilter").value = state.style;
    document.getElementById("dealsOnlyCheck").checked = false;
    render();
  });
});

document.getElementById("chipDealsBtn").addEventListener("click", () => {
  state.dealsOnly = !state.dealsOnly;
  document.getElementById("dealsOnlyCheck").checked = state.dealsOnly;
  render();
});

document.getElementById("navDealsLink").addEventListener("click", () => {
  state.dealsOnly = true;
  document.getElementById("dealsOnlyCheck").checked = true;
  render();
});

document.getElementById("mobileFilterToggle").addEventListener("click", () => {
  sidebarFilters.classList.toggle("mobile-open");
});

document.getElementById("resetFiltersBtn").addEventListener("click", () => {
  state.search = "";
  state.style = "All";
  state.groupType = "All";
  state.duration = "All";
  state.maxPriceUSD = 3000;
  state.dealsOnly = false;
  state.showFavoritesOnly = false;
  document.getElementById("searchInput").value = "";
  document.getElementById("styleFilter").value = "All";
  document.getElementById("groupFilter").value = "All";
  document.getElementById("durationFilter").value = "All";
  document.getElementById("heroDuration").value = "All";
  document.getElementById("dealsOnlyCheck").checked = false;
  priceRange.value = 3000;
  render();
});

document.getElementById("newsletterForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("newsletterEmail").value;
  e.target.reset();
  showToast(`Subscribed ${email} to RotaRadar deals!`);
});

document
  .getElementById("closeModalBtn")
  .addEventListener("click", () => tourModal.classList.add("hidden"));
document
  .getElementById("modalBackdrop")
  .addEventListener("click", () => tourModal.classList.add("hidden"));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") tourModal.classList.add("hidden");
});

// Initial render
render();
