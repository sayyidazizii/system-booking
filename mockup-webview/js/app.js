(function () {
  const D = window.MOCK_DATA;

  const ICONS = {
    home: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"/></svg>',
    search: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7.5"/><path d="m20 20-3.5-3.5"/></svg>',
    ticket: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4V9Z"/><path d="M13 7v10"/></svg>',
    user: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20a8 8 0 0 1 16 0"/></svg>',
    store: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9 5 4h14l2 5"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>',
    layers: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z"/><path d="m3 12 9 4.5 9-4.5"/><path d="m3 16.5 9 4.5 9-4.5"/></svg>',
    qr: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM19 14v5h-5"/></svg>',
    alert: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5h.01"/></svg>',
    pin: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    star: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" class="ic-star"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.7 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/></svg>',
    back: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',
    calendar: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="20" height="20" rx="3"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
    ban: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/></svg>',
    wallet: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M16 12h5"/></svg>',
    refund: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
    scale: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M5 7h14M5 7l-2 6h4l-2-6ZM19 7l-2 6h4l-2-6Z"/></svg>',
    activity: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
    bell: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10.3 20a1.9 1.9 0 0 0 3.4 0"/></svg>',
    chev: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
    chevDown: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
    clock: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    filter: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M7 12h10M10 18h4"/></svg>',
    shield: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6l-8-3Z"/><path d="m9 12 2 2 4-4"/></svg>',
    help: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.4M12 17h.01"/></svg>',
    bank: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10 12 4l9 6"/><path d="M5 10v8M9.7 10v8M14.3 10v8M19 10v8M3 20h18"/></svg>',
    map: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m9 4-6 2.5v13.5l6-2.5 6 2.5 6-2.5v-13.5l-6 2.5-6-2.5Z"/><path d="M9 4v13.5M15 6.5V20"/></svg>',
    padel: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="14" cy="9" rx="6" ry="6.5"/><path d="M10 13.6 4 20"/><circle cx="19" cy="19" r="2"/></svg>',
    ball: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m12 7 4 3-1.5 4.5h-5L8 10l4-3Z"/><path d="M12 3v4M21 10.5l-5-.5M17.5 19.5l-3-5M6.5 19.5l3-5M3 10.5l5-.5"/></svg>',
    pitch: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M12 5v14"/><circle cx="12" cy="12" r="2.5"/><path d="M3 9.5h3v5H3M21 9.5h-3v5h3"/></svg>',
    grid: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/></svg>',
    plus: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>',
    locate: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>',
    arrowRight: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    arrowUpRight: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>',
    heart: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg>',
    heartFill: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path fill="currentColor" d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg>',
    sun: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/></svg>'
  };

  function icon(name) {
    return ICONS[name] || "";
  }

  function statusBar(variant) {
    return `
      <div class="status-bar ${variant || ""}" aria-hidden="true">
        <span>09:41</span>
        <span class="sb-icons">
          <svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor"><rect x="0" y="7" width="3" height="4" rx="1"/><rect x="4.5" y="5" width="3" height="6" rx="1"/><rect x="9" y="2.5" width="3" height="8.5" rx="1"/><rect x="13.5" y="0" width="3" height="11" rx="1"/></svg>
          <svg width="15" height="11" viewBox="0 0 15 11" fill="currentColor"><path d="M7.5 2.2c2 0 3.9.8 5.3 2.1l1.1-1.1A9 9 0 0 0 7.5.6 9 9 0 0 0 1.1 3.2l1.1 1.1a7.5 7.5 0 0 1 5.3-2.1Zm0 3.2c1.1 0 2.2.4 3 1.2l1.1-1.1a5.9 5.9 0 0 0-8.2 0l1.1 1.1c.8-.8 1.9-1.2 3-1.2Zm0 3.1-1.6 1.6L7.5 11l1.6-1.9-1.6-1.6Z"/></svg>
          <svg width="26" height="12" viewBox="0 0 26 12" fill="none"><rect x="0.5" y="0.5" width="22" height="11" rx="3.5" stroke="currentColor" opacity="0.4"/><rect x="2" y="2" width="17" height="8" rx="2" fill="currentColor"/><rect x="23.5" y="4" width="1.8" height="4" rx="0.9" fill="currentColor" opacity="0.5"/></svg>
        </span>
      </div>
    `;
  }

  function qrBox(seedText) {
    const n = 25;
    let s = 0;
    String(seedText || "jaga").split("").forEach((ch) => (s = (s * 31 + ch.charCodeAt(0)) % 233280));
    const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    const inFinder = (x, y) => (x < 8 && y < 8) || (x >= n - 8 && y < 8) || (x < 8 && y >= n - 8);
    let cells = "";
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        if (!inFinder(x, y) && rnd() > 0.5) cells += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
      }
    }
    const finder = (x, y) =>
      `<rect x="${x + 0.5}" y="${y + 0.5}" width="6" height="6" fill="none" stroke="currentColor" stroke-width="1"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3"/>`;
    return `<div class="qr-box"><svg viewBox="0 0 ${n} ${n}" fill="currentColor" shape-rendering="crispEdges" role="img" aria-label="Kode QR">${finder(0, 0)}${finder(n - 7, 0)}${finder(0, n - 7)}${cells}</svg></div>`;
  }

  function navItem(attr, value, active, ic, label) {
    return `<button class="nav-item ${active ? "active" : ""}" ${attr}="${value}" aria-label="${label}" ${active ? 'aria-current="page"' : ""}><span class="nav-ic">${icon(ic)}</span><span class="nav-label">${label}</span></button>`;
  }

  const state = {
    role: "customer",
    customerTab: "home",
    customerSubpage: "welcome",
    favorites: [],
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
    modal: null,

    // Map search
    mapSelectedVenueId: null,
    mapView: null,
    mapFocus: null,
    mapInstance: null,
    detailFrom: null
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
    const sub = state.customerSubpage;
    const tab = state.customerTab;

    if (sub === "welcome") bodyHtml = renderWelcome();
    else if (sub === "detail") bodyHtml = renderVenueDetail();
    else if (sub === "map") bodyHtml = renderMapSearch();
    else if (sub === "checkout") bodyHtml = renderCheckout();
    else if (sub === "ticket_detail") bodyHtml = renderTicketDetail();
    else if (sub === "refund_form") bodyHtml = renderRefundForm();
    else if (tab === "home") bodyHtml = renderCustomerHome();
    else if (tab === "venues") bodyHtml = renderCustomerVenues();
    else if (tab === "tickets") bodyHtml = renderCustomerTickets();
    else if (tab === "account") bodyHtml = renderCustomerAccount();

    // Venue detail draws its own status bar over the hero photo
    let bar = "";
    if (sub !== "detail" && sub !== "welcome") {
      const darkTop = !sub && tab === "account";
      bar = statusBar(darkTop ? "dark" : "");
    }

    const bottomNavHtml = showBottomNav
      ? `
        <nav class="bottom-nav" aria-label="Navigasi APK Customer">
          ${navItem("data-ctab", "home", tab === "home", "home", "Beranda")}
          ${navItem("data-ctab", "venues", tab === "venues", "search", "Jelajah")}
          ${navItem("data-ctab", "tickets", tab === "tickets", "ticket", "Tiket")}
          ${navItem("data-ctab", "account", tab === "account", "user", "Akun")}
        </nav>
      `
      : "";

    return `
      <div class="webview-stage">
        <main class="webview-shell">
          ${bar}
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
            <span>${c.label}</span>
          </button>
        `
          )
          .join("")}
      </div>
    `;
  }

  // ---- Distance helpers (from the simulated GPS position) -----------------
  function distanceKm(v) {
    const u = D.userLocation;
    const rad = (d) => (d * Math.PI) / 180;
    const dLat = rad(v.lat - u.lat);
    const dLng = rad(v.lng - u.lng);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(rad(u.lat)) * Math.cos(rad(v.lat)) * Math.sin(dLng / 2) ** 2;
    return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function distanceLabel(v) {
    const km = distanceKm(v);
    return km < 1 ? `${Math.round(km * 1000)} m` : `${km.toFixed(km < 10 ? 1 : 0).replace(".", ",")} km`;
  }

  function shortPrice(n) {
    return n >= 1000 ? `${Math.round(n / 1000)}rb` : String(n);
  }

  function byDistance(list) {
    return [...list].sort((a, b) => distanceKm(a) - distanceKm(b));
  }

  const SERVICES = [
    { label: "Padel", ic: "padel", attr: 'data-open-map data-map-cat="PADEL"' },
    { label: "Futsal", ic: "ball", attr: 'data-open-map data-map-cat="FUTSAL"' },
    { label: "Mini Soccer", ic: "pitch", attr: 'data-open-map data-map-cat="MINI_SOCCER"' },
    { label: "Peta", ic: "map", attr: 'data-open-map data-map-cat="ALL"', strong: true },
    { label: "Semua Venue", ic: "grid", attr: 'data-ctab="venues"' },
    { label: "Tiket", ic: "ticket", attr: 'data-ctab="tickets"' },
    { label: "Saldo", ic: "wallet", attr: 'data-ctab="account"' },
    { label: "Bantuan", ic: "help", attr: 'data-ctab="account"' }
  ];

  function renderWelcome() {
    return `
      <div class="welcome">
        <div class="welcome-media">
          ${statusBar("overlay")}
          <img src="assets/images/welcome-hero.jpg" alt="" />
          <img class="welcome-logo" src="assets/logo-sportbook-light.svg" alt="jaga.sport" />
        </div>
        <div class="welcome-panel">
          <h1>Main lebih teratur</h1>
          <p>Cari lapangan, pilih jam kosong, bayar, dan langsung dapat tiket.</p>
          <button class="btn btn-dark btn-pill" id="btn-welcome-start">Mulai ${icon("arrowRight")}</button>
        </div>
      </div>
    `;
  }

  function renderCustomerHome() {
    const filtered = getFilteredVenues();
    const nearest = byDistance(state.venues).slice(0, 4);
    return `
      <header class="gx-head">
        <div class="gx-hello">
          <span>Halo, Budi</span>
          <button class="gx-loc" id="btn-city-modal">${icon("pin")} ${state.selectedCity === "Semua Kota" ? D.userLocation.label : state.selectedCity} ${icon("chevDown")}</button>
        </div>
        <button class="gx-avatar" data-ctab="account" aria-label="Akun">BS</button>
      </header>
      <div class="app-content">
        <div class="gx-search-wrap">
          <button class="gx-search" data-open-map data-map-cat="ALL">
            ${icon("search")}<span>Cari venue atau olahraga</span>
          </button>
        </div>

        <section class="wallet">
          <button class="wallet-bal" data-ctab="account">
            <span class="wallet-name">${icon("wallet")} Saldo</span>
            <strong>${rp(state.walletBalance)}</strong>
          </button>
          <div class="wallet-acts">
            <button class="wallet-act" data-ctab="account"><span>${icon("plus")}</span>Isi</button>
            <button class="wallet-act" data-ctab="tickets"><span>${icon("qr")}</span>Bayar</button>
            <button class="wallet-act" data-ctab="tickets"><span>${icon("refund")}</span>Riwayat</button>
          </div>
        </section>

        <section class="svc-grid" aria-label="Layanan">
          ${SERVICES.map(
            (s) => `
            <button class="svc" ${s.attr}>
              <span class="svc-ic ${s.strong ? "strong" : ""}">${icon(s.ic)}</span>
              <span class="svc-label">${s.label}</span>
            </button>
          `
          ).join("")}
        </section>

        <div class="sec-head" style="padding-top:8px;padding-bottom:0;">
          <h2>Promo buat kamu</h2>
        </div>
        <div class="promo-wrap">
          <div class="promo-track">
            <article class="promo-card" data-open-venue="v3">
              <img src="assets/images/promo-night-futsal.jpg" alt="" />
              <div class="promo-copy">
                <strong>Liga malam futsal</strong>
                <span>Main jam 21.00 ke atas di Pancoran Sport Center</span>
              </div>
            </article>
            <article class="promo-card" data-open-venue="v4">
              <img src="assets/images/promo-morning.jpg" alt="" />
              <div class="promo-copy">
                <strong>Pagi lebih hemat</strong>
                <span>Harga normal sebelum jam 10.00 di semua lapangan</span>
              </div>
            </article>
          </div>
        </div>

        <div class="sec-head">
          <div>
            <h2>Venue terdekat</h2>
            <p>Dari ${D.userLocation.label}</p>
          </div>
          <button class="sec-link" data-open-map data-map-cat="ALL">Lihat peta</button>
        </div>
        <div class="near-track">
          ${nearest
            .map(
              (v) => `
            <article class="near-card" data-open-venue="${v.id}">
              <img src="${v.image}" alt="" loading="lazy" />
              <div class="near-body">
                <strong>${v.name}</strong>
                <span>${distanceLabel(v)}, ${icon("star")} ${v.rating}</span>
                <b>${rp(getVenueMinPrice(v, "ALL"))}<small> /jam</small></b>
              </div>
            </article>
          `
            )
            .join("")}
        </div>

        <div class="sec-head">
          <div>
            <h2>Populer minggu ini</h2>
            <p>${filtered.length} venue${state.selectedCity !== "Semua Kota" ? ` di ${state.selectedCity}` : ""}</p>
          </div>
          <button class="sec-link" data-ctab="venues">Lihat semua</button>
        </div>
        <div class="v-list">
          ${
            filtered.length === 0
              ? `<div class="card" style="text-align:center;color:var(--ink-muted);">Tidak ada venue yang cocok dengan filter ini.</div>`
              : filtered.map((v) => renderVenueCard(v)).join("")
          }
        </div>
      </div>
    `;
  }

  // ---- Search on map --------------------------------------------------------
  function renderMapSearch() {
    const list = byDistance(getFilteredVenues());
    if (!list.some((v) => v.id === state.mapSelectedVenueId)) {
      state.mapSelectedVenueId = list.length ? list[0].id : null;
    }
    return `
      <div class="map-screen">
        <div id="venue-map" class="map-canvas" role="region" aria-label="Peta venue"></div>

        <div class="map-top">
          <button class="back-btn map-back" id="btn-map-back" aria-label="Kembali">${icon("back")}</button>
          <label class="search-box map-search">
            ${icon("search")}
            <input type="text" id="input-search" placeholder="Cari venue di peta" value="${state.searchQuery}" />
          </label>
        </div>
        <div class="map-chips">${renderCategoryStrip()}</div>

        <button class="map-locate" id="btn-map-locate" aria-label="Ke lokasi saya">${icon("locate")}</button>

        <section class="map-sheet" aria-label="Hasil pencarian">
          <div class="sheet-handle" aria-hidden="true"></div>
          <div class="sheet-head">
            <h2>${list.length} venue ditemukan</h2>
            <span>Urut dari yang terdekat</span>
          </div>
          <div class="sheet-list">
            ${
              list.length === 0
                ? `<div class="map-empty">Belum ada venue yang cocok. Coba olahraga lain atau hapus kata kunci.</div>`
                : list
                    .map((v) => {
                      const on = v.id === state.mapSelectedVenueId;
                      return `
                <article class="map-row ${on ? "on" : ""}" data-map-pick="${v.id}">
                  <img src="${v.image}" alt="" loading="lazy" />
                  <div class="map-row-body">
                    <strong>${v.name}</strong>
                    <span>${distanceLabel(v)}, ${v.sports.map((s) => D.sportLabels[s]).join(" dan ")}</span>
                    <span class="map-row-price">${icon("star")} ${v.rating}<b>${rp(getVenueMinPrice(v, state.selectedCategory))}/jam</b></span>
                  </div>
                  ${on ? `<button class="btn btn-primary btn-sm" data-open-venue="${v.id}">Pilih</button>` : ""}
                </article>
              `;
                    })
                    .join("")
            }
            <div class="map-credit">Peta &copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a></div>
          </div>
        </section>
      </div>
    `;
  }

  function mountMap() {
    const el = document.getElementById("venue-map");
    if (!el) return;
    if (!window.L) {
      el.innerHTML = `<div class="map-empty" style="padding-top:140px;">Peta butuh koneksi internet untuk dimuat.</div>`;
      return;
    }
    const list = byDistance(getFilteredVenues());
    const sheetPx = Math.round(el.clientHeight * 0.44);
    const map = L.map(el, { zoomControl: false, attributionControl: false });
    state.mapInstance = map;
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19 }).addTo(map);

    const u = D.userLocation;
    L.marker([u.lat, u.lng], {
      icon: L.divIcon({ className: "me-pin", html: "<span></span>", iconSize: [22, 22], iconAnchor: [11, 11] }),
      keyboard: false
    }).addTo(map);

    list.forEach((v) => {
      const on = v.id === state.mapSelectedVenueId;
      const m = L.marker([v.lat, v.lng], {
        icon: L.divIcon({
          className: "pin-wrap",
          html: `<div class="price-pin ${on ? "on" : ""}">${shortPrice(getVenueMinPrice(v, state.selectedCategory))}</div>`,
          iconSize: [80, 34],
          iconAnchor: [40, 34]
        }),
        zIndexOffset: on ? 1000 : 0,
        title: v.name
      }).addTo(map);
      m.on("click", () => {
        state.mapSelectedVenueId = v.id;
        state.mapView = { center: map.getCenter(), zoom: map.getZoom() };
        render();
      });
    });

    const focus = state.mapFocus && list.find((v) => v.id === state.mapFocus);
    if (focus) {
      map.setView([focus.lat, focus.lng], 15, { animate: false });
      map.panBy([0, sheetPx / 2], { animate: false });
      state.mapFocus = null;
      state.mapView = { center: map.getCenter(), zoom: map.getZoom() };
    } else if (state.mapView) {
      map.setView(state.mapView.center, state.mapView.zoom, { animate: false });
    } else {
      // Open on the area around the customer; far cities stay reachable by panning or the list
      const near = list.filter((v) => distanceKm(v) <= 25);
      const pts = (near.length ? near : list).map((v) => [v.lat, v.lng]).concat([[u.lat, u.lng]]);
      map.fitBounds(pts, { paddingTopLeft: [40, 130], paddingBottomRight: [40, sheetPx + 20], maxZoom: 15 });
    }
    map.on("moveend", () => {
      state.mapView = { center: map.getCenter(), zoom: map.getZoom() };
    });
  }

  function freeSlotCount(v, dateId) {
    let n = 0;
    v.courts.forEach((c) => {
      if (state.selectedCategory !== "ALL" && c.sport !== state.selectedCategory) return;
      D.slotTemplates.forEach((t) => {
        if (getSlotInfo(c.id, dateId, t.time).status === "available") n++;
      });
    });
    return n;
  }

  function renderDateStrip(attr, activeId) {
    return `
      <div class="week-strip">
        ${D.dates
          .map((d) => {
            const [num] = d.label.split(" ");
            return `<button class="week-day ${d.id === activeId ? "active" : ""}" ${attr}="${d.id}"><small>${d.day}</small><span>${num}</span></button>`;
          })
          .join("")}
      </div>
    `;
  }

  function renderCustomerVenues() {
    const filtered = byDistance(getFilteredVenues());
    const dateLabel = (D.dates.find((d) => d.id === state.selectedDateId) || D.dates[0]).label;
    return `
      <header class="xp-head">
        <label class="search-box xp-search">
          ${icon("search")}
          <input type="text" id="input-search" placeholder="Cari venue" value="${state.searchQuery}" />
        </label>
        <button class="xp-map" data-open-map data-map-cat="" aria-label="Lihat di peta">${icon("map")}</button>
      </header>
      <div class="app-content">
        <div class="xp-sticky">
          ${renderDateStrip("data-date", state.selectedDateId)}
          ${renderCategoryStrip()}
        </div>
        <div class="v-list" style="padding-top:4px;">
          ${
            filtered.length === 0
              ? `<div class="card" style="text-align:center;color:var(--ink-muted);">Tidak ada venue yang cocok dengan filter ini.</div>`
              : filtered.map((v) => renderVenueCard(v, { dateId: state.selectedDateId, dateLabel })).join("")
          }
        </div>
      </div>
    `;
  }

  function renderVenueCard(v, opts) {
    const minPrice = getVenueMinPrice(v, state.selectedCategory);
    const sports = v.sports.map((s) => D.sportLabels[s]).join(", ");
    const free = opts ? freeSlotCount(v, opts.dateId) : null;
    return `
      <article class="v-card" data-open-venue="${v.id}">
        <div class="v-media">
          <img src="${v.image}" alt="Tampak atas ${v.name}" loading="lazy" />
          <span class="v-rate">${icon("star")} ${v.rating}</span>
          <span class="v-go" aria-hidden="true">${icon("arrowUpRight")}</span>
        </div>
        <div class="v-body">
          <h3>${v.name}</h3>
          <p class="v-price"><b>${rp(minPrice)}</b> /jam</p>
          <div class="v-pills">
            <span>${icon("pin")} ${distanceLabel(v)}</span>
            <span>${icon("layers")} ${sports}</span>
            <span>${icon(v.setting === "Indoor" ? "home" : "sun")} ${v.setting}</span>
          </div>
          ${
            free !== null
              ? `<p class="v-free">${free > 0 ? `${free} jam kosong pada ${opts.dateLabel}` : `Penuh pada ${opts.dateLabel}`}</p>`
              : ""
          }
        </div>
      </article>
    `;
  }

  function shortCourt(name) {
    return name.replace(/\s*\(.*\)\s*/, "");
  }

  function renderVenueDetail() {
    const venue = state.venues.find((v) => v.id === state.selectedVenueId) || state.venues[0];
    const court = venue.courts.find((c) => c.id === state.selectedCourtId) || venue.courts[0];
    state.selectedCourtId = court.id;
    state.selectedVenueSport = court.sport;
    const idx = venue.courts.indexOf(court);
    const totalSelected = state.selectedSlots.reduce((acc, s) => acc + s.price, 0);
    const fav = state.favorites.includes(venue.id);

    return `
      <div class="app-content" style="padding-bottom:${state.selectedSlots.length ? 120 : 32}px;">
        <div class="court-hero">
          ${statusBar("overlay")}
          <div class="court-bar">
            <button class="round-btn" id="btn-back-home" aria-label="Kembali">${icon("back")}</button>
            <span>Detail Venue</span>
            <button class="round-btn ${fav ? "on" : ""}" id="btn-fav" aria-label="${fav ? "Hapus dari favorit" : "Simpan ke favorit"}" aria-pressed="${fav}">${icon(fav ? "heartFill" : "heart")}</button>
          </div>
          <div class="court-map">
          <img src="${venue.image}" alt="Tampak atas ${venue.name}" />
          ${venue.courts
            .filter((c) => c.pin)
            .map(
              (c) => `
            <button class="court-pin ${c.id === court.id ? "on" : ""}" style="left:${Math.min(Math.max(c.pin[0], 16), 82)}%;top:${c.pin[1]}%;" data-pin-court="${c.id}">
              ${shortCourt(c.name)}
            </button>
          `
            )
            .join("")}
          </div>
        </div>

        <section class="court-panel">
          <h1>${venue.name}</h1>
          <p class="court-sub">${icon("pin")} ${distanceLabel(venue)}, ${venue.city}</p>
          <div class="court-stats">
            <div><b>${venue.rating}</b><span>Rating</span></div>
            <div class="big"><b>${idx + 1}</b><span>Lapangan dari ${venue.courts.length}</span></div>
            <div><b>${shortPrice(court.basePrice)}</b><span>Mulai /jam</span></div>
          </div>
          <div class="court-now">
            <strong>${court.name}</strong>
            <span>${D.sportLabels[court.sport]}, ${court.surface}, ${venue.setting}</span>
          </div>
          <div class="court-steps">
            <button class="btn btn-light btn-pill" data-court-step="-1" aria-label="Lapangan sebelumnya">${icon("back")}</button>
            <button class="btn btn-dark btn-pill" data-court-step="1" aria-label="Lapangan berikutnya">${icon("arrowRight")}</button>
          </div>
        </section>

        <div class="pad-box" style="padding-top:8px;">
          <div class="step-label">Pilih tanggal</div>
          ${renderDateStrip("data-date", state.selectedDateId)}

          <div class="step-label" style="justify-content:space-between;">
            <span>Pilih jam</span>
            <span style="font-size:11.5px;font-weight:600;color:var(--ink-muted);">Bisa lebih dari 1</span>
          </div>
          <div class="legend-row">
            <span><i class="dot-legend" style="background:var(--surface);border:1px solid var(--border-strong);"></i>Tersedia</span>
            <span><i class="dot-legend" style="background:var(--accent);"></i>Dipilih</span>
            <span><i class="dot-legend" style="background:var(--warn-border);"></i>Ditahan</span>
            <span><i class="dot-legend" style="background:var(--surface-subtle);border:1px solid var(--border);"></i>Terisi</span>
          </div>
          <div class="slot-grid">
            ${D.slotTemplates
              .map((tpl) => {
                const info = getSlotInfo(court.id, state.selectedDateId, tpl.time);
                const price = getSlotPrice(court, state.selectedDateId, tpl.mult);
                const isSel = state.selectedSlots.some((s) => s.time === tpl.time);
                let cls = "slot-available";
                let sub = rp(price);
                if (info.status === "hold") {
                  cls = "slot-hold";
                  sub = info.by || "Sedang dipesan";
                } else if (info.status === "booked" || info.status === "walkin") {
                  cls = "slot-booked";
                  sub = info.status === "walkin" ? "Terisi (walk-in)" : "Sudah dipesan";
                } else if (isSel) {
                  cls = "slot-selected";
                  sub = `${rp(price)}, dipilih`;
                }
                const tierTag = tpl.tier === "Jam Sibuk" ? `<span class="tier">Jam sibuk</span>` : "";
                return `
                  <button class="slot-btn ${cls}" data-slot-time="${tpl.time}" data-slot-price="${price}" data-slot-status="${info.status}">
                    ${tierTag}
                    <div class="time">${tpl.time}</div>
                    <div class="sub">${sub}</div>
                  </button>
                `;
              })
              .join("")}
          </div>

          <div class="step-label">Fasilitas</div>
          <div class="facility-list">
            ${venue.facilities.map((f) => `<span class="facility-chip">${f}</span>`).join("")}
          </div>
        </div>
      </div>
      ${
        state.selectedSlots.length > 0
          ? `
        <div class="sticky-cta">
          <div class="price-tag">
            <small>${shortCourt(court.name)}, ${state.selectedSlots.length} jam</small>
            <strong style="font-size:18px;">${rp(totalSelected)}</strong>
          </div>
          <button class="btn btn-dark btn-pill" id="btn-go-checkout">Lanjut bayar</button>
        </div>
      `
          : ""
      }
    `;
  }

  function renderCheckout() {
    const b = state.pendingBooking;
    if (!b) return "";
    const methods = [
      { id: "QRIS", label: "QRIS", desc: "Semua bank & e-wallet", tag: "Instan" },
      { id: "VA_BCA", label: "Virtual Account", desc: "BCA / Mandiri / BNI", tag: "Otomatis" },
      { id: "EWALLET_GOPAY", label: "E-Wallet", desc: "GoPay / OVO / DANA", tag: "Instan" }
    ];
    return `
      <header class="sub-header">
        <button class="back-btn" id="btn-cancel-checkout" aria-label="Batalkan">${icon("back")}</button>
        <div>
          <div style="font-size:15px;font-weight:800;">Pembayaran</div>
          <div style="font-size:11.5px;color:var(--ink-muted);">${b.id}</div>
        </div>
      </header>
      <div class="app-content pad-box">
        <div class="timer-banner">
          <div>
            <div style="font-size:12.5px;font-weight:700;color:var(--warn-ink);">Selesaikan pembayaran dalam</div>
            <div style="font-size:11px;color:var(--warn-ink);opacity:.85;">Slot dibuka kembali jika waktu habis</div>
          </div>
          <div class="timer-clock" id="checkout-clock">${formatClock(state.countdownSec)}</div>
        </div>

        <div class="card">
          <div class="card-title">Ringkasan Pesanan</div>
          <div style="font-size:14px;font-weight:700;">${b.venueName}</div>
          <div style="font-size:12px;color:var(--ink-muted);margin:2px 0 12px;">${b.courtName}, ${b.dateLabel}</div>
          <div class="sum-row"><span>Sewa ${b.slots.length} jam (${b.slots.join(", ")})</span><span>${rp(b.price)}</span></div>
          <div class="sum-row"><span>Biaya layanan</span><span>${rp(b.fee)}</span></div>
          <div class="sum-total"><span>Total Bayar</span><span style="color:var(--accent);">${rp(b.total)}</span></div>
        </div>

        <div class="card">
          <div class="card-title">Metode Pembayaran</div>
          ${methods
            .map(
              (m) => `
            <div class="pay-option ${state.paymentMethod === m.id ? "active" : ""}" data-pay="${m.id}">
              <span style="display:flex;align-items:center;gap:12px;">
                <span class="pay-radio"></span>
                <span>
                  <span style="display:block;font-size:13px;font-weight:700;">${m.label}</span>
                  <span style="display:block;font-size:11.5px;color:var(--ink-muted);">${m.desc}</span>
                </span>
              </span>
              <span class="badge ${state.paymentMethod === m.id ? "b-accent" : "b-muted"}">${m.tag}</span>
            </div>
          `
            )
            .join("")}

          ${
            state.paymentMethod === "QRIS"
              ? `
            <div style="text-align:center;margin-top:6px;">
              ${qrBox(b.id)}
              <div style="font-size:11.5px;color:var(--ink-muted);">Pindai kode QR dengan aplikasi bank atau e-wallet Anda</div>
            </div>
          `
              : `
            <div style="background:var(--surface-subtle);border-radius:var(--radius-md);padding:14px;margin-top:8px;text-align:center;">
              <div style="font-size:11.5px;color:var(--ink-muted);">Nomor Virtual Account (${state.paymentMethod})</div>
              <div style="font-size:18px;font-weight:800;letter-spacing:1.5px;margin-top:4px;font-variant-numeric:tabular-nums;">8801 2026 0084 9912</div>
            </div>
          `
          }
        </div>

        <div class="card" style="background:var(--info-soft);border-color:var(--info-border);box-shadow:none;">
          <div style="font-size:12px;font-weight:700;color:var(--info-ink);margin-bottom:10px;">Simulasi Webhook Payment Gateway (demo)</div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            <button class="btn btn-primary btn-block" id="btn-sim-paid">Simulasi Bayar Lunas</button>
            <button class="btn btn-outline-danger btn-block" id="btn-sim-expire">Simulasi Waktu Habis</button>
          </div>
        </div>
      </div>
    `;
  }

  function bookingBadge(b) {
    if (b.refund && b.refund.status === "COMPLETED") return `<span class="badge b-info">Refund Selesai</span>`;
    if (b.refund && b.refund.status === "UNDER_REVIEW") return `<span class="badge b-warn">Refund Dicek</span>`;
    if (b.status === "EXPIRED") return `<span class="badge b-muted">Kedaluwarsa</span>`;
    if (b.status === "CANCELLED") return `<span class="badge b-danger">Dibatalkan</span>`;
    return `<span class="badge b-ok">Lunas</span>`;
  }

  function venueImage(venueId) {
    const v = state.venues.find((x) => x.id === venueId);
    return v ? v.image : "assets/images/venue-kemang.jpg";
  }

  function renderCustomerTickets() {
    return `
      <header class="app-header" style="border-bottom:none;">
        <h1 class="page-title">Tiket Saya</h1>
        <span class="badge b-accent">${icon("wallet")} ${rp(state.walletBalance)}</span>
      </header>
      <div class="app-content pad-box" style="padding-top:6px;">
        ${
          state.bookings.length === 0
            ? `<div class="card" style="text-align:center;color:var(--ink-muted);">Belum ada tiket. Yuk booking lapangan pertamamu!</div>`
            : state.bookings
                .map(
                  (b) => `
              <article class="ticket" data-open-ticket="${b.id}">
                <div class="ticket-top">
                  <img class="ticket-thumb" src="${venueImage(b.venueId)}" alt="" />
                  <div style="flex:1;min-width:0;">
                    <div class="row-between" style="align-items:flex-start;">
                      <div style="font-size:14.5px;font-weight:700;">${b.venueName}</div>
                      ${bookingBadge(b)}
                    </div>
                    <div style="font-size:12px;color:var(--ink-muted);margin-top:2px;">${b.courtName}</div>
                    <div style="font-size:12px;font-weight:600;margin-top:6px;display:flex;align-items:center;gap:5px;color:var(--ink-secondary);">
                      ${icon("clock")} ${b.dateLabel}, ${b.slots.join(", ")}
                    </div>
                  </div>
                </div>
                <div class="ticket-cut"></div>
                <div class="ticket-bottom">
                  <div>
                    <div style="font-size:11.5px;color:var(--ink-muted);">Kode booking</div>
                    <div style="font-size:12.5px;font-weight:700;font-variant-numeric:tabular-nums;">${b.id}</div>
                  </div>
                  <span style="display:inline-flex;align-items:center;gap:2px;font-size:12.5px;font-weight:700;color:var(--accent);">Lihat tiket</span>
                </div>
              </article>
            `
                )
                .join("")
        }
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
          <div style="font-size:15px;font-weight:800;">E-Tiket</div>
          <div style="font-size:11.5px;color:var(--ink-muted);">${b.id}</div>
        </div>
      </header>
      <div class="app-content pad-box">
        <div class="ticket" style="cursor:default;">
          <div style="padding:18px 16px 16px;text-align:center;">
            ${bookingBadge(b)}
            <div style="font-size:18px;font-weight:800;letter-spacing:-0.01em;margin-top:10px;">${b.venueName}</div>
            <div style="font-size:12.5px;color:var(--ink-muted);margin-top:2px;">${b.courtName}</div>
            <div class="ticket-meta">
              <div><small>Tanggal</small><b>${b.dateLabel}</b></div>
              <div><small>Jam Main</small><b>${b.slots.join(", ")} WIB</b></div>
              <div><small>Pembayaran</small><b>${b.method}</b></div>
              <div><small>Total</small><b>${rp(b.total)}</b></div>
            </div>
          </div>
          ${
            b.status === "CONFIRMED"
              ? `
            <div class="ticket-cut"></div>
            <div style="padding:6px 16px 18px;text-align:center;">
              ${qrBox(b.id)}
              <div style="font-size:12px;font-weight:700;letter-spacing:.08em;">${b.id}</div>
              <div style="font-size:11.5px;color:var(--ink-muted);margin-top:4px;">Tunjukkan QR ini ke petugas venue saat check-in</div>
            </div>
          `
              : ""
          }
        </div>

        ${
          b.refund
            ? `
          <div class="card">
            <div class="row-between" style="margin-bottom:10px;">
              <strong style="font-size:14px;">Status Refund</strong>
              <span class="badge ${b.refund.status === "COMPLETED" ? "b-ok" : "b-warn"}">${b.refund.status}</span>
            </div>
            <div style="font-size:12.5px;margin-bottom:14px;color:var(--ink-secondary);">
              Dana kembali: <strong style="color:var(--ink);">${rp(b.refund.amount)}</strong> (${b.refund.percent}%)<br/>
              Tujuan: ${b.refund.target}
            </div>
            <div class="stepper">
              <div class="step-item">
                <strong style="font-size:12.5px;">Diajukan &amp; slot dibuka</strong>
                <div style="font-size:11.5px;color:var(--ink-muted);">Jam main kembali tersedia untuk penyewa lain</div>
              </div>
              <div class="step-item">
                <strong style="font-size:12.5px;">Verifikasi kebijakan H-${b.hoursUntilMatch} jam</strong>
                <div style="font-size:11.5px;color:var(--ink-muted);">${b.refund.status === "COMPLETED" ? "Disetujui otomatis oleh sistem" : "Menunggu tinjauan APK Merchant"}</div>
              </div>
              ${
                b.refund.status === "COMPLETED"
                  ? `
                <div class="step-item">
                  <strong style="font-size:12.5px;color:var(--ok-ink);">Dana terkirim (${b.refund.ref})</strong>
                  <div style="font-size:11.5px;color:var(--ink-muted);">Transfer diproses otomatis via Payment Gateway</div>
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
            <div class="card-title" style="margin-bottom:4px;">Perlu membatalkan jadwal?</div>
            <div style="font-size:12px;color:var(--ink-muted);margin-bottom:12px;">
              Jadwal Anda masih H-${b.hoursUntilMatch} jam lagi. Besaran refund dihitung otomatis saat pengajuan.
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
          <div style="font-size:15px;font-weight:800;">Ajukan Pembatalan</div>
          <div style="font-size:11.5px;color:var(--ink-muted);">${b.id}</div>
        </div>
      </header>
      <div class="app-content pad-box">
        <div class="card" style="background:${isFull ? "var(--ok-soft)" : "var(--warn-soft)"};border-color:${isFull ? "var(--ok-border)" : "var(--warn-border)"};box-shadow:none;">
          <span class="badge ${isFull ? "b-ok" : "b-warn"}" style="background:var(--surface);">Sisa waktu: H-${b.hoursUntilMatch} jam</span>
          <div style="font-size:12.5px;margin-top:8px;color:var(--ink-secondary);">
            ${
              isFull
                ? `Pembatalan lebih dari 24 jam sebelum main disetujui otomatis sebesar <b>100% (${rp(baseAmount)})</b>.`
                : `Pembatalan 12–24 jam sebelum main mendapat pengembalian <b>50% (${rp(baseAmount)})</b> setelah dicek Mitra.`
            }
          </div>
        </div>

        <div class="card">
          <div class="card-title">Pilih Tujuan Pengembalian</div>
          <div class="pay-option ${state.refundMethod === "IN_APP" ? "active" : ""}" data-rmethod="IN_APP">
            <span style="display:flex;align-items:center;gap:12px;">
              <span class="pay-radio"></span>
              <span>
                <span style="display:block;font-size:13px;font-weight:700;">Saldo Aplikasi (Instan)</span>
                <span style="display:block;font-size:11.5px;color:var(--ink-muted);">Tanpa potongan biaya transfer</span>
              </span>
            </span>
            <strong style="font-variant-numeric:tabular-nums;">${rp(baseAmount)}</strong>
          </div>
          <div class="pay-option ${state.refundMethod === "BANK" ? "active" : ""}" data-rmethod="BANK">
            <span style="display:flex;align-items:center;gap:12px;">
              <span class="pay-radio"></span>
              <span>
                <span style="display:block;font-size:13px;font-weight:700;">Transfer Rekening Bank</span>
                <span style="display:block;font-size:11.5px;color:var(--ink-muted);">${state.refundBank} (−Rp2.500)</span>
              </span>
            </span>
            <strong style="font-variant-numeric:tabular-nums;">${rp(bankNet)}</strong>
          </div>
        </div>

        <div class="card">
          <div class="form-group" style="margin-bottom:0;">
            <label for="input-refund-reason">Alasan Pembatalan</label>
            <textarea class="form-control" id="input-refund-reason" rows="3">${state.refundReason}</textarea>
          </div>
        </div>

        <button class="btn btn-primary btn-block" id="btn-submit-refund">Konfirmasi Pembatalan</button>
      </div>
    `;
  }

  function renderCustomerAccount() {
    const played = state.bookings.filter((b) => b.status === "CONFIRMED").length;
    const menu = [
      { ic: "bank", t: "Rekening Tujuan Refund", s: "BCA •••• 8812" },
      { ic: "ticket", t: "Riwayat Booking", s: `${state.bookings.length} transaksi` },
      { ic: "shield", t: "Ketentuan Pembatalan", s: "Refund 100% jika batal H-24 jam" },
      { ic: "help", t: "Pusat Bantuan", s: "Chat dengan tim support" }
    ];
    return `
      <div class="app-content">
        <section class="profile-hero">
          <div style="display:flex;align-items:center;gap:14px;">
            <span class="avatar">BS</span>
            <div>
              <div style="font-size:17px;font-weight:800;">Budi Santoso</div>
              <div style="font-size:12px;color:rgba(255,255,255,.7);">budi.santoso@email.com</div>
              <div style="font-size:12px;color:rgba(255,255,255,.7);">0812-3456-8812</div>
            </div>
          </div>
        </section>

        <div class="wallet-card">
          <div>
            <div style="font-size:11.5px;color:var(--ink-muted);font-weight:600;">Saldo jaga.sport</div>
            <div style="font-size:22px;font-weight:800;letter-spacing:-0.02em;font-variant-numeric:tabular-nums;">${rp(state.walletBalance)}</div>
            <div style="font-size:11.5px;color:var(--ink-muted);">${played} jadwal main aktif</div>
          </div>
          <span class="btn btn-dark btn-sm">${icon("wallet")} Isi Saldo</span>
        </div>

        <div style="padding:0 18px;">
          <div class="menu-list">
            ${menu
              .map(
                (m) => `
              <div class="menu-item">
                <span class="mi-ic">${icon(m.ic)}</span>
                <span class="mi-text">${m.t}<small>${m.s}</small></span>
                <span class="chev">${icon("chev")}</span>
              </div>
            `
              )
              .join("")}
          </div>
          <div class="credits">jaga.sport v1.0.0 (prototipe)</div>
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
          ${navItem("data-mtab", "store", state.merchantTab === "store", "store", "Toko")}
          ${navItem("data-mtab", "schedule", state.merchantTab === "schedule", "calendar", "Jadwal")}
          ${navItem("data-mtab", "refunds", state.merchantTab === "refunds", "refund", `Refund${pendingRef ? ` (${pendingRef})` : ""}`)}
          ${navItem("data-mtab", "finance", state.merchantTab === "finance", "wallet", "Keuangan")}
        </nav>
      `
      : "";

    return `
      <div class="webview-stage">
        <main class="webview-shell">
          ${statusBar("")}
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
            ${venue.sports.length} Jenis (${sportNames}), ${isOpen ? "Buka" : "Tutup"}
          </div>
        </div>
        <button class="city-btn" data-msub="locations">${myVenues.length} Lokasi</button>
      </header>
      <div class="app-content pad-box">
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <strong style="font-size:13px;">Aktivitas Cabang Ini</strong>
            <button class="sec-link" data-mtab="schedule">Lihat jadwal</button>
          </div>
          <div class="merchant-stat-grid">
            <div class="merchant-stat-box">
              <strong>${st.booked}</strong><span>Siap Main</span>
            </div>
            <div class="merchant-stat-box">
              <strong style="color:var(--warn);">${st.hold}</strong><span>Hold Bayar</span>
            </div>
            <div class="merchant-stat-box">
              <strong style="color:var(--danger);">${st.refundPending}</strong><span style="color:var(--danger-ink);">Minta Batal</span>
            </div>
            <div class="merchant-stat-box">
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

        <section>
          <div class="card-title">Menu Kelola Venue</div>
          <div class="merchant-menu-grid">
            <button class="merchant-menu-tile" data-msub="locations">
              <span class="merchant-tile-icon" style="color:var(--accent-ink);">${icon("layers")}</span>
              <span>Lokasi &amp; Jenis</span>
            </button>
            <button class="merchant-menu-tile" data-mtab="schedule">
              <span class="merchant-tile-icon" style="color:var(--ok-ink);">${icon("ban")}</span>
              <span>Blokir Walk-In</span>
            </button>
            <button class="merchant-menu-tile" data-msub="checkin">
              <span class="merchant-tile-icon" style="color:var(--info-ink);">${icon("qr")}</span>
              <span>Scan Check-in</span>
            </button>
            <button class="merchant-menu-tile" data-msub="pricing">
              <span class="merchant-tile-icon" style="color:var(--warn-ink);">${icon("wallet")}</span>
              <span>Harga Sibuk</span>
            </button>
            <button class="merchant-menu-tile" data-mtab="refunds">
              <span class="merchant-tile-icon" style="color:var(--accent-ink);">${icon("refund")}</span>
              <span>Cek Refund (${st.refundPending})</span>
            </button>
            <button class="merchant-menu-tile" id="btn-m-emergency">
              <span class="merchant-tile-icon" style="color:var(--danger-ink);">${icon("alert")}</span>
              <span>Tutup Darurat</span>
            </button>
          </div>
        </section>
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
            <div style="font-size:11.5px;color:var(--ink-muted);margin-bottom:8px;">${v.city}, ${v.sports.length} Jenis Olahraga</div>
            ${v.sports
              .map((s) => {
                const cs = v.courts.filter((c) => c.sport === s);
                return `
                  <div style="border-top:1px solid var(--border);padding:8px 0;display:flex;justify-content:space-between;align-items:center;gap:8px;">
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
            let sub = `${rp(price)}, ${tpl.tier} (Kosong)`;
            let actionHtml = `<button class="btn btn-outline btn-sm" data-m-block="${tpl.time}">Blokir Walk-In</button>`;

            if (info.status === "walkin") {
              sub = `${info.by}, 0% komisi`;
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
            <div style="font-size:12px;color:var(--ink-muted);margin-bottom:6px;">${r.venueName || "Kemang Sport Hub"}, ${r.court}<br/>${r.schedule} (H-${r.hoursBefore} jam)</div>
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
          ${qrBox("scan-merchant")}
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
                    <div style="font-size:11px;color:var(--ink-muted);">${b.venueName}, ${b.courtName}, ${b.slots.join(", ")}</div>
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
              <div class="web-sb-title">jaga<span>.sport</span> HQ</div>
              <div class="web-sb-sub">Web Support &amp; Superadmin</div>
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
                        <td>${m.city}, ${m.sport}</td>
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
                  <div>
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                      <strong style="font-size:14px;">#${d.id}, ${d.venue} (${rp(d.amount)})</strong>
                      <span class="badge ${d.status === "OPEN" ? "b-danger" : "b-ok"}">${d.status}</span>
                    </div>
                    <div style="font-size:12px;color:var(--ink-muted);margin-bottom:10px;">Penyewa: ${d.customer}, ${d.schedule}</div>
                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px;">
                      <div style="border-left:2px solid var(--border-strong);padding:4px 12px;font-size:12.5px;">
                        <b>Klaim APK Customer:</b><br/>"${d.customerNote}"
                      </div>
                      <div style="border-left:2px solid var(--border-strong);padding:4px 12px;font-size:12.5px;">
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
    if (state.mapInstance) {
      state.mapInstance.remove();
      state.mapInstance = null;
    }
    app.innerHTML = view;
    bindEvents();
    mountMap();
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
        state.detailFrom = state.customerSubpage === "map" ? "map" : null;
        if (state.detailFrom) state.mapFocus = v.id;
        state.customerSubpage = "detail";
        render();
      };
    });

    document.querySelectorAll("[data-open-map]").forEach((el) => {
      el.onclick = () => {
        if (el.dataset.mapCat) state.selectedCategory = el.dataset.mapCat;
        state.customerSubpage = "map";
        state.mapView = null;
        state.mapSelectedVenueId = null;
        render();
      };
    });

    const mapBack = document.getElementById("btn-map-back");
    if (mapBack) {
      mapBack.onclick = () => {
        state.customerSubpage = null;
        render();
      };
    }

    const mapLocate = document.getElementById("btn-map-locate");
    if (mapLocate) {
      mapLocate.onclick = () => {
        if (state.mapInstance) state.mapInstance.setView([D.userLocation.lat, D.userLocation.lng], 14);
      };
    }

    document.querySelectorAll("[data-map-pick]").forEach((el) => {
      el.onclick = (e) => {
        if (e.target.closest("[data-open-venue]")) return;
        state.mapSelectedVenueId = el.dataset.mapPick;
        state.mapFocus = el.dataset.mapPick;
        render();
      };
    });

    const welcomeStart = document.getElementById("btn-welcome-start");
    if (welcomeStart) {
      welcomeStart.onclick = () => {
        state.customerSubpage = null;
        state.customerTab = "home";
        render();
      };
    }

    document.querySelectorAll("[data-pin-court]").forEach((el) => {
      el.onclick = () => {
        if (state.selectedCourtId !== el.dataset.pinCourt) state.selectedSlots = [];
        state.selectedCourtId = el.dataset.pinCourt;
        render();
      };
    });

    document.querySelectorAll("[data-court-step]").forEach((el) => {
      el.onclick = () => {
        const v = state.venues.find((x) => x.id === state.selectedVenueId);
        const i = v.courts.findIndex((c) => c.id === state.selectedCourtId);
        const n = v.courts.length;
        state.selectedCourtId = v.courts[(i + Number(el.dataset.courtStep) + n) % n].id;
        state.selectedSlots = [];
        render();
      };
    });

    const favBtn = document.getElementById("btn-fav");
    if (favBtn) {
      favBtn.onclick = () => {
        const id = state.selectedVenueId;
        const had = state.favorites.includes(id);
        state.favorites = had ? state.favorites.filter((x) => x !== id) : state.favorites.concat(id);
        showToast(had ? "Dihapus dari favorit" : "Disimpan ke favorit");
        render();
      };
    }

    const backHome = document.getElementById("btn-back-home");
    if (backHome) {
      backHome.onclick = () => {
        state.customerSubpage = state.detailFrom || null;
        state.detailFrom = null;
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
            schedule: `${b.dateLabel}, ${b.slots.join(", ")}`,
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
            ? "assets/images/venue-kemang.jpg"
            : sport === "FUTSAL"
            ? "assets/images/venue-pancoran.jpg"
            : "assets/images/venue-tarantula.jpg";
        const centre = D.cityCenters[city] || [D.userLocation.lat, D.userLocation.lng];
        const newId = "v" + Date.now();
        state.venues.push({
          id: newId,
          merchantId: state.merchantId,
          name,
          sports: [sport],
          city,
          address: `Lokasi Cabang Baru, ${city}`,
          lat: centre[0] + 0.01,
          lng: centre[1] - 0.008,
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
