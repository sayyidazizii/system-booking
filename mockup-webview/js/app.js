(function () {
  const D = window.MOCK_DATA;
  const APP_MODE = window.APP_MODE || null; // 'customer' | 'merchant' | 'superadmin' | null
  const APP_BASE = window.APP_BASE || "";
  const STORAGE_KEY = "jagasport_demo_v2";

  function asset(p) {
    if (!p) return "";
    if (p.startsWith("http") || p.startsWith("/") || p.startsWith("./")) return p;
    return APP_BASE + p;
  }

  function getInitialRole() {
    if (APP_MODE) return APP_MODE;
    try {
      const q = new URLSearchParams(window.location.search).get("role");
      if (q === "mitra" || q === "merchant") return "merchant";
      if (q === "admin" || q === "superadmin") return "superadmin";
    } catch (_) {}
    return "customer";
  }

  const ICONS = {
    home: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"/></svg>',
    homeFill: '<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V10.5Z"/></svg>',
    venue: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M12 5v14M3 9.5h3v5H3M21 9.5h-3v5h3"/><circle cx="12" cy="12" r="2.2"/></svg>',
    search: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7.5"/><path d="m20 20-3.5-3.5"/></svg>',
    ticket: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4V9Z"/><path d="M13 7v10"/></svg>',
    bookmark: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1Z"/></svg>',
    bookmarkFill: '<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1Z"/></svg>',
    user: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20a8 8 0 0 1 16 0"/></svg>',
    store: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9 5 4h14l2 5"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>',
    layers: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z"/><path d="m3 12 9 4.5 9-4.5"/><path d="m3 16.5 9 4.5 9-4.5"/></svg>',
    qr: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM19 14v5h-5"/></svg>',
    alert: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5h.01"/></svg>',
    pin: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    navArrow: '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M21 3 3 10.53l7.5 2.97L13.47 21 21 3Z"/></svg>',
    bell: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
    sliders: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M14 4v4M10 10v4M16 16v4"/></svg>',
    clock: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    map: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2E7D32" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg>',
    mail: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    lock: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 1 1 8 0v4"/></svg>',
    eye: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
    eyeOff: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m3 3 18 18"/><path d="M10.6 10.6a2 2 0 0 0 2.8 2.8"/><path d="M9.9 5.1A10.7 10.7 0 0 1 12 5c6.5 0 10 7 10 7a16.8 16.8 0 0 1-3.3 4.3"/><path d="M6.6 6.6A17.2 17.2 0 0 0 2 12s3.5 7 10 7a9.7 9.7 0 0 0 5.4-1.6"/></svg>',
    star: '<svg width="12" height="12" viewBox="0 0 24 24" fill="#F59E0B" stroke="#F59E0B" stroke-width="1.5"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.7 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/></svg>',
    back: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',
    calendar: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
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
    role: getInitialRole(),
    customerStage: "splash", // 'splash' | 'auth' | 'app'
    authMode: "signin", // 'signin' | 'signup'
    authShowPass: false,
    userName: "Budi Santoso",
    userEmail: "budi.santoso@email.com",
    userPhone: "0812-3456-8812",
    customerTab: "home", // 'venues' | 'tickets' | 'home' | 'playpins' | 'account'
    customerSubpage: null, // null | 'maps' | 'detail' | 'checkout' | 'ticket_detail' | 'refund_form'
    selectedCategory: "ALL",
    selectedCity: "Semua Kota",
    searchQuery: "",
    venueSort: "nearest", // 'nearest' | 'cheapest' | 'rating'
    preferredSlotTime: "18:00 - 19:00",
    preferredDuration: 2,
    pinnedVenueIds: JSON.parse(JSON.stringify(D.defaultPinnedIds || ["v1", "v2", "v3", "v4"])),
    claimedPromos: [],
    selectedPromoId: null,
    promoSlideIndex: 0,
    notifications: JSON.parse(JSON.stringify(D.notifications || [])),
    mapZoom: 1.0,
    mapPanX: 0,
    mapPanY: 0,
    mapSelectedVenueId: "v1",
    ticketFilter: "active", // 'active' | 'history'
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
    merchantTab: "store",
    merchantSubpage: null,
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

  let splashTimer = null;
  let promoAutoTimer = null;

  function loadSharedState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      const keys = [
        "userName", "userEmail", "userPhone", "customerStage",
        "pinnedVenueIds", "claimedPromos", "selectedPromoId",
        "walletBalance", "slotState", "bookings", "venues",
        "merchantWalletAvailable", "merchantWalletEscrow",
        "merchantWalkinRevenue", "merchantRefunds", "merchantCheckedInCodes",
        "merchantVenueOpenMap", "disputes", "commissions", "kycMerchants"
      ];
      keys.forEach((k) => {
        if (saved[k] !== undefined) state[k] = saved[k];
      });
    } catch (_) {}
  }

  function saveSharedState() {
    try {
      const payload = {
        userName: state.userName,
        userEmail: state.userEmail,
        userPhone: state.userPhone,
        customerStage: state.customerStage,
        pinnedVenueIds: state.pinnedVenueIds,
        claimedPromos: state.claimedPromos,
        selectedPromoId: state.selectedPromoId,
        walletBalance: state.walletBalance,
        slotState: state.slotState,
        bookings: state.bookings,
        venues: state.venues,
        merchantWalletAvailable: state.merchantWalletAvailable,
        merchantWalletEscrow: state.merchantWalletEscrow,
        merchantWalkinRevenue: state.merchantWalkinRevenue,
        merchantRefunds: state.merchantRefunds,
        merchantCheckedInCodes: state.merchantCheckedInCodes,
        merchantVenueOpenMap: state.merchantVenueOpenMap,
        disputes: state.disputes,
        commissions: state.commissions,
        kycMerchants: state.kycMerchants
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (_) {}
  }

  loadSharedState();

  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_KEY) {
      loadSharedState();
      render(true);
    }
  });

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

  function countVenueAvailableSlots(venue, dateId, sportFilter, targetTime) {
    const courts =
      sportFilter && sportFilter !== "ALL"
        ? venue.courts.filter((c) => c.sport === sportFilter)
        : venue.courts;
    let count = 0;
    courts.forEach((c) => {
      if (targetTime) {
        if (getSlotInfo(c.id, dateId, targetTime).status === "available") count++;
      } else {
        D.slotTemplates.forEach((tpl) => {
          if (getSlotInfo(c.id, dateId, tpl.time).status === "available") count++;
        });
      }
    });
    return count;
  }

  function getSelectedDateObj() {
    return D.dates.find((d) => d.id === state.selectedDateId) || D.dates[1];
  }

  function formatTimeRangeLabel() {
    const startHour = Number(state.preferredSlotTime.split(":")[0] || 18);
    const endHour = Math.min(22, startHour + Number(state.preferredDuration || 1));
    return `${String(startHour).padStart(2, "0")}:00 - ${String(endHour).padStart(2, "0")}:00`;
  }

  function getActivePromoDiscount() {
    if (!state.selectedPromoId) return 0;
    const p = D.promos.find((x) => x.id === state.selectedPromoId);
    return p ? p.discount : 0;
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
    if (b.method === "WALLET") {
      if (state.walletBalance < b.total) {
        showToast("Saldo JagaSport tidak mencukupi. Pilih QRIS atau Virtual Account.");
        startCountdown();
        return;
      }
      state.walletBalance -= b.total;
    }
    b.slots.forEach((s) => {
      state.slotState[slotKey(b.courtId, b.date, s)] = {
        status: "booked",
        by: `${state.userName} (${b.method})`,
        bookingId: b.id
      };
    });
    b.status = "CONFIRMED";
    state.merchantWalletEscrow += b.price;
    state.bookings.unshift(b);
    state.notifications.unshift({
      id: "n" + Date.now(),
      title: "Pembayaran Lunas",
      desc: `${b.venueName} • ${b.dateLabel} (${b.slots.join(", ")}) siap masuk!`,
      time: "Baru saja",
      unread: true
    });
    state.selectedTicketId = b.id;
    state.pendingBooking = null;
    state.customerTab = "tickets";
    state.customerSubpage = "ticket_detail";
    showToast("Pembayaran diterima. Tiket QR siap digunakan.");
    render();
  }

  function renderTopBar() {
    if (APP_MODE) return "";
    return `
      <div class="demo-bar">
        <div class="demo-brand">
          <img src="${asset("assets/logo-sportbook.svg")}" alt="jaga.sport" style="height:22px;" />
          <span class="badge b-ok">JagaSport • Live Prototype</span>
        </div>
        <div class="role-switch" role="tablist" aria-label="Pilih Platform Role">
          <button class="role-btn ${state.role === "customer" ? "active" : ""}" data-role="customer">1. APK Customer</button>
          <button class="role-btn ${state.role === "merchant" ? "active" : ""}" data-role="merchant">2. APK Merchant (Mitra)</button>
          <button class="role-btn ${state.role === "superadmin" ? "active" : ""}" data-role="superadmin">3. Web Support &amp; Superadmin</button>
        </div>
      </div>
    `;
  }

  function renderMiniStatusBar(mode = "light") {
    return `
      <div class="status-mini-bar ${mode}">
        <span>9:30</span>
        <span style="display:inline-flex;align-items:center;gap:6px;font-size:10.5px;">
          <span>▲</span>
          <span style="display:inline-block;width:16px;height:9px;border:1.5px solid currentColor;border-radius:2px;padding:1px;">
            <span style="display:block;width:10px;height:100%;background:currentColor;"></span>
          </span>
        </span>
      </div>
    `;
  }

  // =========================================================================
  // 1. APK CUSTOMER (MOBILE — REFERENCE MATCH + WORKING FLOWS)
  // =========================================================================
  function renderCustomerWebview() {
    const stageCls = APP_MODE ? "webview-stage standalone" : "webview-stage";
    if (state.customerStage === "splash") {
      return `
        <div class="${stageCls}">
          <main class="webview-shell">${renderCustomerSplash()}</main>
        </div>
      `;
    }
    if (state.customerStage === "auth") {
      return `
        <div class="${stageCls}">
          <main class="webview-shell">${renderCustomerAuth()}</main>
        </div>
      `;
    }

    let bodyHtml = "";
    const showBottomNav = !state.customerSubpage;

    if (state.customerSubpage === "maps") bodyHtml = renderCustomerMaps();
    else if (state.customerSubpage === "detail") bodyHtml = renderVenueDetail();
    else if (state.customerSubpage === "checkout") bodyHtml = renderCheckout();
    else if (state.customerSubpage === "ticket_detail") bodyHtml = renderTicketDetail();
    else if (state.customerSubpage === "refund_form") bodyHtml = renderRefundForm();
    else if (state.customerTab === "venues") bodyHtml = renderCustomerVenues();
    else if (state.customerTab === "tickets") bodyHtml = renderCustomerTickets();
    else if (state.customerTab === "home") bodyHtml = renderCustomerHome();
    else if (state.customerTab === "playpins") bodyHtml = renderCustomerPlayPins();
    else if (state.customerTab === "account") bodyHtml = renderCustomerAccount();

    // Bottom Navigation: Venue (kiri) | Tiket | Beranda (tengah) | Play Pins | Profil (kanan)
    const bottomNavHtml = showBottomNav
      ? `
        <nav class="bottom-nav bottom-nav-5" aria-label="Navigasi APK Customer">
          <button class="nav-item ${state.customerTab === "venues" ? "active" : ""}" data-ctab="venues">
            ${icon("venue")}<span>Venue</span>
          </button>
          <button class="nav-item ${state.customerTab === "tickets" ? "active" : ""}" data-ctab="tickets">
            ${icon("ticket")}<span>Tiket</span>
          </button>
          <button class="nav-item ${state.customerTab === "home" ? "active" : ""}" data-ctab="home">
            ${state.customerTab === "home" ? icon("homeFill") : icon("home")}<span>Beranda</span>
          </button>
          <button class="nav-item ${state.customerTab === "playpins" ? "active" : ""}" data-ctab="playpins">
            ${state.customerTab === "playpins" ? icon("bookmarkFill") : icon("bookmark")}<span>Play Pins</span>
          </button>
          <button class="nav-item ${state.customerTab === "account" ? "active" : ""}" data-ctab="account">
            ${icon("user")}<span>Profil</span>
          </button>
        </nav>
      `
      : "";

    return `
      <div class="${stageCls}">
        <main class="webview-shell">
          ${bodyHtml}
          ${bottomNavHtml}
        </main>
      </div>
    `;
  }

  function renderCustomerSplash() {
    return `
      ${renderMiniStatusBar("green")}
      <div class="splash-screen">
        <div class="splash-pitch-bg"></div>
        <div class="splash-center">
          <div class="splash-logo-card">
            <div class="splash-logo-inner">${icon("pin")}</div>
          </div>
          <div>
            <div class="splash-title">JagaSport</div>
            <div class="splash-sub">Temukan &amp; Booking Lapangan<br/>Padel • Futsal • Mini Soccer</div>
          </div>
        </div>
        <div class="splash-footer">
          <div class="splash-dots"><span></span><span></span><span></span></div>
          <button class="btn" id="btn-splash-next" style="background:#fff;color:var(--forest);padding:10px 22px;border-radius:12px;">
            Mulai Sekarang →
          </button>
        </div>
      </div>
    `;
  }

  function renderCustomerAuth() {
    const isUp = state.authMode === "signup";
    return `
      ${renderMiniStatusBar("light")}
      <div class="auth-screen">
        <div class="auth-segmented">
          <button class="auth-seg-btn ${!isUp ? "active" : ""}" data-auth-mode="signin">Sign in</button>
          <button class="auth-seg-btn ${isUp ? "active" : ""}" data-auth-mode="signup">Sign up</button>
        </div>

        <h1 class="auth-heading">${isUp ? "Create an Account," : "Welcome back,"}</h1>
        <p class="auth-sub">
          ${
            isUp
              ? "Sign up to play, connect, and grow your sports circle."
              : "Sign in to book courts, check live schedules, and manage tickets."
          }
        </p>

        ${
          isUp
            ? `
          <label class="auth-input-wrap">
            <span style="color:var(--ink-muted);display:inline-flex;">${icon("user")}</span>
            <input type="text" id="auth-name" placeholder="Your name" value="${state.userName}" />
          </label>
        `
            : ""
        }

        <label class="auth-input-wrap">
          <span style="color:var(--ink-muted);display:inline-flex;">${icon("mail")}</span>
          <input type="email" id="auth-email" placeholder="Your e-mail" value="${state.userEmail}" />
        </label>

        <label class="auth-input-wrap">
          <span style="color:var(--ink-muted);display:inline-flex;">${icon("lock")}</span>
          <input type="${state.authShowPass ? "text" : "password"}" id="auth-pass" placeholder="Your password" value="jagasport123" />
          <button type="button" class="auth-eye-btn" id="btn-toggle-pass" aria-label="Tampilkan password">
            ${state.authShowPass ? icon("eye") : icon("eyeOff")}
          </button>
        </label>

        ${
          !isUp
            ? `<div style="text-align:right;margin:-4px 0 14px;"><button type="button" id="btn-forgot-pass" style="background:none;border:none;color:var(--forest);font-size:12px;font-weight:600;cursor:pointer;">Lupa password?</button></div>`
            : `<div style="height:8px;"></div>`
        }

        <button class="btn btn-forest btn-block" id="btn-auth-submit">${isUp ? "Sign up" : "Sign in"}</button>

        <div class="auth-divider">Or continue with</div>

        <div class="auth-social-grid">
          <button type="button" class="auth-social-btn" data-social-login="Facebook">
            <span style="width:20px;height:20px;border-radius:50%;background:#1877F2;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-weight:800;font-size:12px;">f</span>
            <span>Facebook</span>
          </button>
          <button type="button" class="auth-social-btn" data-social-login="Google">
            <span style="width:20px;height:20px;border-radius:50%;background:#EA4335;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-weight:800;font-size:11px;">G</span>
            <span>Google</span>
          </button>
        </div>

        <button type="button" id="btn-auth-guest" style="margin-top:auto;padding-top:16px;background:none;border:none;color:var(--ink-muted);font-size:12px;font-weight:600;cursor:pointer;">
          Masuk langsung sebagai Demo Customer →
        </button>
      </div>
    `;
  }

  function getFilteredVenues() {
    let list = state.venues.filter((v) => {
      const okCat = state.selectedCategory === "ALL" || v.sports.includes(state.selectedCategory);
      const okCity = state.selectedCity === "Semua Kota" || v.city === state.selectedCity;
      const q = state.searchQuery.trim().toLowerCase();
      const sportsText = v.sports.map((s) => D.sportLabels[s]).join(" ").toLowerCase();
      const okQ =
        !q ||
        v.name.toLowerCase().includes(q) ||
        v.address.toLowerCase().includes(q) ||
        v.city.toLowerCase().includes(q) ||
        sportsText.includes(q);
      return okCat && okCity && okQ;
    });

    if (state.venueSort === "cheapest") {
      list = [...list].sort((a, b) => getVenueMinPrice(a, state.selectedCategory) - getVenueMinPrice(b, state.selectedCategory));
    } else if (state.venueSort === "rating") {
      list = [...list].sort((a, b) => Number(b.rating) - Number(a.rating));
    } else {
      list = [...list].sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));
    }
    return list;
  }

  function renderCategoryStrip() {
    return `
      <div class="cat-strip">
        ${D.categories
          .map(
            (c) => `
          <button class="cat-pill ${state.selectedCategory === c.id ? "active" : ""}" data-cat="${c.id}">
            <img src="${asset(c.icon)}" alt="" />
            <span>${c.label}</span>
          </button>
        `
          )
          .join("")}
      </div>
    `;
  }

  function renderSpotCard(v) {
    const isPinned = state.pinnedVenueIds.includes(v.id);
    const minPrice = getVenueMinPrice(v, state.selectedCategory);
    const availCount = countVenueAvailableSlots(v, state.selectedDateId, state.selectedCategory, state.preferredSlotTime);
    const sportsLbl = v.sports.map((s) => D.sportLabels[s]).join(" • ");
    return `
      <article class="spot-card" data-open-venue="${v.id}">
        <div class="spot-thumb">
          <img src="${asset(v.image)}" alt="${v.name}" />
        </div>
        <div class="spot-info">
          <div class="spot-top">
            <h3 class="spot-name">${v.name}</h3>
            <button type="button" class="spot-pin-btn ${isPinned ? "pinned" : ""}" data-toggle-pin="${v.id}" aria-label="Simpan ke Play Pins">
              ${isPinned ? icon("bookmarkFill") : icon("bookmark")}
            </button>
          </div>
          <div class="spot-addr">${v.shortAddress || v.address} • ${v.distance}</div>
          <div class="spot-stars">
            ${icon("star")}${icon("star")}${icon("star")}${icon("star")}${icon("star")}
            <span style="margin-left:3px;">(${v.reviews})</span>
          </div>
          <div class="spot-sports-row">
            <span>${sportsLbl}</span>
            <span class="spot-price-pill">${availCount > 0 ? rp(minPrice) : "Penuh jam ini"}</span>
          </div>
        </div>
      </article>
    `;
  }

  function renderCustomerHome() {
    const filtered = getFilteredVenues();
    const dObj = getSelectedDateObj();
    const unreadCount = state.notifications.filter((n) => n.unread).length;
    const locTitle = state.selectedCity === "Semua Kota" ? "Kemang, Jakarta Selatan" : state.selectedCity;

    return `
      ${renderMiniStatusBar("green")}
      <header class="green-home-header">
        <div class="green-header-top">
          <button class="loc-trigger" id="btn-city-modal">
            <div class="loc-title">${icon("navArrow")} <span>${locTitle} ▾</span></div>
            <div class="loc-sub">Jl. Kemang Timur No. 28 • ${dObj.day}, ${dObj.label}</div>
          </button>
          <div class="header-actions">
            <button class="bell-btn" id="btn-open-notif" aria-label="Notifikasi">
              ${icon("bell")}
              ${unreadCount > 0 ? `<span class="bell-dot"></span>` : ""}
            </button>
            <button class="avatar-btn" data-ctab="account" aria-label="Profil">
              <img src="${asset("assets/images/avatar-user.jpg")}" alt="${state.userName}" />
            </button>
          </div>
        </div>
        <div class="green-search-row">
          <label class="green-search-box">
            ${icon("search")}
            <input type="text" id="input-search" placeholder="Cari venue padel, futsal, mini soccer..." value="${state.searchQuery}" />
          </label>
          <button class="green-filter-btn" id="btn-open-time-modal" aria-label="Filter Jam Main">
            ${icon("sliders")}
          </button>
        </div>
      </header>

      <div class="app-content">
        <!-- Bar Pencarian Tanggal & Jam Main ala tiket.com -->
        <div class="booking-time-wrap">
          <button class="booking-time-bar" id="btn-booking-time-bar">
            <div class="time-bar-col">
              <span style="color:var(--accent);display:inline-flex;">${icon("calendar")}</span>
              <div>
                <small>Tanggal</small>
                <strong>${dObj.day}, ${dObj.label}</strong>
              </div>
            </div>
            <span class="time-bar-divider"></span>
            <div class="time-bar-col grow">
              <span style="color:var(--accent);display:inline-flex;">${icon("clock")}</span>
              <div>
                <small>Jam Main (${state.preferredDuration} Jam)</small>
                <strong>${formatTimeRangeLabel()}</strong>
              </div>
            </div>
            <span class="time-bar-cta">Cari Slot</span>
          </button>
        </div>

        <!-- 4 Menu Ikon ala /mockup-webview/ + Maps -->
        <div class="sport-menu-grid">
          <button class="sport-menu-tile" data-home-sport="PADEL">
            <div class="sport-tile-icon" style="background:#E0F2FE;">
              <img src="${asset("assets/icons/padel.svg")}" alt="Padel" />
            </div>
            <span>Padel</span>
          </button>
          <button class="sport-menu-tile" data-home-sport="MINI_SOCCER">
            <div class="sport-tile-icon" style="background:#DCFCE7;">
              <img src="${asset("assets/icons/minisoccer.svg")}" alt="Mini Soccer" />
            </div>
            <span>Mini Soccer</span>
          </button>
          <button class="sport-menu-tile" data-home-sport="FUTSAL">
            <div class="sport-tile-icon" style="background:#CCFBF1;">
              <img src="${asset("assets/icons/futsal.svg")}" alt="Futsal" />
            </div>
            <span>Futsal</span>
          </button>
          <button class="sport-menu-tile" id="btn-open-maps-home">
            <div class="sport-tile-icon" style="background:#ECFDF5;">
              ${icon("map")}
            </div>
            <span>Maps</span>
          </button>
        </div>

        <!-- Spots near you (Di atas Promo Pilihan) -->
        <div class="sec-head" style="padding-top:4px;padding-bottom:6px;">
          <h2>Spots near you</h2>
          <button class="sec-link" data-ctab="venues">View all →</button>
        </div>

        <div class="venue-list" style="gap:8px;margin-bottom:10px;">
          ${
            filtered.length === 0
              ? `<div class="card" style="text-align:center;color:var(--ink-muted);">Tidak ada venue cocok. <button class="sec-link" id="btn-reset-filter">Reset Filter</button></div>`
              : filtered.slice(0, 2).map((v) => renderSpotCard(v)).join("")
          }
        </div>

        <!-- Promo Pilihan Slider (Di bawah Spots near you) -->
        <div class="sec-head" style="padding-bottom:6px;">
          <h2>Promo Pilihan</h2>
          <button class="sec-link" id="btn-open-vouchers">Voucher (${state.claimedPromos.length}) →</button>
        </div>

        <div class="promo-slider-track" id="promo-slider-track">
          ${D.promos
            .map((p) => {
              const isClaimed = state.claimedPromos.includes(p.id);
              const themeCls = p.theme === "dark" ? "theme-dark" : p.theme === "emerald" ? "theme-emerald" : "theme-green";
              return `
                <div class="promo-banner-card ${themeCls}" data-promo-card="${p.id}">
                  <div class="promo-top-row">
                    <span class="promo-limited-pill">${p.badge}</span>
                    <span style="font-size:11px;font-weight:700;opacity:0.9;">JagaSport</span>
                  </div>
                  <div>
                    <div class="promo-title-big">${p.title}</div>
                    <div class="promo-highlight-row">
                      <strong>${p.highlight}</strong>
                      <span class="promo-yellow-tag">${p.tag}</span>
                    </div>
                  </div>
                  <div class="promo-foot-row">
                    <span>${p.subtitle}</span>
                    <button type="button" class="promo-claim-btn ${isClaimed ? "claimed" : ""}" data-claim-promo="${p.id}">
                      ${isClaimed ? "Diklaim ✓" : "Claim"}
                    </button>
                  </div>
                </div>
              `;
            })
            .join("")}
        </div>

        <div class="promo-dots">
          ${D.promos
            .map(
              (p, i) =>
                `<button type="button" class="promo-dot ${state.promoSlideIndex === i ? "active" : ""}" data-slide-idx="${i}" aria-label="Slide ${i + 1}"></button>`
            )
            .join("")}
        </div>
      </div>
    `;
  }

  function renderCustomerVenues() {
    const filtered = getFilteredVenues();
    return `
      ${renderMiniStatusBar("light")}
      <header class="app-header">
        <div>
          <strong style="font-size:16px;">Daftar Venue</strong>
          <div style="font-size:11px;color:var(--ink-muted);">${filtered.length} lapangan • ${getSelectedDateObj().day}, ${getSelectedDateObj().label}</div>
        </div>
        <div style="display:flex;gap:6px;align-items:center;">
          <button class="city-btn" id="btn-open-maps-venues" style="border-color:var(--accent-border);color:var(--forest);background:var(--accent-soft);">
            ${icon("pin")} <span>Maps</span>
          </button>
          <button class="city-btn" id="btn-city-modal">${state.selectedCity === "Semua Kota" ? "Semua" : state.selectedCity} ▾</button>
        </div>
      </header>
      <div class="app-content">
        <div class="search-wrap">
          <label class="search-box">
            ${icon("search")}
            <input type="text" id="input-search" placeholder="Cari nama venue, kota, olahraga..." value="${state.searchQuery}" />
          </label>
        </div>
        ${renderCategoryStrip()}
        <div style="padding:0 16px 10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <button class="btn btn-outline btn-sm" id="btn-booking-time-bar" style="font-size:11px;padding:5px 10px;">
            ${icon("clock")} ${formatTimeRangeLabel()}
          </button>
          <select id="select-venue-sort" class="form-control" style="width:auto;padding:5px 10px;font-size:11.5px;font-weight:600;border-radius:999px;">
            <option value="nearest" ${state.venueSort === "nearest" ? "selected" : ""}>Terdekat</option>
            <option value="cheapest" ${state.venueSort === "cheapest" ? "selected" : ""}>Termurah</option>
            <option value="rating" ${state.venueSort === "rating" ? "selected" : ""}>Rating Tertinggi</option>
          </select>
        </div>
        <div class="venue-list">
          ${
            filtered.length === 0
              ? `<div class="card" style="text-align:center;color:var(--ink-muted);">Tidak ada venue yang cocok. <button class="sec-link" id="btn-reset-filter">Reset Filter</button></div>`
              : filtered.map((v) => renderSpotCard(v)).join("")
          }
        </div>
      </div>
    `;
  }

  function renderCustomerPlayPins() {
    const q = state.searchQuery.trim().toLowerCase();
    const pinnedList = state.venues.filter((v) => {
      if (!state.pinnedVenueIds.includes(v.id)) return false;
      return !q || v.name.toLowerCase().includes(q) || v.address.toLowerCase().includes(q);
    });
    const unreadCount = state.notifications.filter((n) => n.unread).length;

    return `
      ${renderMiniStatusBar("light")}
      <header class="playpins-header">
        <button class="back-btn" id="btn-back-home" aria-label="Kembali">${icon("back")}</button>
        <span class="playpins-title">Play Pins</span>
        <div class="header-actions">
          <button class="bell-btn light" id="btn-open-notif" aria-label="Notifikasi">
            ${icon("bell")}
            ${unreadCount > 0 ? `<span class="bell-dot" style="border-color:#fff;"></span>` : ""}
          </button>
          <button class="avatar-btn" data-ctab="account" style="border-color:var(--border);">
            <img src="${asset("assets/images/avatar-user.jpg")}" alt="${state.userName}" />
          </button>
        </div>
      </header>
      <div class="app-content">
        <div class="search-wrap" style="padding-top:4px;">
          <label class="search-box" style="border-radius:11px;">
            ${icon("search")}
            <input type="text" id="input-search" placeholder="search your saved spots..." value="${state.searchQuery}" />
          </label>
        </div>
        <div class="playpins-sub">all your saved turfs in one space !</div>

        ${
          pinnedList.length === 0
            ? `
          <div class="pad-box">
            <div class="card" style="text-align:center;padding:24px 16px;">
              <strong style="display:block;margin-bottom:6px;">Belum ada Play Pins tersimpan</strong>
              <p style="font-size:12px;color:var(--ink-muted);margin-bottom:12px;">Tekan ikon bookmark pada kartu venue untuk menyimpannya di sini.</p>
              <button class="btn btn-primary btn-sm" data-ctab="venues">Jelajahi Lapangan</button>
            </div>
          </div>
        `
            : `
          <div class="playpins-grid">
            ${pinnedList
              .map(
                (v) => `
              <div class="pin-grid-card" data-open-venue="${v.id}">
                <div class="pin-photo-wrap">
                  <img src="${asset(v.image)}" alt="${v.name}" />
                  <button type="button" class="pin-unpin-btn" data-toggle-pin="${v.id}" aria-label="Hapus dari Play Pins">
                    ${icon("bookmarkFill")}
                  </button>
                  <span class="pin-sport-pill">${v.sports.map((s) => D.sportLabels[s]).join(" • ")}</span>
                </div>
                <div class="pin-card-name">${v.name}</div>
                <div class="pin-card-meta">${v.shortAddress || v.city}</div>
                <div class="pin-card-meta">${v.distance} • ★ ${v.rating}</div>
              </div>
            `
              )
              .join("")}
          </div>
        `
        }
      </div>
    `;
  }

  function renderCustomerMaps() {
    const filtered = getFilteredVenues();
    const activeVenue =
      filtered.find((v) => v.id === state.mapSelectedVenueId) || filtered[0] || state.venues[0];
    if (activeVenue) state.mapSelectedVenueId = activeVenue.id;

    const minPrice = activeVenue ? getVenueMinPrice(activeVenue, state.selectedCategory) : 0;
    const availCount = activeVenue
      ? countVenueAvailableSlots(activeVenue, state.selectedDateId, state.selectedCategory, null)
      : 0;
    const isPinned = activeVenue && state.pinnedVenueIds.includes(activeVenue.id);

    return `
      ${renderMiniStatusBar("light")}
      <div class="maps-shell">
        <div class="maps-top-overlay">
          <div class="maps-search-bar">
            <button type="button" class="back-btn" id="btn-back-home" style="width:30px;height:30px;flex-shrink:0;" aria-label="Kembali">
              ${icon("back")}
            </button>
            <input type="text" id="input-search" placeholder="Cari venue atau kota di peta..." value="${state.searchQuery}" />
            <button type="button" id="btn-booking-time-bar" style="background:var(--accent-soft);color:var(--forest);border:none;border-radius:8px;padding:5px 8px;font-size:10.5px;font-weight:700;cursor:pointer;">
              ${getSelectedDateObj().label}
            </button>
          </div>
          <div class="maps-chip-row">
            ${D.categories
              .map(
                (c) => `
              <button type="button" class="maps-chip ${state.selectedCategory === c.id ? "active" : ""}" data-cat="${c.id}">
                ${c.label}
              </button>
            `
              )
              .join("")}
          </div>
        </div>

        <div class="maps-viewport" id="maps-viewport">
          <div class="maps-canvas" id="maps-canvas" style="transform:translate(${state.mapPanX}px, ${state.mapPanY}px) scale(${state.mapZoom});">
            <div class="maps-road-river"></div>
            <span class="maps-area-label" style="left:14%;top:60%;">Tangerang / BSD</span>
            <span class="maps-area-label" style="left:28%;top:36%;">Kemang</span>
            <span class="maps-area-label" style="left:58%;top:28%;">Pancoran</span>
            <span class="maps-area-label" style="left:72%;top:56%;">Bandung</span>

            <div class="maps-my-loc" title="Lokasi Anda"></div>

            ${filtered
              .map((v, idx) => {
                const vx = v.mapX != null ? v.mapX : 25 + ((idx * 21) % 55);
                const vy = v.mapY != null ? v.mapY : 32 + ((idx * 17) % 45);
                const vMin = getVenueMinPrice(v, state.selectedCategory);
                const isSel = activeVenue && activeVenue.id === v.id;
                return `
                  <button type="button" class="maps-pin ${isSel ? "active" : ""}" style="left:${vx}%;top:${vy}%;" data-map-pin="${v.id}">
                    <span>${rp(vMin).replace("Rp", "")}</span>
                  </button>
                `;
              })
              .join("")}
          </div>
        </div>

        <div class="maps-zoom-controls">
          <button type="button" class="maps-zoom-btn" id="btn-map-zoom-in" aria-label="Perbesar">+</button>
          <button type="button" class="maps-zoom-btn" id="btn-map-zoom-out" aria-label="Perkecil">−</button>
          <button type="button" class="maps-zoom-btn" id="btn-map-reset" aria-label="Reset Peta" style="font-size:13px;">⌖</button>
        </div>

        ${
          activeVenue
            ? `
          <div class="maps-preview-sheet">
            <div style="display:flex;gap:10px;align-items:center;">
              <div class="spot-thumb" style="width:94px;height:82px;cursor:pointer;" data-open-venue="${activeVenue.id}">
                <img src="${asset(activeVenue.image)}" alt="${activeVenue.name}" />
              </div>
              <div style="flex:1;min-width:0;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                  <strong style="font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${activeVenue.name}</strong>
                  <button type="button" class="spot-pin-btn ${isPinned ? "pinned" : ""}" data-toggle-pin="${activeVenue.id}">
                    ${isPinned ? icon("bookmarkFill") : icon("bookmark")}
                  </button>
                </div>
                <div style="font-size:11px;color:var(--ink-muted);margin-top:2px;">${activeVenue.shortAddress || activeVenue.address} • ${activeVenue.distance}</div>
                <div style="display:flex;align-items:center;gap:6px;margin-top:4px;font-size:11px;">
                  <span style="display:inline-flex;align-items:center;gap:2px;font-weight:700;">${icon("star")} ${activeVenue.rating}</span>
                  <span class="badge b-ok" style="padding:2px 7px;font-size:10px;">${availCount} slot tersedia</span>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-top:6px;">
                  <span style="font-size:12.5px;font-weight:800;color:var(--forest);">Mulai ${rp(minPrice)}/jam</span>
                  <button type="button" class="btn btn-primary btn-sm" style="padding:5px 12px;font-size:11.5px;" data-open-venue="${activeVenue.id}">Lihat Jadwal →</button>
                </div>
              </div>
            </div>
          </div>
        `
            : `
          <div class="maps-preview-sheet" style="text-align:center;">
            <span style="font-size:12px;color:var(--ink-muted);">Tidak ada venue pada filter peta ini.</span>
          </div>
        `
        }
      </div>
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
    const isPinned = state.pinnedVenueIds.includes(venue.id);

    return `
      ${renderMiniStatusBar("light")}
      <header class="sub-header">
        <button class="back-btn" id="btn-back-home" aria-label="Kembali">${icon("back")}</button>
        <div style="flex:1;min-width:0;">
          <div style="font-size:14.5px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${venue.name}</div>
          <div style="font-size:11.5px;color:var(--ink-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${venue.address}</div>
        </div>
        <button type="button" class="spot-pin-btn ${isPinned ? "pinned" : ""}" data-toggle-pin="${venue.id}" aria-label="Simpan Play Pins">
          ${isPinned ? icon("bookmarkFill") : icon("bookmark")}
        </button>
      </header>
      <div class="app-content" style="padding-bottom:92px;">
        <img src="${asset(venue.image)}" alt="${venue.name}" style="width:100%;height:170px;object-fit:cover;display:block;" />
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
          <button class="btn btn-forest" style="padding:0 18px;height:42px;border-radius:10px;" id="btn-go-checkout">Kunci Slot →</button>
        </div>
      `
          : ""
      }
    `;
  }

  function renderCheckout() {
    const b = state.pendingBooking;
    if (!b) return "";
    const discount = b.discount || 0;
    return `
      ${renderMiniStatusBar("light")}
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
          <div style="display:flex;justify-content:space-between;font-size:12.5px;margin-bottom:5px;">
            <span>Biaya Layanan</span><span>${rp(b.fee)}</span>
          </div>
          ${
            discount > 0
              ? `
            <div style="display:flex;justify-content:space-between;font-size:12.5px;color:var(--ok-ink);font-weight:600;margin-bottom:5px;">
              <span>Promo (${b.promoCode})</span><span>-${rp(discount)}</span>
            </div>
          `
              : ""
          }
          <div style="display:flex;justify-content:space-between;font-size:15px;font-weight:800;padding-top:8px;margin-top:6px;border-top:1px solid var(--border);">
            <span>Total</span><span style="color:var(--accent);">${rp(b.total)}</span>
          </div>
        </div>

        <div class="card">
          <div class="card-title">Metode Pembayaran</div>
          ${[
            { id: "QRIS", label: "QRIS (Semua Bank & E-Wallet)", tag: "Instan" },
            { id: "VA_BCA", label: "Virtual Account (BCA / Mandiri / BNI)", tag: "Otomatis" },
            { id: "WALLET", label: `Saldo JagaSport (${rp(state.walletBalance)})`, tag: "Saldo" }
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
              : state.paymentMethod === "VA_BCA"
              ? `
            <div style="background:var(--surface-subtle);border-radius:var(--radius-md);padding:10px;margin-top:8px;text-align:center;">
              <div style="font-size:11px;color:var(--ink-muted);">Nomor Virtual Account</div>
              <div style="font-size:15.5px;font-weight:700;letter-spacing:1px;margin-top:2px;">8801 2026 0084 9912</div>
            </div>
          `
              : `
            <div style="background:var(--accent-soft);border-radius:var(--radius-md);padding:10px;margin-top:8px;text-align:center;font-size:12px;color:var(--accent-ink);">
              Pembayaran dipotong otomatis dari Saldo JagaSport Anda.
            </div>
          `
          }
        </div>

        <div class="card" style="background:var(--info-soft);border-color:var(--info-border);">
          <div style="font-size:12px;font-weight:700;color:var(--info-ink);margin-bottom:8px;">Simulasi Pembayaran &amp; Webhook</div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            <button class="btn btn-forest btn-block" id="btn-sim-paid">Konfirmasi &amp; Bayar Lunas (Terbit Tiket)</button>
            <button class="btn btn-outline-danger btn-block" id="btn-sim-expire">Simulasi Waktu Habis (Slot Terbuka)</button>
          </div>
        </div>
      </div>
    `;
  }

  function renderCustomerTickets() {
    const activeList = state.bookings.filter((b) => b.status === "CONFIRMED");
    const historyList = state.bookings.filter((b) => b.status !== "CONFIRMED");
    const shown = state.ticketFilter === "active" ? activeList : historyList;

    return `
      ${renderMiniStatusBar("green")}
      <header class="green-home-header" style="padding-bottom:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <strong style="font-size:17.5px;">Tiket Saya</strong>
          <span class="badge" style="background:#fff;color:var(--forest);">Saldo ${rp(state.walletBalance)}</span>
        </div>
      </header>
      <div class="app-content pad-box">
        <div class="auth-segmented" style="margin-bottom:14px;">
          <button class="auth-seg-btn ${state.ticketFilter === "active" ? "active" : ""}" data-tfilter="active">Aktif (${activeList.length})</button>
          <button class="auth-seg-btn ${state.ticketFilter === "history" ? "active" : ""}" data-tfilter="history">Riwayat (${historyList.length})</button>
        </div>

        ${
          shown.length === 0
            ? `<div class="card" style="text-align:center;color:var(--ink-muted);padding:24px 14px;">Belum ada tiket pada tab ini.</div>`
            : shown
                .map((b) => {
                  let badge = `<span class="badge b-ok">Lunas • Siap Main</span>`;
                  if (b.status === "EXPIRED") badge = `<span class="badge b-muted">Expired</span>`;
                  if (b.status === "CANCELLED") badge = `<span class="badge b-danger">Dibatalkan</span>`;
                  if (b.refund && b.refund.status === "COMPLETED") badge = `<span class="badge b-info">Refund Selesai</span>`;
                  if (b.refund && b.refund.status === "UNDER_REVIEW") badge = `<span class="badge b-warn">Refund Dicek</span>`;
                  return `
                    <div class="card" style="cursor:pointer;border-color:${b.status === "CONFIRMED" ? "var(--accent-border)" : "var(--border)"};" data-open-ticket="${b.id}">
                      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                        <span style="font-size:11.5px;color:var(--ink-muted);font-weight:600;">${b.id}</span>
                        ${badge}
                      </div>
                      <div style="font-size:14.5px;font-weight:700;">${b.venueName}</div>
                      <div style="font-size:12px;color:var(--ink-muted);margin-top:2px;">${b.courtName} • ${b.dateLabel}</div>
                      <div style="font-size:12.5px;font-weight:700;color:var(--accent);margin-top:4px;">${b.slots.join(", ")} WIB</div>
                      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;padding-top:10px;border-top:1px solid var(--border);">
                        <strong>${rp(b.total)}</strong>
                        <span class="badge" style="background:var(--forest);color:#fff;">${b.status === "CONFIRMED" ? "Buka Tiket QR →" : "Detail Tiket →"}</span>
                      </div>
                    </div>
                  `;
                })
                .join("")
        }
      </div>
    `;
  }

  function renderTicketDetail() {
    const b = state.bookings.find((x) => x.id === state.selectedTicketId) || state.bookings[0];
    if (!b) return "";
    return `
      ${renderMiniStatusBar("light")}
      <header class="sub-header">
        <button class="back-btn" id="btn-back-tickets" aria-label="Kembali">${icon("back")}</button>
        <div>
          <div style="font-size:14.5px;font-weight:700;">E-Ticket Masuk</div>
          <div style="font-size:11.5px;color:var(--ink-muted);">${b.id}</div>
        </div>
      </header>
      <div class="app-content pad-box">
        <div class="card" style="padding:0;overflow:hidden;text-align:center;">
          <div style="background:linear-gradient(135deg,var(--accent),var(--accent-dark));color:#fff;padding:18px 16px;">
            <span class="badge" style="background:#fff;color:var(--forest);">
              ${b.status === "CONFIRMED" ? "Lunas &amp; Terkonfirmasi" : b.status}
            </span>
            <div style="font-size:16.5px;font-weight:800;margin-top:8px;">${b.venueName}</div>
            <div style="font-size:12px;color:#DCFCE7;margin-top:2px;">${b.courtName} • ${b.dateLabel}</div>
            <div style="font-size:14.5px;font-weight:800;color:var(--yellow-tag);margin-top:4px;">${b.slots.join(", ")} WIB</div>
          </div>
          <div style="padding:16px;">
            ${
              b.status === "CONFIRMED"
                ? `
              <div class="qr-box"><div class="qr-pattern"></div></div>
              <div style="font-size:12.5px;font-weight:700;margin-bottom:4px;">${b.id}</div>
              <div style="font-size:11.5px;color:var(--ink-muted);">Tunjukkan kode QR ini kepada petugas venue saat check-in</div>
            `
                : `<div style="font-size:12.5px;color:var(--ink-muted);">Tiket ini sudah tidak aktif (${b.status}).</div>`
            }
          </div>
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
      ${renderMiniStatusBar("light")}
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

        <button class="btn btn-forest btn-block" id="btn-submit-refund">Konfirmasi Pembatalan</button>
      </div>
    `;
  }

  function renderCustomerAccount() {
    return `
      ${renderMiniStatusBar("green")}
      <header class="green-home-header" style="padding-bottom:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <strong style="font-size:17.5px;">Profil Saya</strong>
          <button class="bell-btn" id="btn-open-notif">${icon("bell")}</button>
        </div>
      </header>
      <div class="app-content pad-box">
        <div class="card" style="display:flex;align-items:center;gap:12px;">
          <div style="width:52px;height:52px;border-radius:50%;overflow:hidden;flex-shrink:0;border:2px solid var(--accent-border);">
            <img src="${asset("assets/images/avatar-user.jpg")}" alt="${state.userName}" style="width:100%;height:100%;object-fit:cover;" />
          </div>
          <div style="min-width:0;flex:1;">
            <div style="font-size:15.5px;font-weight:700;">${state.userName}</div>
            <div style="font-size:12px;color:var(--ink-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${state.userEmail}</div>
            <div style="font-size:11.5px;color:var(--accent-ink);font-weight:600;margin-top:2px;">Member Aktif • ${state.userPhone}</div>
          </div>
        </div>

        <div class="card" style="background:linear-gradient(135deg,var(--accent),var(--accent-dark));color:#fff;border:none;">
          <div style="font-size:12px;color:#DCFCE7;">Saldo JagaSport &amp; Refund</div>
          <div style="font-size:24px;font-weight:800;margin:4px 0;">${rp(state.walletBalance)}</div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:6px;">
            <span style="font-size:11px;color:#DCFCE7;">${state.claimedPromos.length} voucher promo diklaim</span>
            <button class="btn btn-sm" id="btn-open-vouchers" style="background:#fff;color:var(--forest);">Lihat Voucher</button>
          </div>
        </div>

        <div class="card">
          <div style="font-size:13px;font-weight:700;margin-bottom:8px;">Menu Cepat</div>
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:12.5px;padding:10px 0;border-bottom:1px solid var(--border);cursor:pointer;" data-ctab="playpins">
            <span>Lapangan Tersimpan (Play Pins)</span><span class="badge b-ok">${state.pinnedVenueIds.length} Venue</span>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:12.5px;padding:10px 0;border-bottom:1px solid var(--border);cursor:pointer;" data-ctab="tickets">
            <span>Tiket &amp; Riwayat Booking</span><span class="badge b-muted">${state.bookings.length}</span>
          </div>
          <div style="font-size:12.5px;padding:10px 0;border-bottom:1px solid var(--border);">Rekening Refund: <b>BCA 1234568812</b></div>
          <div style="font-size:12.5px;padding:10px 0;">Ketentuan Pembatalan H-24 Jam</div>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
          <button class="btn btn-outline btn-sm" id="btn-replay-splash">Putar Splash Screen</button>
          <button class="btn btn-outline-danger btn-sm" id="btn-logout-auth">Keluar / Sign In</button>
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

    const mStageCls = APP_MODE ? "webview-stage standalone" : "webview-stage";
    return `
      <div class="${mStageCls}">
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
    if (state.modal.type === "time_picker") {
      return `
        <div class="modal-backdrop" id="modal-close-bg">
          <div class="modal-card" style="max-width:390px;">
            <strong style="font-size:15.5px;display:block;margin-bottom:4px;">Cari Jadwal &amp; Jam Main</strong>
            <p style="font-size:11.5px;color:var(--ink-muted);margin-bottom:12px;">Pilih tanggal &amp; jam main ala tiket.com untuk cek lapangan kosong.</p>

            <div class="form-group">
              <label>1. Pilih Tanggal</label>
              <div class="date-strip" style="margin-bottom:4px;">
                ${D.dates
                  .map(
                    (d) => `
                  <button type="button" class="date-pill ${d.id === state.selectedDateId ? "active" : ""}" data-tp-date="${d.id}">
                    <small>${d.day}</small><strong>${d.label}</strong>
                  </button>
                `
                  )
                  .join("")}
              </div>
            </div>

            <div class="form-group">
              <label>2. Pilih Jam Mulai</label>
              <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;">
                ${D.slotTemplates
                  .map((tpl) => {
                    const active = state.preferredSlotTime === tpl.time;
                    return `
                      <button type="button" class="btn btn-sm ${active ? "btn-primary" : "btn-outline"}" style="padding:6px 4px;font-size:11px;" data-tp-time="${tpl.time}">
                        ${tpl.time.split(" - ")[0]}
                      </button>
                    `;
                  })
                  .join("")}
              </div>
            </div>

            <div class="form-group">
              <label>3. Durasi Main</label>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                <button type="button" class="btn btn-sm ${state.preferredDuration === 1 ? "btn-primary" : "btn-outline"}" data-tp-dur="1">1 Jam</button>
                <button type="button" class="btn btn-sm ${state.preferredDuration === 2 ? "btn-primary" : "btn-outline"}" data-tp-dur="2">2 Jam</button>
              </div>
            </div>

            <div style="display:flex;gap:8px;margin-top:14px;">
              <button type="button" class="btn btn-outline" style="flex:1;" id="btn-close-modal">Tutup</button>
              <button type="button" class="btn btn-forest" style="flex:1.4;height:40px;" id="btn-apply-time-search">Cari Slot Tersedia →</button>
            </div>
          </div>
        </div>
      `;
    }
    if (state.modal.type === "notifications") {
      return `
        <div class="modal-backdrop" id="modal-close-bg">
          <div class="modal-card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
              <strong style="font-size:15px;">Notifikasi</strong>
              <button type="button" class="sec-link" id="btn-mark-notif-read">Tandai dibaca</button>
            </div>
            <div style="display:flex;flex-direction:column;gap:8px;max-height:300px;overflow-y:auto;">
              ${state.notifications
                .map(
                  (n) => `
                <div style="padding:10px;border-radius:10px;background:${n.unread ? "var(--accent-soft)" : "var(--surface-subtle)"};border:1px solid ${n.unread ? "var(--accent-border)" : "var(--border)"};">
                  <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;">
                    <span>${n.title}</span><span style="font-size:10px;color:var(--ink-muted);">${n.time}</span>
                  </div>
                  <div style="font-size:11.5px;color:var(--ink-secondary);margin-top:2px;">${n.desc}</div>
                </div>
              `
                )
                .join("")}
            </div>
            <button type="button" class="btn btn-outline btn-block" style="margin-top:12px;" id="btn-close-modal">Tutup</button>
          </div>
        </div>
      `;
    }
    if (state.modal.type === "vouchers") {
      return `
        <div class="modal-backdrop" id="modal-close-bg">
          <div class="modal-card">
            <strong style="font-size:15px;display:block;margin-bottom:8px;">Voucher Promo Pilihan</strong>
            <div style="display:flex;flex-direction:column;gap:8px;">
              ${D.promos
                .map((p) => {
                  const claimed = state.claimedPromos.includes(p.id);
                  const active = state.selectedPromoId === p.id;
                  return `
                    <div style="padding:10px;border-radius:12px;border:1.5px solid ${active ? "var(--accent)" : "var(--border)"};background:${active ? "var(--accent-soft)" : "var(--surface)"};">
                      <div style="display:flex;justify-content:space-between;align-items:center;">
                        <strong style="font-size:12.5px;">${p.title} (${p.highlight})</strong>
                        <span class="badge b-ok">${p.tag}</span>
                      </div>
                      <div style="font-size:11px;color:var(--ink-muted);margin:3px 0 8px;">${p.subtitle}</div>
                      <button type="button" class="btn btn-sm btn-block ${claimed ? "btn-primary" : "btn-outline"}" data-claim-use-promo="${p.id}">
                        ${active ? "Sedang Dipakai ✓" : claimed ? "Pakai saat Checkout" : "Klaim & Pakai"}
                      </button>
                    </div>
                  `;
                })
                .join("")}
            </div>
            <button type="button" class="btn btn-outline btn-block" style="margin-top:12px;" id="btn-close-modal">Tutup</button>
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

  function setupInteractiveWidgets() {
    // Auto-advance Splash screen on first visit
    if (splashTimer) {
      clearTimeout(splashTimer);
      splashTimer = null;
    }
    if (state.role === "customer" && state.customerStage === "splash") {
      splashTimer = setTimeout(() => {
        if (state.role === "customer" && state.customerStage === "splash") {
          state.customerStage = "auth";
          render();
        }
      }, 1700);
    }

    // Promo Pilihan Banner Auto-Slider + Scroll Sync
    if (promoAutoTimer) {
      clearInterval(promoAutoTimer);
      promoAutoTimer = null;
    }
    const slider = document.getElementById("promo-slider-track");
    if (slider) {
      const updateDotsUi = (idx) => {
        document.querySelectorAll(".promo-dot").forEach((d, i) => {
          d.classList.toggle("active", i === idx);
        });
      };
      slider.scrollLeft = state.promoSlideIndex * (slider.clientWidth * 0.8 + 10);
      slider.onscroll = () => {
        const cardW = slider.clientWidth * 0.8 + 10;
        const idx = Math.min(D.promos.length - 1, Math.max(0, Math.round(slider.scrollLeft / cardW)));
        if (idx !== state.promoSlideIndex) {
          state.promoSlideIndex = idx;
          updateDotsUi(idx);
        }
      };
      promoAutoTimer = setInterval(() => {
        if (!document.getElementById("promo-slider-track")) return;
        state.promoSlideIndex = (state.promoSlideIndex + 1) % D.promos.length;
        const cardW = slider.clientWidth * 0.8 + 10;
        slider.scrollTo({ left: state.promoSlideIndex * cardW, behavior: "smooth" });
        updateDotsUi(state.promoSlideIndex);
      }, 3800);
    }

    // Draggable Interactive Map Viewport
    const mapViewport = document.getElementById("maps-viewport");
    const mapCanvas = document.getElementById("maps-canvas");
    if (mapViewport && mapCanvas) {
      let dragging = false;
      let startX = 0;
      let startY = 0;
      let baseX = state.mapPanX;
      let baseY = state.mapPanY;
      mapViewport.onpointerdown = (e) => {
        if (e.target.closest(".maps-pin")) return;
        dragging = true;
        startX = e.clientX;
        startY = e.clientY;
        baseX = state.mapPanX;
        baseY = state.mapPanY;
      };
      mapViewport.onpointermove = (e) => {
        if (!dragging) return;
        state.mapPanX = Math.max(-90, Math.min(90, baseX + (e.clientX - startX)));
        state.mapPanY = Math.max(-90, Math.min(90, baseY + (e.clientY - startY)));
        mapCanvas.style.transform = `translate(${state.mapPanX}px, ${state.mapPanY}px) scale(${state.mapZoom})`;
      };
      window.onpointerup = () => {
        dragging = false;
      };
    }
  }

  function render(skipSave) {
    if (!skipSave) saveSharedState();
    const app = document.getElementById("app");
    let view = renderTopBar();
    if (state.role === "customer") view += renderCustomerWebview();
    else if (state.role === "merchant") view += renderMerchantApk();
    else view += renderSuperadminWeb();
    view += renderModal();
    app.innerHTML = view;
    bindEvents();
    setupInteractiveWidgets();
  }

  function bindEvents() {
    document.querySelectorAll("[data-role]").forEach((el) => {
      el.onclick = () => {
        state.role = el.dataset.role;
        render();
      };
    });

    // Splash & Auth events
    const splashNext = document.getElementById("btn-splash-next");
    if (splashNext) {
      splashNext.onclick = () => {
        state.customerStage = "auth";
        render();
      };
    }

    document.querySelectorAll("[data-auth-mode]").forEach((el) => {
      el.onclick = () => {
        state.authMode = el.dataset.authMode;
        render();
      };
    });

    const togglePassBtn = document.getElementById("btn-toggle-pass");
    if (togglePassBtn) {
      togglePassBtn.onclick = () => {
        state.authShowPass = !state.authShowPass;
        render();
      };
    }

    const forgotPassBtn = document.getElementById("btn-forgot-pass");
    if (forgotPassBtn) {
      forgotPassBtn.onclick = () => showToast("Tautan reset password dikirim ke email Anda.");
    }

    const enterCustomerApp = (providerLabel) => {
      const nIn = document.getElementById("auth-name");
      const eIn = document.getElementById("auth-email");
      if (nIn && nIn.value.trim()) state.userName = nIn.value.trim();
      if (eIn && eIn.value.trim()) state.userEmail = eIn.value.trim();
      state.customerStage = "app";
      state.customerTab = "home";
      state.customerSubpage = null;
      showToast(providerLabel ? `Masuk dengan ${providerLabel} berhasil!` : `Selamat datang, ${state.userName}!`);
      render();
    };

    const authSubmit = document.getElementById("btn-auth-submit");
    if (authSubmit) authSubmit.onclick = () => enterCustomerApp(null);

    const authGuest = document.getElementById("btn-auth-guest");
    if (authGuest) authGuest.onclick = () => enterCustomerApp("Demo Akun");

    document.querySelectorAll("[data-social-login]").forEach((el) => {
      el.onclick = () => enterCustomerApp(el.dataset.socialLogin);
    });

    const replaySplash = document.getElementById("btn-replay-splash");
    if (replaySplash) {
      replaySplash.onclick = () => {
        state.customerStage = "splash";
        render();
      };
    }

    const logoutAuth = document.getElementById("btn-logout-auth");
    if (logoutAuth) {
      logoutAuth.onclick = () => {
        state.customerStage = "auth";
        state.authMode = "signin";
        render();
      };
    }

    // Customer events
    document.querySelectorAll("[data-ctab]").forEach((el) => {
      el.onclick = () => {
        state.customerTab = el.dataset.ctab;
        state.customerSubpage = null;
        render();
      };
    });

    document.querySelectorAll("[data-home-sport]").forEach((el) => {
      el.onclick = () => {
        state.selectedCategory = el.dataset.homeSport;
        state.customerTab = "venues";
        state.customerSubpage = null;
        render();
      };
    });

    const openMapsHome = document.getElementById("btn-open-maps-home");
    if (openMapsHome) {
      openMapsHome.onclick = () => {
        state.customerSubpage = "maps";
        render();
      };
    }

    const openMapsVenues = document.getElementById("btn-open-maps-venues");
    if (openMapsVenues) {
      openMapsVenues.onclick = () => {
        state.customerSubpage = "maps";
        render();
      };
    }

    document.querySelectorAll("[data-map-pin]").forEach((el) => {
      el.onclick = (e) => {
        e.stopPropagation();
        state.mapSelectedVenueId = el.dataset.mapPin;
        render();
      };
    });

    const zIn = document.getElementById("btn-map-zoom-in");
    if (zIn) zIn.onclick = () => { state.mapZoom = Math.min(1.6, +(state.mapZoom + 0.15).toFixed(2)); render(); };
    const zOut = document.getElementById("btn-map-zoom-out");
    if (zOut) zOut.onclick = () => { state.mapZoom = Math.max(0.85, +(state.mapZoom - 0.15).toFixed(2)); render(); };
    const zReset = document.getElementById("btn-map-reset");
    if (zReset) zReset.onclick = () => { state.mapZoom = 1.0; state.mapPanX = 0; state.mapPanY = 0; render(); };

    const sortSel = document.getElementById("select-venue-sort");
    if (sortSel) {
      sortSel.onchange = (e) => {
        state.venueSort = e.target.value;
        render();
      };
    }

    const resetFilterBtn = document.getElementById("btn-reset-filter");
    if (resetFilterBtn) {
      resetFilterBtn.onclick = () => {
        state.selectedCategory = "ALL";
        state.selectedCity = "Semua Kota";
        state.searchQuery = "";
        render();
      };
    }

    document.querySelectorAll("[data-toggle-pin]").forEach((el) => {
      el.onclick = (e) => {
        e.stopPropagation();
        const vid = el.dataset.togglePin;
        const idx = state.pinnedVenueIds.indexOf(vid);
        if (idx >= 0) {
          state.pinnedVenueIds.splice(idx, 1);
          showToast("Dihapus dari Play Pins.");
        } else {
          state.pinnedVenueIds.push(vid);
          showToast("Disimpan ke Play Pins!");
        }
        render();
      };
    });

    document.querySelectorAll("[data-claim-promo]").forEach((el) => {
      el.onclick = (e) => {
        e.stopPropagation();
        const pid = el.dataset.claimPromo;
        if (!state.claimedPromos.includes(pid)) {
          state.claimedPromos.push(pid);
          state.selectedPromoId = pid;
          showToast("Promo diklaim! Otomatis memotong biaya di Checkout.");
        } else {
          state.selectedPromoId = pid;
          showToast("Promo sudah aktif untuk transaksi berikutnya.");
        }
        render();
      };
    });

    document.querySelectorAll("[data-promo-card]").forEach((el) => {
      el.onclick = () => {
        const p = D.promos.find((x) => x.id === el.dataset.promoCard);
        if (!p) return;
        if (!state.claimedPromos.includes(p.id)) state.claimedPromos.push(p.id);
        state.selectedPromoId = p.id;
        state.selectedVenueId = p.venueId || "v1";
        state.customerSubpage = "detail";
        showToast(`Promo ${p.title} dipilih!`);
        render();
      };
    });

    document.querySelectorAll("[data-slide-idx]").forEach((el) => {
      el.onclick = () => {
        const idx = Number(el.dataset.slideIdx);
        state.promoSlideIndex = idx;
        const slider = document.getElementById("promo-slider-track");
        if (slider) {
          const cardW = slider.clientWidth * 0.8 + 10;
          slider.scrollTo({ left: idx * cardW, behavior: "smooth" });
        }
        document.querySelectorAll(".promo-dot").forEach((d, i) => d.classList.toggle("active", i === idx));
      };
    });

    const openTimeModal = () => {
      state.modal = { type: "time_picker" };
      render();
    };
    const timeBarBtn = document.getElementById("btn-booking-time-bar");
    if (timeBarBtn) timeBarBtn.onclick = openTimeModal;
    const filterTimeBtn = document.getElementById("btn-open-time-modal");
    if (filterTimeBtn) filterTimeBtn.onclick = openTimeModal;

    document.querySelectorAll("[data-tp-date]").forEach((el) => {
      el.onclick = () => { state.selectedDateId = el.dataset.tpDate; render(); };
    });
    document.querySelectorAll("[data-tp-time]").forEach((el) => {
      el.onclick = () => { state.preferredSlotTime = el.dataset.tpTime; render(); };
    });
    document.querySelectorAll("[data-tp-dur]").forEach((el) => {
      el.onclick = () => { state.preferredDuration = Number(el.dataset.tpDur); render(); };
    });
    const applyTimeBtn = document.getElementById("btn-apply-time-search");
    if (applyTimeBtn) {
      applyTimeBtn.onclick = () => {
        state.modal = null;
        state.customerTab = "venues";
        state.customerSubpage = null;
        showToast(`Menampilkan lapangan kosong untuk ${formatTimeRangeLabel()}.`);
        render();
      };
    }

    const notifBtn = document.getElementById("btn-open-notif");
    if (notifBtn) {
      notifBtn.onclick = () => {
        state.modal = { type: "notifications" };
        render();
      };
    }
    const markNotifRead = document.getElementById("btn-mark-notif-read");
    if (markNotifRead) {
      markNotifRead.onclick = () => {
        state.notifications.forEach((n) => (n.unread = false));
        render();
      };
    }

    const vouchersBtn = document.getElementById("btn-open-vouchers");
    if (vouchersBtn) {
      vouchersBtn.onclick = () => {
        state.modal = { type: "vouchers" };
        render();
      };
    }
    document.querySelectorAll("[data-claim-use-promo]").forEach((el) => {
      el.onclick = () => {
        const pid = el.dataset.claimUsePromo;
        if (!state.claimedPromos.includes(pid)) state.claimedPromos.push(pid);
        state.selectedPromoId = pid;
        state.modal = null;
        showToast("Voucher promo aktif untuk checkout!");
        render();
      };
    });

    document.querySelectorAll("[data-tfilter]").forEach((el) => {
      el.onclick = () => {
        state.ticketFilter = el.dataset.tfilter;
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
        const rawDiscount = getActivePromoDiscount();
        const discount = Math.min(price, rawDiscount);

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
          discount,
          promoCode: discount > 0 ? state.selectedPromoId : null,
          total: Math.max(0, price + D.convenienceFee - discount),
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
            ? "assets/images/venue-court-indoor.jpg"
            : sport === "FUTSAL"
            ? "assets/images/venue-futsal-real.jpg"
            : "assets/images/venue-turf-day.jpg";
        const newId = "v" + Date.now();
        state.venues.push({
          id: newId,
          merchantId: state.merchantId,
          name,
          sports: [sport],
          city,
          address: `Lokasi Cabang Baru, ${city}`,
          shortAddress: `Cabang Baru, ${city}`,
          distance: "2.0 km",
          rating: "5.0",
          reviews: 1,
          mapX: 48,
          mapY: 50,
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
