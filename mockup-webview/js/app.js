(function () {
  const D = window.MOCK_DATA;

  const ICONS = {
    home: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"/></svg>',
    search: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7.5"/><path d="m20 20-3.5-3.5"/></svg>',
    ticket: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4V9Z"/><path d="M13 7v10"/></svg>',
    user: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20a8 8 0 0 1 16 0"/></svg>',
    store: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9 5 4h14l2 5"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>',
    layers: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z"/><path d="m3 12 9 4.5 9-4.5"/><path d="m3 16.5 9 4.5 9-4.5"/></svg>',
    qr: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM19 14v5h-5"/></svg>',
    alert: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5h.01"/></svg>',
    pin: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    star: '<svg width="13" height="13" viewBox="0 0 24 24" fill="#F59E0B" stroke="#F59E0B" stroke-width="1.5"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.7 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/></svg>',
    back: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',
    calendar: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
    ban: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/></svg>',
    wallet: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M16 12h5"/></svg>',
    refund: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
    scale: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M5 7h14M5 7l-2 6h4l-2-6ZM19 7l-2 6h4l-2-6Z"/></svg>',
    activity: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>'
  };

  function icon(name) {
    return ICONS[name] || "";
  }

  const state = {
    role: "customer",
    customerTab: "home",
    customerSubpage: null,
    selectedCategory: "ALL",
    selectedCity: "Semua Kota",
    searchQuery: "",
    venues: JSON.parse(JSON.stringify(D.venues)),
    selectedVenueId: "v1",
    selectedVenueSport: "PADEL",
    selectedCourtId: "c1",
    selectedDateId: "2026-12-05",
    selectedSlots: [],
    paymentMethod: "QRIS",
    pendingBooking: null,
    countdownSec: 900,
    countdownTimer: null,
    selectedTicketId: null,
    refundMethod: "IN_APP",
    refundReason: "Ada keperluan mendadak di luar kota.",
    refundBank: "BCA - 1234568812 (Budi Santoso)",
    walletBalance: 150000,
    slotState: JSON.parse(JSON.stringify(D.initialSlots)),
    bookings: JSON.parse(JSON.stringify(D.initialBookings)),

    // Merchant APK (Multi-Lokasi & Multi-Olahraga)
    merchantId: "m1",
    merchantTab: "store", // 'store' | 'schedule' | 'refunds' | 'finance'
    merchantSubpage: null, // null | 'locations' | 'pricing' | 'checkin'
    merchantVenueId: "v1",
    merchantSport: "PADEL",
    merchantCourtId: "c1",
    merchantDateId: "2026-12-05",
    merchantVenueOpenMap: { v1: true, v2: true },
    merchantWalletAvailable: 8450000,
    merchantWalletEscrow: 2300000,
    merchantWalkinRevenue: 2300000,
    merchantRefunds: JSON.parse(JSON.stringify(D.merchantRefundQueue)),
    merchantCheckedInCodes: [],

    // Web Support & Superadmin
    superTab: "monitor",
    disputes: JSON.parse(JSON.stringify(D.disputes)),
    commissions: JSON.parse(JSON.stringify(D.commissionRates)),
    kycMerchants: JSON.parse(JSON.stringify(D.kycMerchants)),
    modal: null
  };

  function rp(num) {
    return "Rp" + Number(num || 0).toLocaleString("id-ID");
  }

  function showToast(msg) {
    const existing = document.querySelector(".toast");
    if (existing) existing.remove();
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 3000);
  }

  function slotKey(courtId, dateId, time) {
    return `${courtId}_${dateId}_${time}`;
  }

  function getSlotPrice(court, dateId, mult) {
    const isWeekend = dateId === "2026-12-05" || dateId === "2026-12-06";
    const weekendFactor = isWeekend ? 1.1 : 1.0;
    return Math.round((court.basePrice * mult * weekendFactor) / 5000) * 5000;
  }

  function getSlotInfo(courtId, dateId, time) {
    return state.slotState[slotKey(courtId, dateId, time)] || { status: "available", by: "" };
  }

  function getMerchantVenues() {
    return state.venues.filter((v) => v.merchantId === state.merchantId);
  }

  function getVenueMinPrice(venue, sportFilter) {
    const relevantCourts =
      sportFilter && sportFilter !== "ALL"
        ? venue.courts.filter((c) => c.sport === sportFilter)
        : venue.courts;
    const list = relevantCourts.length ? relevantCourts : venue.courts;
    return Math.min(...list.map((c) => c.basePrice));
  }

  function startCountdown() {
    stopCountdown();
    state.countdownSec = 900;
    state.countdownTimer = setInterval(() => {
      if (state.countdownSec > 0) {
        state.countdownSec--;
        const clock = document.getElementById("checkout-clock");
        if (clock) clock.textContent = formatClock(state.countdownSec);
      } else {
        expirePendingBooking();
      }
    }, 1000);
  }

  function stopCountdown() {
    if (state.countdownTimer) {
      clearInterval(state.countdownTimer);
      state.countdownTimer = null;
    }
  }

  function formatClock(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  function expirePendingBooking() {
    stopCountdown();
    if (!state.pendingBooking) return;
    const b = state.pendingBooking;
    b.slots.forEach((s) => {
      delete state.slotState[slotKey(b.courtId, b.date, s)];
    });
    b.status = "EXPIRED";
    state.bookings.unshift(b);
    state.pendingBooking = null;
    state.customerSubpage = "detail";
    showToast("Batas waktu bayar habis. Slot otomatis dibuka kembali.");
    render();
  }

  function confirmPendingBooking() {
    stopCountdown();
    if (!state.pendingBooking) return;
    const b = state.pendingBooking;
    b.slots.forEach((s) => {
      state.slotState[slotKey(b.courtId, b.date, s)] = {
        status: "booked",
        by: "Budi Santoso (" + b.method + ")",
        bookingId: b.id
      };
    });
    b.status = "CONFIRMED";
    state.merchantWalletEscrow += b.price;
    state.bookings.unshift(b);
    state.selectedTicketId = b.id;
    state.pendingBooking = null;
    state.customerTab = "tickets";
    state.customerSubpage = "ticket_detail";
    showToast("Pembayaran diterima. Tiket QR siap digunakan.");
    render();
  }

  function renderTopBar() {
    return `
      <div class="demo-bar">
        <div class="demo-brand">
          <img src="assets/logo-sportbook.svg" alt="jaga.sport" style="height:22px;" />
          <span class="badge b-muted">Multi-Lokasi &amp; Multi-Olahraga</span>
        </div>
        <div class="role-switch" role="tablist" aria-label="Pilih Platform Role">
          <button class="role-btn ${state.role === "customer" ? "active" : ""}" data-role="customer">1. APK Customer</button>
          <button class="role-btn ${state.role === "merchant" ? "active" : ""}" data-role="merchant">2. APK Merchant (Mitra)</button>
          <button class="role-btn ${state.role === "superadmin" ? "active" : ""}" data-role="superadmin">3. Web Support &amp; Superadmin</button>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // 1. APK CUSTOMER (MOBILE)
  // =========================================================================
  function renderCustomerWebview() {
    let bodyHtml = "";
    const showBottomNav = !state.customerSubpage;

    if (state.customerSubpage === "detail") bodyHtml = renderVenueDetail();
    else if (state.customerSubpage === "checkout") bodyHtml = renderCheckout();
    else if (state.customerSubpage === "ticket_detail") bodyHtml = renderTicketDetail();
    else if (state.customerSubpage === "refund_form") bodyHtml = renderRefundForm();
    else if (state.customerTab === "home") bodyHtml = renderCustomerHome();
    else if (state.customerTab === "venues") bodyHtml = renderCustomerVenues();
    else if (state.customerTab === "tickets") bodyHtml = renderCustomerTickets();
    else if (state.customerTab === "account") bodyHtml = renderCustomerAccount();

    const bottomNavHtml = showBottomNav
      ? `
        <nav class="bottom-nav" aria-label="Navigasi APK Customer">
          <button class="nav-item ${state.customerTab === "home" ? "active" : ""}" data-ctab="home">
            ${icon("home")}<span>Beranda</span>
          </button>
          <button class="nav-item ${state.customerTab === "venues" ? "active" : ""}" data-ctab="venues">
            ${icon("search")}<span>Lapangan</span>
          </button>
          <button class="nav-item ${state.customerTab === "tickets" ? "active" : ""}" data-ctab="tickets">
            ${icon("ticket")}<span>Tiket</span>
          </button>
          <button class="nav-item ${state.customerTab === "account" ? "active" : ""}" data-ctab="account">
            ${icon("user")}<span>Akun</span>
          </button>
        </nav>
      `
      : "";

    return `
      <div class="webview-stage">
        <main class="webview-shell">
          ${bodyHtml}
          ${bottomNavHtml}
        </main>
      </div>
    `;
  }

  function getFilteredVenues() {
    return state.venues.filter((v) => {
      const okCat = state.selectedCategory === "ALL" || v.sports.includes(state.selectedCategory);
      const okCity = state.selectedCity === "Semua Kota" || v.city === state.selectedCity;
      const q = state.searchQuery.trim().toLowerCase();
      const sportsText = v.sports.map((s) => D.sportLabels[s]).join(" ").toLowerCase();
      const okQ =
        !q ||
        v.name.toLowerCase().includes(q) ||
        v.address.toLowerCase().includes(q) ||
        sportsText.includes(q);
      return okCat && okCity && okQ;
    });
  }

  function renderCategoryStrip() {
    return `
      <div class="cat-strip">
        ${D.categories
          .map(
            (c) => `
          <button class="cat-pill ${state.selectedCategory === c.id ? "active" : ""}" data-cat="${c.id}">
            <img src="${c.icon}" alt="" />
            <span>${c.label}</span>
          </button>
        `
          )
          .join("")}
      </div>
    `;
  }

  function renderCustomerHome() {
    const filtered = getFilteredVenues();
    return `
      <header class="app-header">
        <img src="assets/logo-sportbook.svg" alt="jaga.sport" class="logo" />
        <button class="city-btn" id="btn-city-modal">${icon("pin")} <span>${state.selectedCity}</span></button>
      </header>
      <div class="app-content">
        <div class="promo-wrap">
          <div class="promo-track">
            <div class="promo-card" data-open-venue="v1">
              <img src="assets/images/banner-promo-1.png" alt="Promo Booking Padel dan Mini Soccer" />
            </div>
            <div class="promo-card" data-open-venue="v2">
              <img src="assets/images/banner-promo-2.png" alt="Lapangan Standar Internasional" />
            </div>
          </div>
        </div>

        <div class="search-wrap">
          <label class="search-box">
            ${icon("search")}
            <input type="text" id="input-search" placeholder="Cari venue padel, futsal, mini soccer..." value="${state.searchQuery}" />
          </label>
        </div>

        ${renderCategoryStrip()}

        <div class="sec-head">
          <h2>Lapangan Tersedia</h2>
          <button class="sec-link" data-ctab="venues">Semua (${filtered.length})</button>
        </div>

        <div class="venue-list">
          ${
            filtered.length === 0
              ? `<div class="card" style="text-align:center;color:var(--ink-muted);">Tidak ada venue yang cocok dengan filter ini.</div>`
              : filtered.map((v) => renderVenueCard(v)).join("")
          }
        </div>
      </div>
    `;
  }

  function renderCustomerVenues() {
    const filtered = getFilteredVenues();
    return `
      <header class="app-header">
        <strong style="font-size:15.5px;">Daftar Lapangan</strong>
        <button class="city-btn" id="btn-city-modal">${icon("pin")} <span>${state.selectedCity}</span></button>
      </header>
      <div class="app-content">
        <div class="search-wrap">
          <label class="search-box">
            ${icon("search")}
            <input type="text" id="input-search" placeholder="Filter nama venue atau alamat..." value="${state.searchQuery}" />
          </label>
        </div>
        ${renderCategoryStrip()}
        <div class="venue-list">
          ${filtered.map((v) => renderVenueCard(v)).join("")}
        </div>
      </div>
    `;
  }

  function renderVenueCard(v) {
    const minPrice = getVenueMinPrice(v, state.selectedCategory);
    return `
      <article class="venue-card" data-open-venue="${v.id}">
        <div class="venue-thumb">
          <img src="${v.image}" alt="${v.name}" />
          <div style="position:absolute;top:10px;left:10px;display:flex;gap:5px;flex-wrap:wrap;">
            ${v.sports
              .map(
                (s) => `<span class="venue-sport-tag" style="position:static;">${D.sportLabels[s]}</span>`
              )
              .join("")}
          </div>
        </div>
        <div class="venue-body">
          <div class="venue-row-top">
            <h3 class="venue-title">${v.name}</h3>
            <span class="venue-rating">${icon("star")} ${v.rating}</span>
          </div>
          <div class="venue-meta">${v.city} • ${v.distance} • ${v.courts.length} lapangan</div>
          <div class="venue-foot">
            <div class="price-tag">
              <span>Mulai </span><strong>${rp(minPrice)}</strong><span>/jam</span>
            </div>
            <span class="badge b-ok">Pilih Jadwal</span>
          </div>
        </div>
      </article>
    `;
  }

  function renderVenueDetail() {
    const venue = state.venues.find((v) => v.id === state.selectedVenueId) || state.venues[0];
    if (!venue.sports.includes(state.selectedVenueSport)) {
      state.selectedVenueSport = venue.sports[0];
    }
    const sportCourts = venue.courts.filter((c) => c.sport === state.selectedVenueSport);
    const court = sportCourts.find((c) => c.id === state.selectedCourtId) || sportCourts[0];
    if (court) state.selectedCourtId = court.id;
    const totalSelected = state.selectedSlots.reduce((acc, s) => acc + s.price, 0);

    return `
      <header class="sub-header">
        <button class="back-btn" id="btn-back-home" aria-label="Kembali">${icon("back")}</button>
        <div>
          <div style="font-size:14.5px;font-weight:700;">${venue.name}</div>
          <div style="font-size:11.5px;color:var(--ink-muted);">${venue.address}</div>
        </div>
      </header>
      <div class="app-content" style="padding-bottom:92px;">
        <img src="${venue.image}" alt="${venue.name}" style="width:100%;height:165px;object-fit:cover;display:block;" />
        <div class="pad-box">
          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:6px;">
              <div style="display:flex;gap:5px;flex-wrap:wrap;">
                ${venue.sports.map((s) => `<span class="badge b-muted">${D.sportLabels[s]}</span>`).join("")}
              </div>
              <span class="venue-rating">${icon("star")} ${venue.rating} (${venue.reviews} ulasan)</span>
            </div>
            <div class="facility-list">
              ${venue.facilities.map((f) => `<span class="facility-chip">${f}</span>`).join("")}
            </div>
          </div>

          <div class="card">
            <div class="card-title">1. Pilih Jenis Olahraga</div>
            <div class="court-tabs" style="margin-bottom:12px;">
              ${venue.sports
                .map((s) => {
                  const cnt = venue.courts.filter((c) => c.sport === s).length;
                  return `<button class="court-tab ${s === state.selectedVenueSport ? "active" : ""}" style="${s === state.selectedVenueSport ? "background:var(--accent);border-color:var(--accent);" : ""}" data-vsport="${s}">${D.sportLabels[s]} (${cnt})</button>`;
                })
                .join("")}
            </div>

            <div class="card-title">2. Pilih Lapangan</div>
            <div class="court-tabs">
              ${sportCourts
                .map(
                  (c) => `<button class="court-tab ${c.id === court.id ? "active" : ""}" data-court="${c.id}">${c.name}</button>`
                )
                .join("")}
            </div>

            <div class="card-title">3. Pilih Tanggal &amp; Jam</div>
            <div class="date-strip">
              ${D.dates
                .map(
                  (d) => `
                <button class="date-pill ${d.id === state.selectedDateId ? "active" : ""}" data-date="${d.id}">
                  <small>${d.day}</small><strong>${d.label}</strong>
                </button>
              `
                )
                .join("")}
            </div>

            <div class="legend-row">
              <span><i class="dot-legend" style="background:var(--ok);"></i>Tersedia</span>
              <span><i class="dot-legend" style="background:var(--warn);"></i>Hold 15m</span>
              <span><i class="dot-legend" style="background:var(--border-strong);"></i>Terisi</span>
            </div>

            <div class="slot-grid">
              ${D.slotTemplates
                .map((tpl) => {
                  const info = getSlotInfo(court.id, state.selectedDateId, tpl.time);
                  const price = getSlotPrice(court, state.selectedDateId, tpl.mult);
                  const isSel = state.selectedSlots.some((s) => s.time === tpl.time);
                  let cls = "slot-available";
                  let sub = `${rp(price)} • ${tpl.tier}`;
                  if (info.status === "hold") {
                    cls = "slot-hold";
                    sub = info.by || "Sedang dipesan";
                  } else if (info.status === "booked" || info.status === "walkin") {
                    cls = "slot-booked";
                    sub = info.status === "walkin" ? "Terisi (Walk-in)" : "Terisi";
                  } else if (isSel) {
                    cls = "slot-selected";
                    sub = `${rp(price)} • Dipilih`;
                  }
                  return `
                    <button class="slot-btn ${cls}" data-slot-time="${tpl.time}" data-slot-price="${price}" data-slot-status="${info.status}">
                      <div class="time">${tpl.time}</div>
                      <div class="sub">${sub}</div>
                    </button>
                  `;
                })
                .join("")}
            </div>
          </div>
        </div>
      </div>
      ${
        state.selectedSlots.length > 0
          ? `
        <div class="sticky-cta">
          <div class="price-tag">
            <div style="font-size:11px;color:var(--ink-muted);">${D.sportLabels[state.selectedVenueSport]} • ${state.selectedSlots.length} jam</div>
            <div style="font-size:16px;font-weight:800;">${rp(totalSelected)}</div>
          </div>
          <button class="btn btn-primary" id="btn-go-checkout">Lanjut Bayar</button>
        </div>
      `
          : ""
      }
    `;
  }

  function renderCheckout() {
    const b = state.pendingBooking;
    if (!b) return "";
    return `
      <header class="sub-header">
        <button class="back-btn" id="btn-cancel-checkout" aria-label="Batalkan">${icon("back")}</button>
        <div>
          <div style="font-size:14.5px;font-weight:700;">Pembayaran</div>
          <div style="font-size:11.5px;color:var(--ink-muted);">${b.id}</div>
        </div>
      </header>
      <div class="app-content pad-box">
        <div class="timer-banner">
          <div>
            <div style="font-size:12px;font-weight:700;color:var(--warn-ink);">Batas Waktu Pembayaran</div>
            <div style="font-size:11px;color:var(--warn-ink);">Jadwal terbuka kembali jika waktu habis</div>
          </div>
          <div class="timer-clock" id="checkout-clock">${formatClock(state.countdownSec)}</div>
        </div>

        <div class="card">
          <div class="card-title">Ringkasan Pesanan</div>
          <div style="font-size:13px;font-weight:700;">${b.venueName}</div>
          <div style="font-size:12px;color:var(--ink-muted);margin-bottom:10px;">${b.courtName} • ${b.dateLabel}</div>
          <div style="display:flex;justify-content:space-between;font-size:12.5px;margin-bottom:5px;">
            <span>Sewa (${b.slots.join(", ")})</span><span>${rp(b.price)}</span>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:12.5px;padding-bottom:8px;border-bottom:1px solid var(--border);">
            <span>Biaya Layanan</span><span>${rp(b.fee)}</span>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:15px;font-weight:800;margin-top:8px;">
            <span>Total</span><span style="color:var(--accent);">${rp(b.total)}</span>
          </div>
        </div>

        <div class="card">
          <div class="card-title">Metode Pembayaran</div>
          ${[
            { id: "QRIS", label: "QRIS (Semua Bank & E-Wallet)", tag: "Instan" },
            { id: "VA_BCA", label: "Virtual Account (BCA / Mandiri / BNI)", tag: "Otomatis" },
            { id: "EWALLET_GOPAY", label: "E-Wallet (GoPay / OVO / Dana)", tag: "Instan" }
          ]
            .map(
              (m) => `
            <div class="pay-option ${state.paymentMethod === m.id ? "active" : ""}" data-pay="${m.id}">
              <span style="font-size:12.5px;font-weight:600;">${m.label}</span>
              <span class="badge ${state.paymentMethod === m.id ? "b-accent" : "b-muted"}">${m.tag}</span>
            </div>
          `
            )
            .join("")}

          ${
            state.paymentMethod === "QRIS"
              ? `
            <div style="text-align:center;margin-top:10px;">
              <div class="qr-box"><div class="qr-pattern"></div></div>
              <div style="font-size:11px;color:var(--ink-muted);">Pindai kode QR menggunakan aplikasi pembayaran Anda</div>
            </div>
          `
              : `
            <div style="background:var(--surface-subtle);border-radius:var(--radius-md);padding:10px;margin-top:8px;text-align:center;">
              <div style="font-size:11px;color:var(--ink-muted);">Nomor Virtual Account (${state.paymentMethod})</div>
              <div style="font-size:15.5px;font-weight:700;letter-spacing:1px;margin-top:2px;">8801 2026 0084 9912</div>
            </div>
          `
          }
        </div>

        <div class="card" style="background:var(--info-soft);border-color:var(--info-border);">
          <div style="font-size:12px;font-weight:700;color:var(--info-ink);margin-bottom:8px;">Uji Simulasi Webhook Payment Gateway</div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            <button class="btn btn-ok btn-block" id="btn-sim-paid">Simulasi Bayar Lunas (Terbit Tiket)</button>
            <button class="btn btn-outline-danger btn-block" id="btn-sim-expire">Simulasi Waktu Habis (Slot Terbuka)</button>
          </div>
        </div>
      </div>
    `;
  }

  function renderCustomerTickets() {
    return `
      <header class="app-header">
        <strong style="font-size:15.5px;">Tiket Saya</strong>
        <span class="badge b-ok">Saldo ${rp(state.walletBalance)}</span>
      </header>
      <div class="app-content pad-box">
        ${state.bookings
          .map((b) => {
            let badge = `<span class="badge b-ok">Lunas</span>`;
            if (b.status === "EXPIRED") badge = `<span class="badge b-muted">Expired</span>`;
            if (b.status === "CANCELLED") badge = `<span class="badge b-danger">Dibatalkan</span>`;
            if (b.refund && b.refund.status === "COMPLETED") badge = `<span class="badge b-info">Refund Selesai</span>`;
            if (b.refund && b.refund.status === "UNDER_REVIEW") badge = `<span class="badge b-warn">Refund Dicek</span>`;
            return `
              <div class="card" style="cursor:pointer;" data-open-ticket="${b.id}">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                  <span style="font-size:11.5px;color:var(--ink-muted);font-weight:600;">${b.id}</span>
                  ${badge}
                </div>
                <div style="font-size:14.5px;font-weight:700;">${b.venueName}</div>
                <div style="font-size:12px;color:var(--ink-muted);margin-top:2px;">${b.courtName} • ${b.dateLabel}</div>
                <div style="font-size:12.5px;font-weight:600;margin-top:4px;">${b.slots.join(", ")} WIB</div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;padding-top:10px;border-top:1px solid var(--border);">
                  <strong>${rp(b.total)}</strong>
                  <span style="font-size:12px;font-weight:600;color:var(--accent);">Detail Tiket</span>
                </div>
              </div>
            `;
          })
          .join("")}
      </div>
    `;
  }

  function renderTicketDetail() {
    const b = state.bookings.find((x) => x.id === state.selectedTicketId) || state.bookings[0];
    if (!b) return "";
    return `
      <header class="sub-header">
        <button class="back-btn" id="btn-back-tickets" aria-label="Kembali">${icon("back")}</button>
        <div>
          <div style="font-size:14.5px;font-weight:700;">Detail Tiket</div>
          <div style="font-size:11.5px;color:var(--ink-muted);">${b.id}</div>
        </div>
      </header>
      <div class="app-content pad-box">
        <div class="card" style="text-align:center;">
          <span class="badge ${b.status === "CONFIRMED" ? "b-ok" : "b-muted"}">
            ${b.status === "CONFIRMED" ? "Lunas &amp; Terkonfirmasi" : b.status}
          </span>
          <div style="font-size:16px;font-weight:800;margin-top:8px;">${b.venueName}</div>
          <div style="font-size:12px;color:var(--ink-muted);margin-top:2px;">${b.courtName} • ${b.dateLabel}</div>
          <div style="font-size:14px;font-weight:700;color:var(--accent);margin-top:4px;">${b.slots.join(", ")} WIB</div>
          ${
            b.status === "CONFIRMED"
              ? `
            <div class="qr-box"><div class="qr-pattern"></div></div>
            <div style="font-size:11.5px;color:var(--ink-muted);">Tunjukkan kode QR ini kepada petugas venue saat datang</div>
          `
              : ""
          }
        </div>

        ${
          b.refund
            ? `
          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <strong style="font-size:13.5px;">Status Refund</strong>
              <span class="badge ${b.refund.status === "COMPLETED" ? "b-ok" : "b-warn"}">${b.refund.status}</span>
            </div>
            <div style="font-size:12.5px;margin-bottom:10px;color:var(--ink-secondary);">
              Dana kembali: <strong style="color:var(--ink);">${rp(b.refund.amount)}</strong> (${b.refund.percent}%)<br/>
              Tujuan: ${b.refund.target}
            </div>
            <div class="stepper">
              <div class="step-item">
                <strong style="font-size:12px;">1. Diajukan &amp; Slot Dibuka</strong>
                <div style="font-size:11px;color:var(--ink-muted);">Jam main kembali tersedia untuk penyewa lain</div>
              </div>
              <div class="step-item">
                <strong style="font-size:12px;">2. Verifikasi Kebijakan H-${b.hoursUntilMatch} Jam</strong>
                <div style="font-size:11px;color:var(--ink-muted);">${b.refund.status === "COMPLETED" ? "Disetujui otomatis oleh sistem" : "Menunggu tinjauan APK Merchant"}</div>
              </div>
              ${
                b.refund.status === "COMPLETED"
                  ? `
                <div class="step-item">
                  <strong style="font-size:12px;color:var(--ok-ink);">3. Dana Terkirim (${b.refund.ref})</strong>
                  <div style="font-size:11px;color:var(--ink-muted);">Transfer diproses otomatis via Payment Gateway</div>
                </div>
              `
                  : ""
              }
            </div>
          </div>
        `
            : b.status === "CONFIRMED"
            ? `
          <div class="card">
            <div class="card-title" style="margin-bottom:4px;">Pembatalan Jadwal</div>
            <div style="font-size:12px;color:var(--ink-muted);margin-bottom:10px;">
              Jadwal Anda masih H-${b.hoursUntilMatch} jam lagi. Kebijakan refund dihitung otomatis saat pengajuan.
            </div>
            <button class="btn btn-outline-danger btn-block" id="btn-open-refund-form">Ajukan Pembatalan &amp; Refund</button>
          </div>
        `
            : ""
        }
      </div>
    `;
  }

  function renderRefundForm() {
    const b = state.bookings.find((x) => x.id === state.selectedTicketId);
    if (!b) return "";
    const isFull = b.hoursUntilMatch >= 24;
    const pct = isFull ? 100 : b.hoursUntilMatch >= 12 ? 50 : 0;
    const baseAmount = Math.round((b.price * pct) / 100);
    const bankNet = Math.max(0, baseAmount - 2500);

    return `
      <header class="sub-header">
        <button class="back-btn" id="btn-back-ticket-detail" aria-label="Kembali">${icon("back")}</button>
        <div>
          <div style="font-size:14.5px;font-weight:700;">Ajukan Pembatalan</div>
          <div style="font-size:11.5px;color:var(--ink-muted);">${b.id}</div>
        </div>
      </header>
      <div class="app-content pad-box">
        <div class="card" style="background:${isFull ? "var(--ok-soft)" : "var(--warn-soft)"};border-color:${isFull ? "var(--ok-border)" : "var(--warn-border)"};">
          <span class="badge ${isFull ? "b-ok" : "b-warn"}">Sisa Waktu: H-${b.hoursUntilMatch} Jam</span>
          <div style="font-size:12.5px;margin-top:6px;">
            ${
              isFull
                ? `Pembatalan lebih dari 24 jam sebelum main disetujui otomatis sebesar 100% (${rp(baseAmount)}).`
                : `Pembatalan 12–24 jam sebelum main mendapat pengembalian 50% (${rp(baseAmount)}) setelah dicek Mitra.`
            }
          </div>
        </div>

        <div class="card">
          <div class="card-title">Pilih Tujuan Pengembalian</div>
          <div class="pay-option ${state.refundMethod === "IN_APP" ? "active" : ""}" data-rmethod="IN_APP">
            <div>
              <div style="font-size:12.5px;font-weight:700;">Saldo Aplikasi (Instan)</div>
              <div style="font-size:11px;color:var(--ink-muted);">Tanpa potongan biaya transfer bank</div>
            </div>
            <strong>${rp(baseAmount)}</strong>
          </div>
          <div class="pay-option ${state.refundMethod === "BANK" ? "active" : ""}" data-rmethod="BANK">
            <div>
              <div style="font-size:12.5px;font-weight:700;">Transfer Rekening Bank</div>
              <div style="font-size:11px;color:var(--ink-muted);">${state.refundBank} (-Rp2.500)</div>
            </div>
            <strong>${rp(bankNet)}</strong>
          </div>
        </div>

        <div class="card">
          <div class="form-group" style="margin-bottom:0;">
            <label for="input-refund-reason">Alasan Pembatalan</label>
            <textarea class="form-control" id="input-refund-reason" rows="2">${state.refundReason}</textarea>
          </div>
        </div>

        <button class="btn btn-primary btn-block" id="btn-submit-refund">Konfirmasi Pembatalan</button>
      </div>
    `;
  }

  function renderCustomerAccount() {
    return `
      <header class="app-header">
        <strong style="font-size:15.5px;">Akun</strong>
      </header>
      <div class="app-content pad-box">
        <div class="card" style="display:flex;align-items:center;gap:12px;">
          <div style="width:44px;height:44px;border-radius:50%;background:var(--accent-soft);color:var(--accent-ink);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:16px;">BS</div>
          <div>
            <div style="font-size:15px;font-weight:700;">Budi Santoso</div>
            <div style="font-size:12px;color:var(--ink-muted);">budi.santoso@email.com • 0812-3456-8812</div>
          </div>
        </div>

        <div class="card">
          <div style="font-size:12px;color:var(--ink-muted);">Saldo Refund &amp; Booking</div>
          <div style="font-size:22px;font-weight:800;margin:4px 0;">${rp(state.walletBalance)}</div>
          <div style="font-size:11.5px;color:var(--ink-muted);">Dapat digunakan langsung untuk transaksi berikutnya.</div>
        </div>

        <div class="card">
          <div style="font-size:13px;font-weight:700;margin-bottom:8px;">Pengaturan &amp; Bantuan</div>
          <div style="font-size:12.5px;padding:9px 0;border-bottom:1px solid var(--border);">Rekening Tujuan Refund: <b>BCA 1234568812</b></div>
          <div style="font-size:12.5px;padding:9px 0;border-bottom:1px solid var(--border);">Ketentuan Pembatalan H-24 Jam</div>
          <div style="font-size:12.5px;padding:9px 0;">Pusat Bantuan Support</div>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // 2. APK MERCHANT (MOBILE — MULTI-LOKASI & MULTI-OLAHRAGA ALA SHOPEE SELLER)
  // =========================================================================
  function renderMerchantApk() {
    let bodyHtml = "";
    const showNav = !state.merchantSubpage;

    if (state.merchantSubpage === "locations") bodyHtml = renderMerchantLocationsSub();
    else if (state.merchantSubpage === "pricing") bodyHtml = renderMerchantPricingSub();
    else if (state.merchantSubpage === "checkin") bodyHtml = renderMerchantCheckinSub();
    else if (state.merchantTab === "store") bodyHtml = renderMerchantStore();
    else if (state.merchantTab === "schedule") bodyHtml = renderMerchantSchedule();
    else if (state.merchantTab === "refunds") bodyHtml = renderMerchantRefunds();
    else if (state.merchantTab === "finance") bodyHtml = renderMerchantFinance();

    const pendingRef = state.merchantRefunds.filter((r) => r.status === "UNDER_REVIEW").length;
    const navHtml = showNav
      ? `
        <nav class="bottom-nav" aria-label="Navigasi APK Merchant">
          <button class="nav-item ${state.merchantTab === "store" ? "active" : ""}" data-mtab="store">
            ${icon("store")}<span>Toko</span>
          </button>
          <button class="nav-item ${state.merchantTab === "schedule" ? "active" : ""}" data-mtab="schedule">
            ${icon("calendar")}<span>Jadwal</span>
          </button>
          <button class="nav-item ${state.merchantTab === "refunds" ? "active" : ""}" data-mtab="refunds">
            ${icon("refund")}<span>Refund${pendingRef ? ` (${pendingRef})` : ""}</span>
          </button>
          <button class="nav-item ${state.merchantTab === "finance" ? "active" : ""}" data-mtab="finance">
            ${icon("wallet")}<span>Keuangan</span>
          </button>
        </nav>
      `
      : "";

    return `
      <div class="webview-stage">
        <main class="webview-shell">
          ${bodyHtml}
          ${navHtml}
        </main>
      </div>
    `;
  }

  function countMerchantVenueStats(venue) {
    let booked = 0;
    let hold = 0;
    let walkin = 0;
    venue.courts.forEach((c) => {
      D.slotTemplates.forEach((t) => {
        const info = getSlotInfo(c.id, "2026-12-05", t.time);
        if (info.status === "booked") booked++;
        else if (info.status === "hold") hold++;
        else if (info.status === "walkin") walkin++;
      });
    });
    const refundPending = state.merchantRefunds.filter((r) => r.status === "UNDER_REVIEW").length;
    return { booked, hold, walkin, refundPending };
  }

  function renderMerchantStore() {
    const myVenues = getMerchantVenues();
    const venue = myVenues.find((v) => v.id === state.merchantVenueId) || myVenues[0];
    state.merchantVenueId = venue.id;
    const isOpen = state.merchantVenueOpenMap[venue.id] !== false;
    const st = countMerchantVenueStats(venue);
    const sportNames = venue.sports.map((s) => D.sportLabels[s]).join(" & ");

    return `
      <header class="app-header">
        <div>
          <button id="btn-m-switch-venue" style="background:none;border:none;font-size:15px;font-weight:800;color:var(--ink);cursor:pointer;display:inline-flex;align-items:center;gap:4px;">
            ${venue.name} &#9662;
          </button>
          <div style="font-size:11px;font-weight:600;color:${isOpen ? "var(--ok)" : "var(--danger)"};">
            ${venue.sports.length} Jenis (${sportNames}) • ${isOpen ? "Buka" : "Tutup"}
          </div>
        </div>
        <button class="city-btn" data-msub="locations">${myVenues.length} Lokasi</button>
      </header>
      <div class="app-content pad-box">
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <strong style="font-size:13px;">Aktivitas Cabang Ini</strong>
            <button class="sec-link" data-mtab="schedule">Lihat Jadwal &rarr;</button>
          </div>
          <div class="merchant-stat-grid">
            <div class="merchant-stat-box">
              <strong>${st.booked}</strong><span>Siap Main</span>
            </div>
            <div class="merchant-stat-box">
              <strong style="color:var(--warn);">${st.hold}</strong><span>Hold Bayar</span>
            </div>
            <div class="merchant-stat-box" style="background:var(--accent-soft);">
              <strong style="color:var(--accent);">${st.refundPending}</strong><span style="color:var(--accent-ink);">Minta Batal</span>
            </div>
            <div class="merchant-stat-box" style="background:var(--ok-soft);">
              <strong style="color:var(--ok-ink);">${st.walkin}</strong><span style="color:var(--ok-ink);">Walk-In</span>
            </div>
          </div>
        </div>

        <div class="card" style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
          <div>
            <div style="font-size:11.5px;color:var(--ink-muted);">Saldo Gabungan (${myVenues.length} Lokasi)</div>
            <div style="font-size:19px;font-weight:800;color:var(--ink);font-variant-numeric:tabular-nums;">${rp(state.merchantWalletAvailable)}</div>
            <div style="font-size:11px;color:var(--ink-muted);">Escrow: ${rp(state.merchantWalletEscrow)}</div>
          </div>
          <button class="btn btn-primary btn-sm" id="btn-m-withdraw-quick">Tarik Dana</button>
        </div>

        <div class="card">
          <div class="card-title">Menu Kelola Venue</div>
          <div class="merchant-menu-grid">
            <button class="merchant-menu-tile" data-msub="locations">
              <span class="merchant-tile-icon" style="background:var(--accent-soft);color:var(--accent-ink);">${icon("layers")}</span>
              <span>Lokasi &amp; Jenis</span>
            </button>
            <button class="merchant-menu-tile" data-mtab="schedule">
              <span class="merchant-tile-icon" style="background:var(--ok-soft);color:var(--ok-ink);">${icon("ban")}</span>
              <span>Blokir Walk-In</span>
            </button>
            <button class="merchant-menu-tile" data-msub="checkin">
              <span class="merchant-tile-icon" style="background:var(--info-soft);color:var(--info-ink);">${icon("qr")}</span>
              <span>Scan Check-in</span>
            </button>
            <button class="merchant-menu-tile" data-msub="pricing">
              <span class="merchant-tile-icon" style="background:var(--warn-soft);color:var(--warn-ink);">${icon("wallet")}</span>
              <span>Harga Sibuk</span>
            </button>
            <button class="merchant-menu-tile" data-mtab="refunds">
              <span class="merchant-tile-icon" style="background:var(--accent-soft);color:var(--accent-ink);">${icon("refund")}</span>
              <span>Cek Refund (${st.refundPending})</span>
            </button>
            <button class="merchant-menu-tile" id="btn-m-emergency">
              <span class="merchant-tile-icon" style="background:var(--danger-soft);color:var(--danger-ink);">${icon("alert")}</span>
              <span>Tutup Darurat</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function renderMerchantLocationsSub() {
    const myVenues = getMerchantVenues();
    return `
      <header class="sub-header" style="justify-content:space-between;">
        <div style="display:flex;align-items:center;gap:10px;">
          <button class="back-btn" id="btn-m-back" aria-label="Kembali">${icon("back")}</button>
          <div style="font-size:14.5px;font-weight:700;">Lokasi &amp; Jenis Lapangan</div>
        </div>
        <button class="btn btn-primary btn-sm" id="btn-m-add-venue">+ Lokasi</button>
      </header>
      <div class="app-content pad-box">
        <div style="font-size:12px;color:var(--ink-muted);margin-bottom:10px;">
          Satu akun Mitra dapat mengelola banyak lokasi dan 1–3 jenis olahraga di tiap lokasi. Perubahan langsung tampil di APK Customer.
        </div>
        ${myVenues
          .map(
            (v, idx) => `
          <div class="card" style="${v.id === state.merchantVenueId ? "border-color:var(--accent);" : ""}">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
              <strong style="font-size:13.5px;">${idx + 1}. ${v.name}</strong>
              <span class="badge b-ok">Aktif</span>
            </div>
            <div style="font-size:11.5px;color:var(--ink-muted);margin-bottom:8px;">${v.city} • ${v.sports.length} Jenis Olahraga</div>
            ${v.sports
              .map((s) => {
                const cs = v.courts.filter((c) => c.sport === s);
                return `
                  <div style="background:var(--bg-canvas);border-radius:var(--radius-sm);padding:8px 10px;margin-bottom:6px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
                    <div>
                      <strong style="font-size:12px;">${D.sportLabels[s]}</strong>
                      <div style="font-size:11px;color:var(--ink-secondary);">${cs.map((c) => c.name).join(", ")}</div>
                    </div>
                    <span class="badge b-info">Komisi ${state.commissions[s]}%</span>
                  </div>
                `;
              })
              .join("")}
            <div style="display:flex;gap:8px;margin-top:8px;">
              <button class="btn btn-outline btn-sm" style="flex:1;" data-m-add-court="${v.id}">+ Tambah Jenis / Court</button>
              <button class="btn btn-dark btn-sm" data-m-use-venue="${v.id}">Kelola</button>
            </div>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  function renderMerchantSchedule() {
    const myVenues = getMerchantVenues();
    const venue = myVenues.find((v) => v.id === state.merchantVenueId) || myVenues[0];
    if (!venue.sports.includes(state.merchantSport)) {
      state.merchantSport = venue.sports[0];
    }
    const sportCourts = venue.courts.filter((c) => c.sport === state.merchantSport);
    const court = sportCourts.find((c) => c.id === state.merchantCourtId) || sportCourts[0];
    if (court) state.merchantCourtId = court.id;

    return `
      <header class="app-header">
        <div>
          <button id="btn-m-switch-venue" style="background:none;border:none;font-size:14.5px;font-weight:800;color:var(--ink);cursor:pointer;">
            ${venue.name} &#9662;
          </button>
          <div style="font-size:11px;color:var(--ink-muted);">Jadwal &amp; Blokir Walk-In</div>
        </div>
        <span class="badge b-info">Sinkron Live</span>
      </header>
      <div class="app-content pad-box">
        <div style="font-size:11px;font-weight:700;color:var(--ink-muted);margin-bottom:5px;">Jenis Olahraga di Lokasi Ini</div>
        <div class="court-tabs" style="margin-bottom:10px;">
          ${venue.sports
            .map(
              (s) => `<button class="court-tab ${s === state.merchantSport ? "active" : ""}" style="${s === state.merchantSport ? "background:var(--accent);border-color:var(--accent);" : ""}" data-msport="${s}">${D.sportLabels[s]}</button>`
            )
            .join("")}
        </div>

        <div class="court-tabs">
          ${sportCourts
            .map(
              (c) => `<button class="court-tab ${c.id === court.id ? "active" : ""}" data-mcourt="${c.id}">${c.name}</button>`
            )
            .join("")}
        </div>

        <div class="date-strip">
          ${D.dates
            .map(
              (d) => `
            <button class="date-pill ${d.id === state.merchantDateId ? "active" : ""}" data-mdate="${d.id}">
              <small>${d.day}</small><strong>${d.label}</strong>
            </button>
          `
            )
            .join("")}
        </div>

        ${D.slotTemplates
          .map((tpl) => {
            const info = getSlotInfo(court.id, state.merchantDateId, tpl.time);
            const price = getSlotPrice(court, state.merchantDateId, tpl.mult);
            let sub = `${rp(price)} • ${tpl.tier} (Kosong)`;
            let actionHtml = `<button class="btn btn-outline btn-sm" data-m-block="${tpl.time}">Blokir Walk-In</button>`;

            if (info.status === "walkin") {
              sub = `${info.by} • 0% komisi`;
              actionHtml = `<button class="btn btn-outline btn-sm" data-m-unblock="${tpl.time}">Buka Slot</button>`;
            } else if (info.status === "booked") {
              sub = `${info.by}`;
              actionHtml = `<button class="badge b-ok" style="border:none;cursor:pointer;" data-msub="checkin">Scan QR</button>`;
            } else if (info.status === "hold") {
              sub = `${info.by}`;
              actionHtml = `<span class="badge b-warn">Hold 15m</span>`;
            }

            return `
              <div class="merchant-slot-row">
                <div>
                  <div style="font-size:13px;font-weight:700;">${tpl.time}</div>
                  <div style="font-size:11px;color:var(--ink-muted);margin-top:2px;">${sub}</div>
                </div>
                ${actionHtml}
              </div>
            `;
          })
          .join("")}
      </div>
    `;
  }

  function renderMerchantRefunds() {
    return `
      <header class="app-header">
        <strong style="font-size:15px;">Persetujuan Refund</strong>
        <span class="badge b-warn">${state.merchantRefunds.filter((r) => r.status === "UNDER_REVIEW").length} Perlu Cek</span>
      </header>
      <div class="app-content pad-box">
        ${state.merchantRefunds
          .map(
            (r) => `
          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <strong style="font-size:13px;">${r.customer} (#${r.id})</strong>
              <span class="badge ${r.status === "APPROVED" ? "b-ok" : r.status === "REJECTED" ? "b-danger" : "b-warn"}">${r.status}</span>
            </div>
            <div style="font-size:12px;color:var(--ink-muted);margin-bottom:6px;">${r.venueName || "Kemang Sport Hub"} • ${r.court}<br/>${r.schedule} (H-${r.hoursBefore} jam)</div>
            <div style="font-size:12px;margin-bottom:10px;">
              Hak Refund: <b>${r.refundPercent}% (${rp(r.refundAmount)})</b><br/>
              Alasan: "${r.reason}"
            </div>
            ${
              r.status === "UNDER_REVIEW"
                ? `
              <div style="display:flex;gap:8px;">
                <button class="btn btn-ok btn-sm" style="flex:1;" data-m-refund-ok="${r.id}">Setujui</button>
                <button class="btn btn-outline-danger btn-sm" style="flex:1;" data-m-refund-no="${r.id}">Tolak</button>
              </div>
            `
                : ""
            }
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  function renderMerchantFinance() {
    const myVenues = getMerchantVenues();
    return `
      <header class="app-header">
        <strong style="font-size:15px;">Keuangan &amp; Tarik Dana</strong>
      </header>
      <div class="app-content pad-box">
        <div class="card">
          <div style="font-size:11.5px;color:var(--ink-muted);">Saldo Gabungan Bisa Ditarik (${myVenues.length} Lokasi)</div>
          <div style="font-size:23px;font-weight:800;color:var(--ok-ink);margin:4px 0;font-variant-numeric:tabular-nums;">${rp(state.merchantWalletAvailable)}</div>
          <div style="font-size:11.5px;color:var(--ink-muted);margin-bottom:12px;">Rekening: BCA •••• 7710 (PT Arena Sport Nusantara)</div>
          <button class="btn btn-primary btn-block" id="btn-withdraw-merchant">Tarik ke Rekening Bank</button>
        </div>

        <div class="card">
          <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:4px;">
            <span>Dana Ditahan (Escrow)</span><strong>${rp(state.merchantWalletEscrow)}</strong>
          </div>
          <div style="font-size:11.5px;color:var(--ink-muted);">Otomatis cair setelah jadwal main di seluruh cabang selesai.</div>
        </div>

        <div class="card">
          <div class="card-title">Rincian per Lokasi &amp; Olahraga</div>
          <div style="display:flex;justify-content:space-between;font-size:12.5px;padding:7px 0;border-bottom:1px solid var(--border);">
            <span>Kemang Sport Hub (Padel &amp; Futsal)</span><strong>Rp5.250.000</strong>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:12.5px;padding:7px 0;border-bottom:1px solid var(--border);">
            <span>BSD Arena Complex (Padel &amp; Mini Soccer)</span><strong>Rp3.200.000</strong>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:12.5px;padding:7px 0;">
            <span>Tamu Walk-In Semua Cabang (0% komisi)</span><strong>${rp(state.merchantWalkinRevenue)}</strong>
          </div>
        </div>
      </div>
    `;
  }

  function renderMerchantPricingSub() {
    const venue = getMerchantVenues().find((v) => v.id === state.merchantVenueId) || getMerchantVenues()[0];
    return `
      <header class="sub-header">
        <button class="back-btn" id="btn-m-back" aria-label="Kembali">${icon("back")}</button>
        <div>
          <div style="font-size:14.5px;font-weight:700;">Atur Harga Jam Sibuk</div>
          <div style="font-size:11px;color:var(--ink-muted);">${venue.name}</div>
        </div>
      </header>
      <div class="app-content pad-box">
        ${venue.sports
          .map((s) => {
            const firstCourt = venue.courts.find((c) => c.sport === s);
            const base = firstCourt ? firstCourt.basePrice : 150000;
            return `
              <div class="card">
                <div class="card-title">${D.sportLabels[s]} (Komisi ${state.commissions[s]}%)</div>
                <div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid var(--border);font-size:12px;">
                  <span>Pagi (07:00 – 12:00)</span><strong>${rp(base)}/jam</strong>
                </div>
                <div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid var(--border);font-size:12px;">
                  <span>Jam Sibuk (17:00 – 21:00)</span><strong style="color:var(--accent);">${rp(Math.round((base * 1.65) / 5000) * 5000)}/jam</strong>
                </div>
                <div style="display:flex;justify-content:space-between;padding:6px 0;font-size:12px;">
                  <span>Akhir Pekan</span><strong>+10% Otomatis</strong>
                </div>
              </div>
            `;
          })
          .join("")}
      </div>
    `;
  }

  function renderMerchantCheckinSub() {
    const confirmedList = state.bookings.filter((b) => b.status === "CONFIRMED");
    return `
      <header class="sub-header">
        <button class="back-btn" id="btn-m-back" aria-label="Kembali">${icon("back")}</button>
        <div style="font-size:14.5px;font-weight:700;">Scan QR Check-in Tamu</div>
      </header>
      <div class="app-content pad-box">
        <div class="card" style="text-align:center;">
          <div class="qr-box"><div class="qr-pattern"></div></div>
          <div style="font-size:12px;color:var(--ink-muted);">Arahkan kamera ke Tiket QR penyewa di APK Customer</div>
        </div>
        <div class="card">
          <div class="card-title">Tamu Terjadwal (Klik untuk Check-in)</div>
          ${confirmedList
            .map((b) => {
              const done = state.merchantCheckedInCodes.includes(b.id);
              return `
                <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--border);">
                  <div>
                    <div style="font-size:12.5px;font-weight:700;">${b.id}</div>
                    <div style="font-size:11px;color:var(--ink-muted);">${b.venueName} • ${b.courtName} • ${b.slots.join(", ")}</div>
                  </div>
                  ${
                    done
                      ? `<span class="badge b-ok">Sudah Hadir</span>`
                      : `<button class="btn btn-ok btn-sm" data-m-checkin="${b.id}">Check-in</button>`
                  }
                </div>
              `;
            })
            .join("")}
        </div>
      </div>
    `;
  }

  // =========================================================================
  // 3. WEB SUPPORT & SUPERADMIN (KOMPUTER / DESKTOP)
  // =========================================================================
  function renderSuperadminWeb() {
    const openDisputes = state.disputes.filter((d) => d.status === "OPEN").length;
    const pendingKyc = state.kycMerchants.filter((m) => m.status === "PENDING").length;

    return `
      <div class="desktop-stage">
        <div class="web-shell">
          <aside class="web-sidebar">
            <div class="web-sb-head">
              <div style="font-size:15px;font-weight:800;color:var(--ink);">jaga<span style="color:var(--accent);">.sport</span> HQ</div>
              <div style="font-size:11.5px;color:var(--ink-muted);">Web Support &amp; Superadmin</div>
            </div>
            <button class="web-sb-btn ${state.superTab === "monitor" ? "active" : ""}" data-stab="monitor">
              <span style="display:inline-flex;align-items:center;gap:8px;">${icon("activity")} Monitor Transaksi &amp; PG</span>
            </button>
            <button class="web-sb-btn ${state.superTab === "kyc" ? "active" : ""}" data-stab="kyc">
              <span style="display:inline-flex;align-items:center;gap:8px;">${icon("store")} Verifikasi Mitra (KYC)</span>
              <span class="badge b-info">${pendingKyc}</span>
            </button>
            <button class="web-sb-btn ${state.superTab === "commission" ? "active" : ""}" data-stab="commission">
              <span style="display:inline-flex;align-items:center;gap:8px;">${icon("wallet")} Komisi Platform</span>
            </button>
            <button class="web-sb-btn ${state.superTab === "disputes" ? "active" : ""}" data-stab="disputes">
              <span style="display:inline-flex;align-items:center;gap:8px;">${icon("scale")} Mediasi Sengketa</span>
              <span class="badge b-danger">${openDisputes}</span>
            </button>
          </aside>
          <main class="web-main">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;flex-wrap:wrap;gap:10px;">
              <div>
                <h2 style="font-size:19px;font-weight:800;">Pusat Kontrol Support &amp; Superadmin</h2>
                <p style="font-size:12.5px;color:var(--ink-muted);">Mengawasi transaksi multi-lokasi antara APK Customer dan APK Merchant langsung dari Web.</p>
              </div>
              <span class="badge b-ok">Webhook PG Aktif</span>
            </div>

            <div class="kpi-grid">
              <div class="kpi-card"><small>Transaksi Tercatat</small><h3>${state.bookings.length}</h3><span>Dari simulasi aktif</span></div>
              <div class="kpi-card"><small>Lokasi Venue Aktif</small><h3>${state.venues.length} Lokasi</h3><span>Multi-cabang &amp; multi-olahraga</span></div>
              <div class="kpi-card"><small>Komisi Default</small><h3>${state.commissions.PADEL}% / ${state.commissions.FUTSAL}%</h3><span>Padel / Futsal &amp; Mini Soccer</span></div>
              <div class="kpi-card"><small>Sengketa Terbuka</small><h3 style="color:var(--danger);">${openDisputes} Kasus</h3><span>Dana ditahan aman di Escrow</span></div>
            </div>

            ${
              state.superTab === "monitor"
                ? `
              <div class="card">
                <div class="card-title">Log Transaksi &amp; Webhook Payment Gateway</div>
                <table class="admin-table">
                  <thead><tr><th>Kode Booking</th><th>Venue &amp; Jam</th><th>Metode</th><th>Total</th><th>Status</th></tr></thead>
                  <tbody>
                    ${state.bookings
                      .map(
                        (b) => `
                      <tr>
                        <td><b>${b.id}</b></td>
                        <td>${b.venueName} (${b.slots.join(", ")})</td>
                        <td>${b.method}</td>
                        <td>${rp(b.total)}</td>
                        <td><span class="badge ${b.status === "CONFIRMED" ? "b-ok" : b.status === "EXPIRED" ? "b-muted" : "b-danger"}">${b.status}</span></td>
                      </tr>
                    `
                      )
                      .join("")}
                  </tbody>
                </table>
              </div>
            `
                : ""
            }

            ${
              state.superTab === "kyc"
                ? `
              <div class="card">
                <div class="card-title">Verifikasi Mitra &amp; Lokasi Baru (KYC)</div>
                <table class="admin-table">
                  <thead><tr><th>Mitra Venue</th><th>Kota &amp; Jenis</th><th>Rekening Pencairan</th><th>Status</th><th>Aksi</th></tr></thead>
                  <tbody>
                    ${state.kycMerchants
                      .map(
                        (m) => `
                      <tr>
                        <td><b>${m.name}</b></td>
                        <td>${m.city} • ${m.sport}</td>
                        <td>${m.bank}</td>
                        <td><span class="badge ${m.status === "VERIFIED" ? "b-ok" : "b-warn"}">${m.status}</span></td>
                        <td>
                          ${
                            m.status === "PENDING"
                              ? `<button class="btn btn-ok btn-sm" data-kyc-ok="${m.id}">Setujui Mitra</button>`
                              : `<span class="badge b-muted">Aktif di APK</span>`
                          }
                        </td>
                      </tr>
                    `
                      )
                      .join("")}
                  </tbody>
                </table>
              </div>
            `
                : ""
            }

            ${
              state.superTab === "disputes"
                ? `
              <div class="card">
                <div class="card-title">Meja Mediasi Sengketa</div>
                ${state.disputes
                  .map(
                    (d) => `
                  <div style="border:1px solid var(--border);border-radius:var(--radius-md);padding:14px;">
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                      <strong style="font-size:14px;">#${d.id} • ${d.venue} (${rp(d.amount)})</strong>
                      <span class="badge ${d.status === "OPEN" ? "b-danger" : "b-ok"}">${d.status}</span>
                    </div>
                    <div style="font-size:12px;color:var(--ink-muted);margin-bottom:10px;">Penyewa: ${d.customer} • ${d.schedule}</div>
                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px;">
                      <div style="background:var(--bg-canvas);border:1px solid var(--border);border-radius:var(--radius-sm);padding:10px;font-size:12px;">
                        <b>Klaim APK Customer:</b><br/>"${d.customerNote}"
                      </div>
                      <div style="background:var(--bg-canvas);border:1px solid var(--border);border-radius:var(--radius-sm);padding:10px;font-size:12px;">
                        <b>Tanggapan APK Merchant:</b><br/>"${d.merchantNote}"
                      </div>
                    </div>
                    ${
                      d.status === "OPEN"
                        ? `
                      <div style="display:flex;gap:8px;flex-wrap:wrap;">
                        <button class="btn btn-ok btn-sm" data-dispute-win="${d.id}">Menangkan Penyewa (Refund 100%)</button>
                        <button class="btn btn-outline btn-sm" data-dispute-lose="${d.id}">Menangkan Mitra</button>
                      </div>
                    `
                        : ""
                    }
                  </div>
                `
                  )
                  .join("")}
              </div>
            `
                : ""
            }

            ${
              state.superTab === "commission"
                ? `
              <div class="card">
                <div class="card-title">Pengaturan Komisi per Jenis Olahraga (%)</div>
                <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:12px;">
                  <div class="form-group">
                    <label for="comm-padel">Komisi Padel (%)</label>
                    <input type="number" id="comm-padel" class="form-control" value="${state.commissions.PADEL}" />
                  </div>
                  <div class="form-group">
                    <label for="comm-futsal">Komisi Futsal (%)</label>
                    <input type="number" id="comm-futsal" class="form-control" value="${state.commissions.FUTSAL}" />
                  </div>
                  <div class="form-group">
                    <label for="comm-mini">Komisi Mini Soccer (%)</label>
                    <input type="number" id="comm-mini" class="form-control" value="${state.commissions.MINI_SOCCER}" />
                  </div>
                </div>
                <button class="btn btn-dark btn-sm" id="btn-save-comm">Simpan Komisi</button>
              </div>
            `
                : ""
            }
          </main>
        </div>
      </div>
    `;
  }

  function renderModal() {
    if (!state.modal) return "";
    if (state.modal.type === "city") {
      return `
        <div class="modal-backdrop" id="modal-close-bg">
          <div class="modal-card">
            <strong style="font-size:15px;display:block;margin-bottom:10px;">Pilih Lokasi Kota</strong>
            <div style="display:flex;flex-direction:column;gap:8px;">
              ${D.cities
                .map(
                  (c) => `
                <button class="btn ${state.selectedCity === c ? "btn-primary" : "btn-outline"} btn-block" data-pick-city="${c}">${c}</button>
              `
                )
                .join("")}
            </div>
          </div>
        </div>
      `;
    }
    if (state.modal.type === "switch_venue") {
      const myVenues = getMerchantVenues();
      return `
        <div class="modal-backdrop" id="modal-close-bg">
          <div class="modal-card">
            <strong style="font-size:15px;display:block;margin-bottom:10px;">Pilih Lokasi Cabang</strong>
            <div style="display:flex;flex-direction:column;gap:8px;">
              ${myVenues
                .map(
                  (v) => `
                <button class="btn ${state.merchantVenueId === v.id ? "btn-primary" : "btn-outline"} btn-block" data-m-pick-venue="${v.id}">
                  ${v.name} (${v.sports.map((s) => D.sportLabels[s]).join(", ")})
                </button>
              `
                )
                .join("")}
            </div>
          </div>
        </div>
      `;
    }
    if (state.modal.type === "add_court") {
      const v = state.venues.find((x) => x.id === state.modal.venueId);
      return `
        <div class="modal-backdrop" id="modal-close-bg">
          <div class="modal-card">
            <strong style="font-size:15px;display:block;margin-bottom:4px;">Tambah Lapangan di ${v.name}</strong>
            <p style="font-size:12px;color:var(--ink-muted);margin-bottom:12px;">Bisa menambah jenis olahraga baru di tempat yang sama.</p>
            <div class="form-group">
              <label for="new-court-sport">Jenis Olahraga</label>
              <select id="new-court-sport" class="form-control">
                <option value="PADEL">Padel (Komisi ${state.commissions.PADEL}%)</option>
                <option value="FUTSAL">Futsal (Komisi ${state.commissions.FUTSAL}%)</option>
                <option value="MINI_SOCCER">Mini Soccer (Komisi ${state.commissions.MINI_SOCCER}%)</option>
              </select>
            </div>
            <div class="form-group">
              <label for="new-court-name">Nama Lapangan</label>
              <input id="new-court-name" class="form-control" value="Court Baru 1" />
            </div>
            <div class="form-group">
              <label for="new-court-price">Harga Mulai / Jam (Rp)</label>
              <input id="new-court-price" type="number" class="form-control" value="180000" />
            </div>
            <div style="display:flex;gap:8px;margin-top:12px;">
              <button class="btn btn-outline" style="flex:1;" id="btn-close-modal">Batal</button>
              <button class="btn btn-primary" style="flex:1;" id="btn-save-new-court">Simpan</button>
            </div>
          </div>
        </div>
      `;
    }
    if (state.modal.type === "add_venue") {
      return `
        <div class="modal-backdrop" id="modal-close-bg">
          <div class="modal-card">
            <strong style="font-size:15px;display:block;margin-bottom:10px;">Tambah Lokasi Cabang Baru</strong>
            <div class="form-group">
              <label for="new-venue-name">Nama Tempat / Venue</label>
              <input id="new-venue-name" class="form-control" value="Senayan Sport Corner" />
            </div>
            <div class="form-group">
              <label for="new-venue-city">Kota</label>
              <select id="new-venue-city" class="form-control">
                <option value="Jakarta Selatan">Jakarta Selatan</option>
                <option value="Tangerang">Tangerang</option>
                <option value="Bandung">Bandung</option>
              </select>
            </div>
            <div class="form-group">
              <label for="new-venue-sport">Jenis Olahraga Pertama</label>
              <select id="new-venue-sport" class="form-control">
                <option value="PADEL">Padel</option>
                <option value="FUTSAL">Futsal</option>
                <option value="MINI_SOCCER">Mini Soccer</option>
              </select>
            </div>
            <div style="display:flex;gap:8px;margin-top:12px;">
              <button class="btn btn-outline" style="flex:1;" id="btn-close-modal">Batal</button>
              <button class="btn btn-primary" style="flex:1;" id="btn-save-new-venue">Tambahkan</button>
            </div>
          </div>
        </div>
      `;
    }
    if (state.modal.type === "emergency") {
      return `
        <div class="modal-backdrop" id="modal-close-bg">
          <div class="modal-card">
            <strong style="font-size:15px;display:block;margin-bottom:6px;">Tutup Lapangan Darurat?</strong>
            <p style="font-size:12.5px;color:var(--ink-secondary);margin-bottom:14px;">
              Gunakan fitur ini jika hujan badai / mati lampu. Seluruh jadwal aktif cabang ini dibatalkan dan penyewa otomatis refund 100%.
            </p>
            <div style="display:flex;gap:8px;">
              <button class="btn btn-outline" style="flex:1;" id="btn-close-modal">Batal</button>
              <button class="btn btn-primary" style="flex:1;" id="btn-confirm-emergency">Tutup Sekarang</button>
            </div>
          </div>
        </div>
      `;
    }
    return "";
  }

  function render() {
    const app = document.getElementById("app");
    let view = renderTopBar();
    if (state.role === "customer") view += renderCustomerWebview();
    else if (state.role === "merchant") view += renderMerchantApk();
    else view += renderSuperadminWeb();
    view += renderModal();
    app.innerHTML = view;
    bindEvents();
  }

  function bindEvents() {
    document.querySelectorAll("[data-role]").forEach((el) => {
      el.onclick = () => {
        state.role = el.dataset.role;
        render();
      };
    });

    // Customer events
    document.querySelectorAll("[data-ctab]").forEach((el) => {
      el.onclick = () => {
        state.customerTab = el.dataset.ctab;
        state.customerSubpage = null;
        render();
      };
    });

    const searchInput = document.getElementById("input-search");
    if (searchInput) {
      searchInput.oninput = (e) => {
        state.searchQuery = e.target.value;
        const pos = searchInput.selectionStart;
        render();
        const fresh = document.getElementById("input-search");
        if (fresh) {
          fresh.focus();
          fresh.setSelectionRange(pos, pos);
        }
      };
    }

    document.querySelectorAll("[data-cat]").forEach((el) => {
      el.onclick = () => {
        state.selectedCategory = el.dataset.cat;
        render();
      };
    });

    const cityBtn = document.getElementById("btn-city-modal");
    if (cityBtn) {
      cityBtn.onclick = () => {
        state.modal = { type: "city" };
        render();
      };
    }

    document.querySelectorAll("[data-pick-city]").forEach((el) => {
      el.onclick = () => {
        state.selectedCity = el.dataset.pickCity;
        state.modal = null;
        render();
      };
    });

    const modalBg = document.getElementById("modal-close-bg");
    if (modalBg) {
      modalBg.onclick = (e) => {
        if (e.target === modalBg) {
          state.modal = null;
          render();
        }
      };
    }

    const closeModalBtn = document.getElementById("btn-close-modal");
    if (closeModalBtn) {
      closeModalBtn.onclick = () => {
        state.modal = null;
        render();
      };
    }

    document.querySelectorAll("[data-open-venue]").forEach((el) => {
      el.onclick = () => {
        state.selectedVenueId = el.dataset.openVenue;
        const v = state.venues.find((x) => x.id === state.selectedVenueId);
        state.selectedVenueSport =
          state.selectedCategory !== "ALL" && v.sports.includes(state.selectedCategory)
            ? state.selectedCategory
            : v.sports[0];
        const firstCourt = v.courts.find((c) => c.sport === state.selectedVenueSport) || v.courts[0];
        state.selectedCourtId = firstCourt.id;
        state.selectedSlots = [];
        state.customerSubpage = "detail";
        render();
      };
    });

    const backHome = document.getElementById("btn-back-home");
    if (backHome) {
      backHome.onclick = () => {
        state.customerSubpage = null;
        state.selectedSlots = [];
        render();
      };
    }

    document.querySelectorAll("[data-vsport]").forEach((el) => {
      el.onclick = () => {
        state.selectedVenueSport = el.dataset.vsport;
        const v = state.venues.find((x) => x.id === state.selectedVenueId);
        const firstCourt = v.courts.find((c) => c.sport === state.selectedVenueSport);
        if (firstCourt) state.selectedCourtId = firstCourt.id;
        state.selectedSlots = [];
        render();
      };
    });

    document.querySelectorAll("[data-court]").forEach((el) => {
      el.onclick = () => {
        state.selectedCourtId = el.dataset.court;
        state.selectedSlots = [];
        render();
      };
    });

    document.querySelectorAll("[data-date]").forEach((el) => {
      el.onclick = () => {
        state.selectedDateId = el.dataset.date;
        state.selectedSlots = [];
        render();
      };
    });

    document.querySelectorAll("[data-slot-time]").forEach((el) => {
      el.onclick = () => {
        if (el.dataset.slotStatus !== "available") return;
        const time = el.dataset.slotTime;
        const price = Number(el.dataset.slotPrice);
        const idx = state.selectedSlots.findIndex((s) => s.time === time);
        if (idx >= 0) state.selectedSlots.splice(idx, 1);
        else state.selectedSlots.push({ time, price });
        render();
      };
    });

    const goCheckout = document.getElementById("btn-go-checkout");
    if (goCheckout) {
      goCheckout.onclick = () => {
        const venue = state.venues.find((v) => v.id === state.selectedVenueId);
        const court = venue.courts.find((c) => c.id === state.selectedCourtId);
        const dObj = D.dates.find((d) => d.id === state.selectedDateId);
        const price = state.selectedSlots.reduce((a, b) => a + b.price, 0);
        const slotNames = state.selectedSlots.map((s) => s.time);

        slotNames.forEach((s) => {
          state.slotState[slotKey(court.id, state.selectedDateId, s)] = {
            status: "hold",
            by: "Dikunci Anda (15m)"
          };
        });

        state.pendingBooking = {
          id: "INV-20261205-" + String(Math.floor(1000 + Math.random() * 9000)),
          venueId: venue.id,
          venueName: venue.name,
          courtId: court.id,
          courtName: court.name,
          date: state.selectedDateId,
          dateLabel: `${dObj.day}, ${dObj.label} 2026`,
          slots: slotNames,
          price,
          fee: D.convenienceFee,
          total: price + D.convenienceFee,
          method: state.paymentMethod,
          status: "PENDING_PAYMENT",
          hoursUntilMatch: 30,
          refund: null
        };
        state.selectedSlots = [];
        state.customerSubpage = "checkout";
        startCountdown();
        showToast("Jadwal dikunci sementara selama 15 menit.");
        render();
      };
    }

    const cancelCheckout = document.getElementById("btn-cancel-checkout");
    if (cancelCheckout) cancelCheckout.onclick = expirePendingBooking;

    document.querySelectorAll("[data-pay]").forEach((el) => {
      el.onclick = () => {
        state.paymentMethod = el.dataset.pay;
        if (state.pendingBooking) state.pendingBooking.method = state.paymentMethod;
        render();
      };
    });

    const simPaid = document.getElementById("btn-sim-paid");
    if (simPaid) simPaid.onclick = confirmPendingBooking;

    const simExpire = document.getElementById("btn-sim-expire");
    if (simExpire) simExpire.onclick = expirePendingBooking;

    document.querySelectorAll("[data-open-ticket]").forEach((el) => {
      el.onclick = () => {
        state.selectedTicketId = el.dataset.openTicket;
        state.customerSubpage = "ticket_detail";
        render();
      };
    });

    const backTickets = document.getElementById("btn-back-tickets");
    if (backTickets) {
      backTickets.onclick = () => {
        state.customerSubpage = null;
        state.customerTab = "tickets";
        render();
      };
    }

    const openRefundForm = document.getElementById("btn-open-refund-form");
    if (openRefundForm) {
      openRefundForm.onclick = () => {
        state.customerSubpage = "refund_form";
        render();
      };
    }

    const backTicketDetail = document.getElementById("btn-back-ticket-detail");
    if (backTicketDetail) {
      backTicketDetail.onclick = () => {
        state.customerSubpage = "ticket_detail";
        render();
      };
    }

    document.querySelectorAll("[data-rmethod]").forEach((el) => {
      el.onclick = () => {
        state.refundMethod = el.dataset.rmethod;
        render();
      };
    });

    const rReasonInput = document.getElementById("input-refund-reason");
    if (rReasonInput) rReasonInput.oninput = (e) => (state.refundReason = e.target.value);

    const submitRefund = document.getElementById("btn-submit-refund");
    if (submitRefund) {
      submitRefund.onclick = () => {
        const b = state.bookings.find((x) => x.id === state.selectedTicketId);
        if (!b) return;
        const isFull = b.hoursUntilMatch >= 24;
        const pct = isFull ? 100 : 50;
        const rawAmt = Math.round((b.price * pct) / 100);
        const finalAmt = state.refundMethod === "IN_APP" ? rawAmt : Math.max(0, rawAmt - 2500);

        b.slots.forEach((s) => {
          delete state.slotState[slotKey(b.courtId, b.date, s)];
        });
        b.status = "CANCELLED";

        if (isFull) {
          if (state.refundMethod === "IN_APP") state.walletBalance += finalAmt;
          state.merchantWalletEscrow = Math.max(0, state.merchantWalletEscrow - b.price);
          b.refund = {
            percent: pct,
            amount: finalAmt,
            target: state.refundMethod === "IN_APP" ? "Saldo Aplikasi" : state.refundBank,
            status: "COMPLETED",
            ref: "DISB-" + Math.floor(100000 + Math.random() * 900000)
          };
          showToast("Refund 100% disetujui otomatis. Jadwal dibuka kembali.");
        } else {
          b.refund = {
            percent: pct,
            amount: finalAmt,
            target: state.refundMethod === "IN_APP" ? "Saldo Aplikasi" : state.refundBank,
            status: "UNDER_REVIEW",
            ref: "-"
          };
          state.merchantRefunds.unshift({
            id: "RFD-" + Math.floor(1000 + Math.random() * 9000),
            customer: "Budi Santoso",
            venueName: b.venueName,
            court: b.courtName,
            schedule: `${b.dateLabel} • ${b.slots.join(", ")}`,
            hoursBefore: b.hoursUntilMatch,
            paidAmount: b.price,
            refundPercent: pct,
            refundAmount: finalAmt,
            reason: state.refundReason,
            status: "UNDER_REVIEW"
          });
          showToast("Pengajuan pembatalan dikirim ke APK Merchant.");
        }
        state.customerSubpage = "ticket_detail";
        render();
      };
    }

    // Merchant APK events
    document.querySelectorAll("[data-mtab]").forEach((el) => {
      el.onclick = () => {
        state.merchantTab = el.dataset.mtab;
        state.merchantSubpage = null;
        render();
      };
    });

    document.querySelectorAll("[data-msub]").forEach((el) => {
      el.onclick = () => {
        state.merchantSubpage = el.dataset.msub;
        render();
      };
    });

    const mBack = document.getElementById("btn-m-back");
    if (mBack) {
      mBack.onclick = () => {
        state.merchantSubpage = null;
        render();
      };
    }

    const switchVenueBtn = document.getElementById("btn-m-switch-venue");
    if (switchVenueBtn) {
      switchVenueBtn.onclick = () => {
        state.modal = { type: "switch_venue" };
        render();
      };
    }

    document.querySelectorAll("[data-m-pick-venue]").forEach((el) => {
      el.onclick = () => {
        state.merchantVenueId = el.dataset.mPickVenue;
        const v = state.venues.find((x) => x.id === state.merchantVenueId);
        state.merchantSport = v.sports[0];
        state.merchantCourtId = v.courts[0].id;
        state.modal = null;
        render();
      };
    });

    document.querySelectorAll("[data-m-use-venue]").forEach((el) => {
      el.onclick = () => {
        state.merchantVenueId = el.dataset.mUseVenue;
        const v = state.venues.find((x) => x.id === state.merchantVenueId);
        state.merchantSport = v.sports[0];
        state.merchantCourtId = v.courts[0].id;
        state.merchantSubpage = null;
        state.merchantTab = "store";
        render();
      };
    });

    document.querySelectorAll("[data-m-add-court]").forEach((el) => {
      el.onclick = () => {
        state.modal = { type: "add_court", venueId: el.dataset.mAddCourt };
        render();
      };
    });

    const saveNewCourt = document.getElementById("btn-save-new-court");
    if (saveNewCourt) {
      saveNewCourt.onclick = () => {
        const v = state.venues.find((x) => x.id === state.modal.venueId);
        const sport = document.getElementById("new-court-sport").value;
        const name = document.getElementById("new-court-name").value.trim() || "Court Baru";
        const basePrice = Number(document.getElementById("new-court-price").value || 150000);
        if (!v.sports.includes(sport)) v.sports.push(sport);
        v.courts.push({
          id: "c" + Date.now(),
          sport,
          name,
          surface: "Standard Pro",
          basePrice
        });
        state.modal = null;
        showToast(`${D.sportLabels[sport]} (${name}) ditambahkan ke ${v.name}!`);
        render();
      };
    }

    const addVenueBtn = document.getElementById("btn-m-add-venue");
    if (addVenueBtn) {
      addVenueBtn.onclick = () => {
        state.modal = { type: "add_venue" };
        render();
      };
    }

    const saveNewVenue = document.getElementById("btn-save-new-venue");
    if (saveNewVenue) {
      saveNewVenue.onclick = () => {
        const name = document.getElementById("new-venue-name").value.trim() || "Cabang Baru";
        const city = document.getElementById("new-venue-city").value;
        const sport = document.getElementById("new-venue-sport").value;
        const img =
          sport === "PADEL"
            ? "assets/images/venue-padel.png"
            : sport === "FUTSAL"
            ? "assets/images/venue-futsal.png"
            : "assets/images/venue-minisoccer.png";
        const newId = "v" + Date.now();
        state.venues.push({
          id: newId,
          merchantId: state.merchantId,
          name,
          sports: [sport],
          city,
          address: `Lokasi Cabang Baru, ${city}`,
          distance: "2.0 km",
          rating: "5.0",
          reviews: 1,
          image: img,
          facilities: ["Parkir Luas", "Toilet", "Mushola"],
          courts: [
            {
              id: "c" + Date.now(),
              sport,
              name: `${D.sportLabels[sport]} Court 1`,
              surface: "Pro Surface",
              basePrice: sport === "MINI_SOCCER" ? 400000 : 150000
            }
          ]
        });
        state.merchantVenueId = newId;
        state.modal = null;
        showToast(`Lokasi baru "${name}" berhasil ditambahkan dan langsung tampil di APK Customer!`);
        render();
      };
    }

    const emergencyBtn = document.getElementById("btn-m-emergency");
    if (emergencyBtn) {
      emergencyBtn.onclick = () => {
        state.modal = { type: "emergency" };
        render();
      };
    }

    const confirmEmergency = document.getElementById("btn-confirm-emergency");
    if (confirmEmergency) {
      confirmEmergency.onclick = () => {
        state.merchantVenueOpenMap[state.merchantVenueId] = false;
        state.modal = null;
        showToast("Tutup darurat aktif untuk cabang ini. Penyewa terdampak refund 100%.");
        render();
      };
    }

    document.querySelectorAll("[data-msport]").forEach((el) => {
      el.onclick = () => {
        state.merchantSport = el.dataset.msport;
        const v = state.venues.find((x) => x.id === state.merchantVenueId);
        const firstCourt = v.courts.find((c) => c.sport === state.merchantSport);
        if (firstCourt) state.merchantCourtId = firstCourt.id;
        render();
      };
    });

    document.querySelectorAll("[data-mcourt]").forEach((el) => {
      el.onclick = () => {
        state.merchantCourtId = el.dataset.mcourt;
        render();
      };
    });

    document.querySelectorAll("[data-mdate]").forEach((el) => {
      el.onclick = () => {
        state.merchantDateId = el.dataset.mdate;
        render();
      };
    });

    document.querySelectorAll("[data-m-block]").forEach((el) => {
      el.onclick = () => {
        const time = el.dataset.mBlock;
        state.slotState[slotKey(state.merchantCourtId, state.merchantDateId, time)] = {
          status: "walkin",
          by: "Tamu Walk-In (Kasir)"
        };
        showToast(`Jam ${time} diblokir Walk-In. Sinkron ke APK Customer!`);
        render();
      };
    });

    document.querySelectorAll("[data-m-unblock]").forEach((el) => {
      el.onclick = () => {
        const time = el.dataset.mUnblock;
        delete state.slotState[slotKey(state.merchantCourtId, state.merchantDateId, time)];
        showToast(`Blokir Walk-In jam ${time} dibuka kembali.`);
        render();
      };
    });

    const withdrawHandler = () => {
      if (state.merchantWalletAvailable <= 0) return showToast("Saldo siap tarik kosong.");
      showToast(`Pencairan ${rp(state.merchantWalletAvailable)} dikirim ke rekening BCA Mitra.`);
      state.merchantWalletAvailable = 0;
      render();
    };
    const wBtn1 = document.getElementById("btn-withdraw-merchant");
    const wBtn2 = document.getElementById("btn-m-withdraw-quick");
    if (wBtn1) wBtn1.onclick = withdrawHandler;
    if (wBtn2) wBtn2.onclick = withdrawHandler;

    document.querySelectorAll("[data-m-refund-ok]").forEach((el) => {
      el.onclick = () => {
        const r = state.merchantRefunds.find((x) => x.id === el.dataset.mRefundOk);
        if (r) r.status = "APPROVED";
        showToast(`Refund #${r.id} disetujui & diproses via Payment Gateway.`);
        render();
      };
    });

    document.querySelectorAll("[data-m-refund-no]").forEach((el) => {
      el.onclick = () => {
        const r = state.merchantRefunds.find((x) => x.id === el.dataset.mRefundNo);
        if (r) r.status = "REJECTED";
        showToast(`Refund #${r.id} ditolak.`);
        render();
      };
    });

    document.querySelectorAll("[data-m-checkin]").forEach((el) => {
      el.onclick = () => {
        const id = el.dataset.mCheckin;
        if (!state.merchantCheckedInCodes.includes(id)) state.merchantCheckedInCodes.push(id);
        showToast(`Tiket ${id} berhasil Check-in!`);
        render();
      };
    });

    // Superadmin Web events
    document.querySelectorAll("[data-stab]").forEach((el) => {
      el.onclick = () => {
        state.superTab = el.dataset.stab;
        render();
      };
    });

    document.querySelectorAll("[data-kyc-ok]").forEach((el) => {
      el.onclick = () => {
        const m = state.kycMerchants.find((x) => x.id === el.dataset.kycOk);
        if (m) m.status = "VERIFIED";
        showToast(`${m.name} terverifikasi & aktif di APK.`);
        render();
      };
    });

    document.querySelectorAll("[data-dispute-win]").forEach((el) => {
      el.onclick = () => {
        const d = state.disputes.find((x) => x.id === el.dataset.disputeWin);
        if (d) d.status = "RESOLVED_CUSTOMER_REFUND";
        showToast(`Sengketa #${d.id}: Dana dikembalikan 100% ke penyewa.`);
        render();
      };
    });

    document.querySelectorAll("[data-dispute-lose]").forEach((el) => {
      el.onclick = () => {
        const d = state.disputes.find((x) => x.id === el.dataset.disputeLose);
        if (d) d.status = "RESOLVED_MERCHANT";
        showToast(`Sengketa #${d.id}: Dana diteruskan ke Mitra.`);
        render();
      };
    });

    const saveComm = document.getElementById("btn-save-comm");
    if (saveComm) {
      saveComm.onclick = () => {
        state.commissions.PADEL = Number(document.getElementById("comm-padel").value || 6);
        state.commissions.FUTSAL = Number(document.getElementById("comm-futsal").value || 5);
        state.commissions.MINI_SOCCER = Number(document.getElementById("comm-mini").value || 5);
        showToast("Tarif komisi platform disimpan.");
        render();
      };
    }
  }

  render();
})();
