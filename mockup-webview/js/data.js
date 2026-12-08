window.MOCK_DATA = {
  cities: ["Semua Kota", "Jakarta Selatan", "Tangerang", "Bandung"],
  categories: [
    { id: "ALL", label: "Semua", icon: "assets/icons/all-sports.svg" },
    { id: "PADEL", label: "Padel", icon: "assets/icons/padel.svg" },
    { id: "MINI_SOCCER", label: "Mini Soccer", icon: "assets/icons/minisoccer.svg" },
    { id: "FUTSAL", label: "Futsal", icon: "assets/icons/futsal.svg" }
  ],
  sportLabels: {
    PADEL: "Padel",
    FUTSAL: "Futsal",
    MINI_SOCCER: "Mini Soccer"
  },
  dates: [
    { id: "2026-12-04", day: "Jum", label: "4 Des" },
    { id: "2026-12-05", day: "Sab", label: "5 Des" },
    { id: "2026-12-06", day: "Min", label: "6 Des" },
    { id: "2026-12-07", day: "Sen", label: "7 Des" }
  ],
  promos: [
    {
      id: "WELCOME50",
      badge: "Limited time!",
      title: "WELCOME OFFER",
      highlight: "HEMAT Rp50RB",
      tag: "TERSEDIA",
      subtitle: "Untuk 3 Booking Pertama",
      discount: 50000,
      theme: "green",
      venueId: "v1"
    },
    {
      id: "MALAM25",
      badge: "Limited",
      title: "DISKON MALAM",
      highlight: "HEMAT Rp35RB",
      tag: "JAM 19–22",
      subtitle: "Berlaku Semua Lapangan",
      discount: 35000,
      theme: "dark",
      venueId: "v3"
    },
    {
      id: "PADELWEEKEND",
      badge: "Weekend",
      title: "PADEL MORNING",
      highlight: "POTONGAN Rp25RB",
      tag: "KHUSUS PADEL",
      subtitle: "Main Pagi 08:00 - 10:00 WIB",
      discount: 25000,
      theme: "emerald",
      venueId: "v2"
    }
  ],
  notifications: [
    { id: "n1", title: "Tiket Terkonfirmasi", desc: "Pancoran Sport Center • Min, 6 Des 19:00 WIB siap dipakai.", time: "Baru saja", unread: true },
    { id: "n2", title: "Promo Welcome Offer", desc: "Klaim potongan Rp50.000 untuk booking lapangan pertamamu!", time: "2 jam lalu", unread: true },
    { id: "n3", title: "Refund Selesai", desc: "Dana Rp125.000 telah masuk ke Saldo JagaSport.", time: "Kemarin", unread: false }
  ],
  defaultPinnedIds: ["v1", "v3", "v2", "v4"],
  venues: [
    {
      id: "v1",
      merchantId: "m1",
      name: "Kemang Sport Hub",
      sports: ["PADEL", "FUTSAL"],
      city: "Jakarta Selatan",
      address: "Jl. Kemang Timur No. 28, Jakarta Selatan",
      shortAddress: "Kemang Timur, Jaksel",
      distance: "1.8 km",
      rating: "4.9",
      reviews: 184,
      mapX: 34,
      mapY: 44,
      image: "assets/images/venue-turf-day.jpg",
      facilities: ["Kaca Panoramic", "Lantai Vinyl Pro", "Parkir Luas", "Shower Hangat", "Sewa Raket & Bola"],
      courts: [
        { id: "c1", sport: "PADEL", name: "Court 1 (Indoor AC)", surface: "WPT Blue Turf", basePrice: 150000 },
        { id: "c2", sport: "PADEL", name: "Court 2 (Panoramic Glass)", surface: "WPT Blue Turf", basePrice: 160000 },
        { id: "c3", sport: "FUTSAL", name: "Lapangan Vinyl 1", surface: "Interlock Vinyl", basePrice: 120000 },
        { id: "c4", sport: "FUTSAL", name: "Lapangan Vinyl 2", surface: "Interlock Vinyl", basePrice: 120000 }
      ]
    },
    {
      id: "v2",
      merchantId: "m1",
      name: "BSD Arena Complex",
      sports: ["PADEL", "MINI_SOCCER"],
      city: "Tangerang",
      address: "Jl. BSD Boulevard Barat, Tangerang",
      shortAddress: "BSD Boulevard, Tangerang",
      distance: "6.5 km",
      rating: "4.8",
      reviews: 142,
      mapX: 19,
      mapY: 66,
      image: "assets/images/venue-futsal-real.jpg",
      facilities: ["Rumput FIFA", "Canopy Outdoor", "Lampu LED Stadion", "Cafe", "Parkir Mobil"],
      courts: [
        { id: "c5", sport: "PADEL", name: "Court A (Outdoor Canopy)", surface: "WPT Blue Turf", basePrice: 160000 },
        { id: "c6", sport: "MINI_SOCCER", name: "Main Pitch 7v7 FIFA", surface: "Artificial Turf FIFA", basePrice: 450000 }
      ]
    },
    {
      id: "v3",
      merchantId: "m2",
      name: "Pancoran Sport Center",
      sports: ["MINI_SOCCER", "FUTSAL"],
      city: "Jakarta Selatan",
      address: "Jl. Raya Pasar Minggu, Pancoran, Jakarta Selatan",
      shortAddress: "Pasar Minggu, Jaksel",
      distance: "2.4 km",
      rating: "4.9",
      reviews: 312,
      mapX: 62,
      mapY: 36,
      image: "assets/images/venue-turf-night.jpg",
      facilities: ["Rumput Standar FIFA", "Lampu Stadion", "Tribun", "Ruang Ganti", "Rompi & Bola"],
      courts: [
        { id: "c7", sport: "MINI_SOCCER", name: "Lapangan A (7v7 FIFA)", surface: "Artificial Turf FIFA", basePrice: 450000 },
        { id: "c8", sport: "FUTSAL", name: "Lapangan Vinyl Pro", surface: "Interlock Vinyl", basePrice: 130000 }
      ]
    },
    {
      id: "v4",
      merchantId: "m2",
      name: "Tarantula Soccer Field",
      sports: ["MINI_SOCCER", "PADEL"],
      city: "Bandung",
      address: "Jl. Soekarno Hatta No. 412, Bandung",
      shortAddress: "Soekarno Hatta, Bandung",
      distance: "4.2 km",
      rating: "4.8",
      reviews: 97,
      mapX: 78,
      mapY: 64,
      image: "assets/images/venue-court-indoor.jpg",
      facilities: ["Rumput Sintetis", "Lampu LED Malam", "Shower", "Mushola"],
      courts: [
        { id: "c9", sport: "MINI_SOCCER", name: "Main Pitch 7v7", surface: "Artificial Grass", basePrice: 380000 },
        { id: "c10", sport: "PADEL", name: "Indoor Teal Court", surface: "Panoramic Pro", basePrice: 155000 }
      ]
    }
  ],
  slotTemplates: [
    { time: "08:00 - 09:00", tier: "Pagi (Off-Peak)", mult: 1.0 },
    { time: "09:00 - 10:00", tier: "Pagi (Off-Peak)", mult: 1.0 },
    { time: "16:00 - 17:00", tier: "Normal", mult: 1.2 },
    { time: "17:00 - 18:00", tier: "Jam Sibuk", mult: 1.5 },
    { time: "18:00 - 19:00", tier: "Jam Sibuk", mult: 1.65 },
    { time: "19:00 - 20:00", tier: "Jam Sibuk", mult: 1.65 },
    { time: "20:00 - 21:00", tier: "Jam Sibuk", mult: 1.65 },
    { time: "21:00 - 22:00", tier: "Malam", mult: 1.4 }
  ],
  initialSlots: {
    "c1_2026-12-05_18:00 - 19:00": { status: "hold", by: "Menunggu QRIS (12m)" },
    "c1_2026-12-05_20:00 - 21:00": { status: "booked", by: "Andi Pratama (App Online)" },
    "c1_2026-12-05_21:00 - 22:00": { status: "walkin", by: "Pak Hendra (Walk-In Kasir)" },
    "c3_2026-12-05_19:00 - 20:00": { status: "booked", by: "Komunitas Futsal Kemang" },
    "c7_2026-12-05_19:00 - 20:00": { status: "booked", by: "Komunitas FC Jaksel" }
  },
  initialBookings: [
    {
      id: "INV-20261205-0084",
      venueId: "v3",
      venueName: "Pancoran Sport Center",
      courtId: "c7",
      courtName: "Lapangan A (7v7 FIFA)",
      date: "2026-12-06",
      dateLabel: "Min, 6 Des 2026",
      slots: ["19:00 - 20:00"],
      price: 742500,
      fee: 4000,
      total: 746500,
      method: "QRIS",
      status: "CONFIRMED",
      hoursUntilMatch: 30,
      refund: null
    }
  ],
  merchantRefundQueue: [
    {
      id: "RFD-9025",
      customer: "Rina Wijaya",
      venueName: "Kemang Sport Hub",
      court: "Court 2 (Panoramic Glass)",
      schedule: "Min, 6 Des • 18:00 - 19:00",
      hoursBefore: 18,
      paidAmount: 250000,
      refundPercent: 50,
      refundAmount: 125000,
      reason: "Anggota tim cedera mendadak saat latihan",
      status: "UNDER_REVIEW"
    }
  ],
  disputes: [
    {
      id: "DSP-104",
      customer: "Hendra Kusuma",
      venue: "Pancoran Sport Center",
      schedule: "Jum, 4 Des • 20:00 - 21:00",
      amount: 450000,
      customerNote: "Hujan deras membuat lapangan tergenang air dan tidak layak main. Admin lokasi menolak refund.",
      merchantNote: "Menurut aturan kami batal < 12 jam hangus, kami hanya tawarkan pindah jadwal minggu depan.",
      status: "OPEN"
    }
  ],
  commissionRates: {
    PADEL: 6,
    FUTSAL: 5,
    MINI_SOCCER: 5
  },
  convenienceFee: 4000,
  kycMerchants: [
    {
      id: "M-201",
      name: "Smash Padel Serpong",
      city: "Tangerang",
      sport: "Padel (4 Court)",
      bank: "BCA • 5420991120 (PT Smash Arena)",
      status: "PENDING"
    },
    {
      id: "M-202",
      name: "Garuda Mini Soccer Bekasi",
      city: "Bekasi",
      sport: "Mini Soccer 7v7 + Futsal",
      bank: "Mandiri • 1290088123 (CV Garuda Sport)",
      status: "PENDING"
    },
    {
      id: "M-101",
      name: "PT Arena Sport Nusantara (2 Lokasi)",
      city: "Jakarta Selatan & Tangerang",
      sport: "Padel, Futsal, Mini Soccer",
      bank: "BCA • 6012337710 (PT Arena Sport)",
      status: "VERIFIED"
    }
  ]
};
