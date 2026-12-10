import {
  UtensilsCrossed,
  Shirt,
  Wrench,
  Sparkles,
  Smartphone,
  SlidersHorizontal,
  MessageCircle,
  Wallet,
} from "lucide-react";
import { TEMPLATE_PRICE } from "./config";

export type UmkmCategory = "F&B" | "Fashion" | "Jasa";

export type Variant =
  | "fnb-coffee"
  | "fnb-culinary"
  | "fnb-bakery"
  | "fashion-street"
  | "fashion-modest"
  | "fashion-footwear"
  | "jasa-clean"
  | "jasa-studio"
  | "jasa-repair";

export interface ClientGalleryItem {
  title: string;
  subtitle: string;
  tag: string;
  gradient: string;
  badgeColor: string;
}

export interface ClientPriceItem {
  name: string;
  price: string;
  desc: string;
  popular?: boolean;
}

export interface ClientTestimonial {
  name: string;
  role: string;
  rating: number;
  quote: string;
}

export interface ClientLandingData {
  businessName: string;
  tagline: string;
  badge: string;
  about: string;
  location: string;
  hours: string;
  accent: string;
  accentSoft: string;
  bg: string;
  heroGradient: string;
  gallery: ClientGalleryItem[];
  pricing: ClientPriceItem[];
  testimonials: ClientTestimonial[];
  sellerContact: {
    whatsapp: string;
    whatsappMessage: string;
    instagram: string;
    instagramHandle: string;
    tiktok?: string;
    tiktokHandle?: string;
  };
}

export interface TemplateItem {
  id: string;
  slug: string;
  name: string;
  category: UmkmCategory;
  desc: string;
  price: string;
  variant: Variant;
  accent: string;
  bg: string;
  previewUrl?: string;
  highlights: string[];
  clientData: ClientLandingData;
}

export const UMKM_CATEGORIES: {
  id: UmkmCategory;
  name: string;
  desc: string;
  icon: typeof UtensilsCrossed;
}[] = [
    {
      id: "F&B",
      name: "F&B",
      desc: "Kedai kopi, kuliner rumahan, katering, bakery, dan minuman kekinian.",
      icon: UtensilsCrossed,
    },
    {
      id: "Fashion",
      name: "Fashion",
      desc: "Brand pakaian lokal, butik hijab, streetwear, tas, dan aksesoris.",
      icon: Shirt,
    },
    {
      id: "Jasa",
      name: "Jasa",
      desc: "Laundry express, cuci sepatu, fotografi produk, desain, dan servis panggilan.",
      icon: Wrench,
    },
  ];

export const TEMPLATES: TemplateItem[] = [
  {
    id: "t1",
    slug: "yumie",
    name: "Yumie",
    category: "F&B",
    desc: "Template menarik untuk kedai mie, kuliner kekinian, dan usaha F&B lokal dengan menu harga jelas.",
    price: TEMPLATE_PRICE,
    variant: "fnb-coffee",
    accent: "#B45309",
    bg: "#FEF3C7",
    previewUrl: "https://yumie-iota.vercel.app/",
    highlights: ["Profil Kedai & Jam Buka", "Galeri Menu Signature", "Daftar Harga & Order WA"],
    clientData: {
      businessName: "Yumie",
      tagline: "Seduhan Kopi Arabika Lokal Setiap Hari",
      badge: "F&B • Kedai Kopi",
      about:
        "Kopi Senja menyajikan kopi susu gula aren, manual brew pilihan, dan pastry hangat yang dibuat segar setiap pagi. Cocok untuk teman kerja maupun santai sore bersama kerabat.",
      location: "Jl. Melati No. 18, Bandung",
      hours: "Setiap hari • 08.00 – 22.00 WIB",
      accent: "#B45309",
      accentSoft: "#FEF3C7",
      bg: "#FFFBEB",
      heroGradient: "linear-gradient(135deg, #451A03 0%, #92400E 55%, #D97706 100%)",
      gallery: [
        {
          title: "Es Kopi Susu Senja",
          subtitle: "Arabika house blend + gula aren organik",
          tag: "Best Seller",
          gradient: "linear-gradient(135deg, #78350F 0%, #D97706 100%)",
          badgeColor: "#FEF3C7",
        },
        {
          title: "Matcha Cream Latte",
          subtitle: "Pure Uji matcha dengan susu oat creamy",
          tag: "Favorit",
          gradient: "linear-gradient(135deg, #14532D 0%, #4ADE80 100%)",
          badgeColor: "#DCFCE7",
        },
        {
          title: "Butter Croissant",
          subtitle: "Dipanggang renyah setiap pagi",
          tag: "Fresh Bake",
          gradient: "linear-gradient(135deg, #9A3412 0%, #FB923C 100%)",
          badgeColor: "#FFEDD5",
        },
        {
          title: "Paket Kopi 1 Liter",
          subtitle: "Pas untuk rapat kantor & kumpul keluarga",
          tag: "Hemat",
          gradient: "linear-gradient(135deg, #1E293B 0%, #78350F 100%)",
          badgeColor: "#FDE68A",
        },
      ],
      pricing: [
        {
          name: "Es Kopi Susu Senja (Cup)",
          price: "Rp 22.000",
          desc: "Espresso double shot, susu segar, dan gula aren murni.",
          popular: true,
        },
        {
          name: "Matcha / Cokelat Signature",
          price: "Rp 25.000",
          desc: "Pilihan minuman non-kopi creamy, tersedia panas & dingin.",
        },
        {
          name: "Paket Bundling Kopi + Croissant",
          price: "Rp 39.000",
          desc: "1 minuman signature bebas pilih + 1 butter croissant hangat.",
          popular: true,
        },
        {
          name: "Botol 1 Liter (5–6 Gelas)",
          price: "Rp 85.000",
          desc: "Tahan hingga 3 hari di kulkas, siap kirim area kota.",
        },
      ],
      testimonials: [
        {
          name: "Raka Pratama",
          role: "Pelanggan Tetap",
          rating: 5,
          quote: "Kopi susunya pas banget, nggak terlalu manis dan aroma kopinya kerasa. Pesan lewat WA juga cepat diantar!",
        },
        {
          name: "Dina Kusuma",
          role: "Admin Kantor",
          rating: 5,
          quote: "Sering pesan paket 1 liter buat meeting tim. Kemasan rapi dan selalu datang tepat waktu.",
        },
        {
          name: "Budi Santoso",
          role: "Warga Sekitar",
          rating: 5,
          quote: "Croissant-nya renyah banget kalau dipesan pagi. Harga ramah di kantong.",
        },
      ],
      sellerContact: {
        whatsapp: "6282233516288",
        whatsappMessage: "Halo Kopi Senja, saya ingin pesan menu dari landing page.",
        instagram: "https://instagram.com/kopisenja.demo",
        instagramHandle: "@kopisenja.demo",
        tiktok: "https://tiktok.com/@kopisenja.demo",
        tiktokHandle: "@kopisenja.demo",
      },
    },
  },
  {
    id: "t2",
    slug: "dapur-nusantara",
    name: "Dapur Nusantara",
    category: "F&B",
    desc: "Desain menggugah selera untuk katering harian, nasi kotak, dan usaha kuliner rumahan.",
    price: TEMPLATE_PRICE,
    variant: "fnb-culinary",
    accent: "#DC2626",
    bg: "#FEE2E2",
    highlights: ["Katalog Paket Katering", "Rincian Harga Transparan", "Testimoni Pelanggan"],
    clientData: {
      businessName: "Dapur Nusantara Catering",
      tagline: "Masakan Rumahan Halal, Higienis & Tepat Waktu",
      badge: "F&B • Kuliner & Katering",
      about:
        "Melayani pesanan nasi kotak, tumpeng mini, dan katering harian untuk acara kantor, pengajian, hingga arisan keluarga dengan bumbu rempah Nusantara asli.",
      location: "Jl. Diponegoro No. 42, Surabaya",
      hours: "Senin – Minggu • 06.00 – 20.00 WIB",
      accent: "#DC2626",
      accentSoft: "#FEE2E2",
      bg: "#FFF5F5",
      heroGradient: "linear-gradient(135deg, #7F1D1D 0%, #DC2626 60%, #F97316 100%)",
      gallery: [
        {
          title: "Nasi Kotak Ayam Bakar",
          subtitle: "Ayam bakar madu, lalapan, sambal & tempe orek",
          tag: "Terlaris",
          gradient: "linear-gradient(135deg, #991B1B 0%, #EA580C 100%)",
          badgeColor: "#FEE2E2",
        },
        {
          title: "Tumpeng Mini Spesial",
          subtitle: "Nasi kuning gurih dengan 6 lauk pendamping",
          tag: "Acara",
          gradient: "linear-gradient(135deg, #B45309 0%, #FACC15 100%)",
          badgeColor: "#FEF9C3",
        },
        {
          title: "Paket Rendang Daging",
          subtitle: "Daging empuk bumbu Padang asli",
          tag: "Premium",
          gradient: "linear-gradient(135deg, #450A0A 0%, #B91C1C 100%)",
          badgeColor: "#FECACA",
        },
        {
          title: "Snack Box Rapat",
          subtitle: "3 kue basah pilihan + air mineral",
          tag: "Kantor",
          gradient: "linear-gradient(135deg, #0F766E 0%, #14B8A6 100%)",
          badgeColor: "#CCFBF1",
        },
      ],
      pricing: [
        {
          name: "Nasi Kotak Hemat",
          price: "Rp 25.000 / box",
          desc: "Nasi putih, ayam goreng lengkuas, sayur asem/capcay, sambal & kerupuk.",
        },
        {
          name: "Nasi Kotak Nusantara Komplit",
          price: "Rp 35.000 / box",
          desc: "Nasi uduk/putih, ayam bakar madu, telur balado, perkedel, buah & air mineral.",
          popular: true,
        },
        {
          name: "Tumpeng Mini (Min. 15 Pax)",
          price: "Rp 42.000 / pax",
          desc: "Kemasan mika eksklusif + stiker ucapan gratis untuk acara spesial.",
          popular: true,
        },
        {
          name: "Snack Box 3 Kue + Air",
          price: "Rp 15.000 / box",
          desc: "Risoles mayo, lemper ayam, brownies kukus, dan air mineral.",
        },
      ],
      testimonials: [
        {
          name: "Ibu Ratna Wijaya",
          role: "Acara Syukuran",
          rating: 5,
          quote: "Pesan 80 box nasi kuning tumpeng mini, semuanya masih hangat dan tamu memuji rasanya enak sekali.",
        },
        {
          name: "Fajar Nugroho",
          role: "Event Organizer",
          rating: 5,
          quote: "Sudah 4 kali pakai Dapur Nusantara untuk seminar. Pengiriman selalu on-time.",
        },
        {
          name: "Siti Rahma",
          role: "Karyawan Swasta",
          rating: 5,
          quote: "Admin ramah, gampang diskusi menu lewat WA, dan porsinya mengenyangkan.",
        },
      ],
      sellerContact: {
        whatsapp: "6282233516288",
        whatsappMessage: "Halo Dapur Nusantara, saya ingin tanya paket nasi kotak/katering.",
        instagram: "https://instagram.com/dapurnusantara.demo",
        instagramHandle: "@dapurnusantara.demo",
        tiktok: "https://tiktok.com/@dapurnusantara.demo",
        tiktokHandle: "@dapurnusantara.demo",
      },
    },
  },
  {
    id: "t7",
    slug: "roti-manis",
    name: "Roti Manis Bakery",
    category: "F&B",
    desc: "Landing page hangat untuk toko roti, dessert box, kue ulang tahun, dan hampers pastry rumahan.",
    price: TEMPLATE_PRICE,
    variant: "fnb-bakery",
    accent: "#EA580C",
    bg: "#FFEDD5",
    highlights: ["Galeri Roti & Pastry", "Daftar Harga Box & Cake", "Order Pre-Order via WA"],
    clientData: {
      businessName: "Roti Manis Artisan Bakery",
      tagline: "Roti Lembut & Pastry Hangat Dipanggang Setiap Pagi",
      badge: "F&B • Bakery & Dessert",
      about:
        "Roti Manis menghadirkan aneka roti lembut tanpa pengawet, cheesecake lumer, dan paket hampers kue untuk hadiah spesial maupun teman minum teh di rumah.",
      location: "Jl. Kemang Raya No. 27, Jakarta Selatan",
      hours: "Setiap hari • 07.00 – 20.00 WIB",
      accent: "#EA580C",
      accentSoft: "#FFEDD5",
      bg: "#FFF7ED",
      heroGradient: "linear-gradient(135deg, #7C2D12 0%, #EA580C 60%, #FB923C 100%)",
      gallery: [
        {
          title: "Cinnamon Roll Box (Isi 6)",
          subtitle: "Cream cheese frosting lembut & kayu manis wangi",
          tag: "Best Seller",
          gradient: "linear-gradient(135deg, #9A3412 0%, #F97316 100%)",
          badgeColor: "#FFEDD5",
        },
        {
          title: "Basque Burnt Cheesecake",
          subtitle: "Lumer di tengah, manis seimbang & creamy",
          tag: "Favorit",
          gradient: "linear-gradient(135deg, #B45309 0%, #FBBF24 100%)",
          badgeColor: "#FEF3C7",
        },
        {
          title: "Milk Bun Hokkaido",
          subtitle: "Roti sobek super lembut dengan krim susu segar",
          tag: "Fresh Bake",
          gradient: "linear-gradient(135deg, #C2410C 0%, #FDBA74 100%)",
          badgeColor: "#FFEDD5",
        },
        {
          title: "Hampers Pastry Gift",
          subtitle: "Box pita eksklusif + kartu ucapan gratis",
          tag: "Hampers",
          gradient: "linear-gradient(135deg, #78350F 0%, #D97706 100%)",
          badgeColor: "#FEF3C7",
        },
      ],
      pricing: [
        {
          name: "Milk Bun Hokkaido (Box Isi 4)",
          price: "Rp 48.000",
          desc: "Tersedia varian Original Milk, Cokelat Belgian, dan Matcha.",
          popular: true,
        },
        {
          name: "Cinnamon Roll Box (Isi 6)",
          price: "Rp 75.000",
          desc: "Dibuat fresh saat dipesan, hangat sampai tujuan.",
          popular: true,
        },
        {
          name: "Basque Burnt Cheesecake (15 cm)",
          price: "Rp 145.000",
          desc: "Cocok untuk ulang tahun, gratis topper & lilin.",
        },
        {
          name: "Paket Hampers Bakery Spesial",
          price: "Rp 165.000",
          desc: "Kombinasi 8 pastry pilihan dalam hardbox cantik.",
        },
      ],
      testimonials: [
        {
          name: "Nadia Kartika",
          role: "Pembeli Jakarta",
          rating: 5,
          quote: "Milk bun-nya empuk banget dan krimnya nggak bikin eneg. Pesan pagi lewat WA, siang sudah sampai!",
        },
        {
          name: "Rizky Ramadhan",
          role: "Pelanggan Hampers",
          rating: 5,
          quote: "Beli paket hampers buat klien kantor, tampilannya rapi banget dan semuanya bilang enak.",
        },
        {
          name: "Laras Putri",
          role: "Pelanggan Tetap",
          rating: 5,
          quote: "Cheesecake-nya selalu jadi andalan setiap ada ulang tahun keluarga.",
        },
      ],
      sellerContact: {
        whatsapp: "6282233516288",
        whatsappMessage: "Halo Roti Manis Bakery, saya ingin pesan roti/pastry.",
        instagram: "https://instagram.com/rotimanis.demo",
        instagramHandle: "@rotimanis.demo",
        tiktok: "https://tiktok.com/@rotimanis.demo",
        tiktokHandle: "@rotimanis.demo",
      },
    },
  },
  {
    id: "t3",
    slug: "maison",
    name: "Maison",
    category: "Fashion",
    desc: "Tampilan modern untuk brand kaos, streetwear, dan pakaian kasual lokal.",
    price: TEMPLATE_PRICE,
    variant: "fashion-street",
    accent: "#2563EB",
    bg: "#DBEAFE",
    previewUrl: "https://maison-zeta-one.vercel.app/",
    highlights: ["Lookbook Galeri Produk", "Panduan Harga & Paket", "Tautan WA & Sosmed Toko"],
    clientData: {
      businessName: "Maison",
      tagline: "Essential Streetwear Nyaman untuk Aktivitas Harian",
      badge: "Fashion • Local Brand",
      about:
        "Loka Apparel menghadirkan koleksi kaos heavyweight cotton 24s, kemeja boxy, dan outerwear minimalis yang dirancang khusus untuk iklim tropis Indonesia.",
      location: "Jakarta Selatan • Kirim Seluruh Indonesia",
      hours: "Admin Online • 09.00 – 21.00 WIB",
      accent: "#2563EB",
      accentSoft: "#DBEAFE",
      bg: "#F8FAFC",
      heroGradient: "linear-gradient(135deg, #0F172A 0%, #1E3A8A 60%, #2563EB 100%)",
      gallery: [
        {
          title: "Heavyweight Boxy Tee",
          subtitle: "Cotton Combed 24s • Hitam, Putih, Navy",
          tag: "New Drop",
          gradient: "linear-gradient(135deg, #1E293B 0%, #475569 100%)",
          badgeColor: "#E2E8F0",
        },
        {
          title: "Workshirt Oversized",
          subtitle: "Katun twill adem dengan saku utilitas",
          tag: "Best Seller",
          gradient: "linear-gradient(135deg, #1D4ED8 0%, #60A5FA 100%)",
          badgeColor: "#DBEAFE",
        },
        {
          title: "Relaxed Cargo Pants",
          subtitle: "Potongan rapi & fleksibel dipakai harian",
          tag: "Limited",
          gradient: "linear-gradient(135deg, #334155 0%, #0F172A 100%)",
          badgeColor: "#CBD5E1",
        },
        {
          title: "Canvas Daily Tote",
          subtitle: "Muat laptop 14 inci, jahitan ganda kuat",
          tag: "Aksesoris",
          gradient: "linear-gradient(135deg, #0369A1 0%, #38BDF8 100%)",
          badgeColor: "#E0F2FE",
        },
      ],
      pricing: [
        {
          name: "Heavyweight Boxy Tee",
          price: "Rp 119.000",
          desc: "Tersedia ukuran M, L, XL, XXL. Bahan tebal tapi tetap adem.",
          popular: true,
        },
        {
          name: "Workshirt Oversized",
          price: "Rp 189.000",
          desc: "Pilihan warna Charcoal, Olive, dan Steel Blue.",
        },
        {
          name: "Bundle 2 Kaos Hemat",
          price: "Rp 215.000",
          desc: "Bebas pilih warna & ukuran, gratis stiker pack Loka.",
          popular: true,
        },
        {
          name: "Relaxed Cargo Pants",
          price: "Rp 229.000",
          desc: "Pinggang karet elastis dengan tali serut tersembunyi.",
        },
      ],
      testimonials: [
        {
          name: "Dimas Aditya",
          role: "Pembeli Jakarta",
          rating: 5,
          quote: "Cutting boxy-nya pas banget di badan, bahannya tebal tapi nggak bikin gerah. Bakal repeat order!",
        },
        {
          name: "Kevin Mahendra",
          role: "Pembeli Yogyakarta",
          rating: 5,
          quote: "Pengiriman cepat, packing zip-lock rapi. Admin WA juga bantu rekomendasikan ukuran yang pas.",
        },
        {
          name: "Nadia Putri",
          role: "Pembeli Surabaya",
          rating: 5,
          quote: "Beli paket bundle 2 kaos buat kado, bahannya premium banget di harga segini.",
        },
      ],
      sellerContact: {
        whatsapp: "6282233516288",
        whatsappMessage: "Halo Loka Apparel, saya mau cek stok ukuran dan pesan produk.",
        instagram: "https://instagram.com/lokaapparel.demo",
        instagramHandle: "@lokaapparel.demo",
        tiktok: "https://tiktok.com/@lokaapparel.demo",
        tiktokHandle: "@lokaapparel.demo",
      },
    },
  },
  {
    id: "t4",
    slug: "nusa-modest",
    name: "Nusa Modest",
    category: "Fashion",
    desc: "Template elegan untuk butik hijab, busana muslimah, dan koleksi modest wear.",
    price: TEMPLATE_PRICE,
    variant: "fashion-modest",
    accent: "#BE185D",
    bg: "#FCE7F3",
    highlights: ["Nuansa Butik Elegan", "Galeri Koleksi Busana", "Order Cepat WhatsApp"],
    clientData: {
      businessName: "Nusa Modest Boutique",
      tagline: "Busana Muslimah Lembut, Anggun & Nyaman Seharian",
      badge: "Fashion • Modest Wear",
      about:
        "Nusa Modest merancang pashmina silk, dress rayon premium, dan setelan modest wear dengan warna earth-tone yang lembut untuk acara kasual maupun formal.",
      location: "Solo & Pengiriman Seluruh Indonesia",
      hours: "Senin – Sabtu • 08.30 – 20.00 WIB",
      accent: "#BE185D",
      accentSoft: "#FCE7F3",
      bg: "#FDF2F8",
      heroGradient: "linear-gradient(135deg, #831843 0%, #BE185D 60%, #EC4899 100%)",
      gallery: [
        {
          title: "Pashmina Silk Shimmer",
          subtitle: "Jatuh lembut, mudah dibentuk & tidak licin",
          tag: "Favorit",
          gradient: "linear-gradient(135deg, #9D174D 0%, #F472B6 100%)",
          badgeColor: "#FCE7F3",
        },
        {
          title: "Alya Midi Dress",
          subtitle: "Rayon twill adem, busui & wudhu friendly",
          tag: "Best Seller",
          gradient: "linear-gradient(135deg, #701A75 0%, #C084FC 100%)",
          badgeColor: "#F3E8FF",
        },
        {
          title: "Setelan Tunik Linen",
          subtitle: "Look effortless untuk kerja & hangout",
          tag: "Terbaru",
          gradient: "linear-gradient(135deg, #9F1239 0%, #FB7185 100%)",
          badgeColor: "#FFE4E6",
        },
        {
          title: "Hampers Gift Box",
          subtitle: "2 hijab + inner + kartu ucapan eksklusif",
          tag: "Kado",
          gradient: "linear-gradient(135deg, #881337 0%, #E11D48 100%)",
          badgeColor: "#FCE7F3",
        },
      ],
      pricing: [
        {
          name: "Pashmina Silk Shimmer",
          price: "Rp 59.000",
          desc: "Ukuran 180 x 75 cm, tersedia 12 pilihan warna earth-tone.",
          popular: true,
        },
        {
          name: "Alya Midi Dress",
          price: "Rp 175.000",
          desc: "All size fit to XL, resleting depan & saku samping kanan.",
          popular: true,
        },
        {
          name: "Setelan Tunik & Kulot Linen",
          price: "Rp 235.000",
          desc: "Linen premium tidak menerawang, jahitan butik rapi.",
        },
        {
          name: "Paket Hampers Gift Box",
          price: "Rp 145.000",
          desc: "Cocok untuk hadiah ulang tahun, wisuda, atau hantaran.",
        },
      ],
      testimonials: [
        {
          name: "Aulia Rahmawati",
          role: "Pembeli Semarang",
          rating: 5,
          quote: "Dress-nya adem banget dipakai seharian dan jahitannya rapi. Warnanya persis seperti di foto katalog.",
        },
        {
          name: "Salsabila N.",
          role: "Pembeli Bekasi",
          rating: 5,
          quote: "Pashminanya gampang diatur dan kelihatan mewah. Sudah koleksi 4 warna dari Nusa Modest!",
        },
        {
          name: "Dewi Lestari",
          role: "Pembeli Malang",
          rating: 5,
          quote: "Pesan hampers buat kado sahabat, box-nya cantik dan pengiriman super cepat.",
        },
      ],
      sellerContact: {
        whatsapp: "6282233516288",
        whatsappMessage: "Halo Nusa Modest, saya ingin pesan koleksi busana/hijab.",
        instagram: "https://instagram.com/nusamodest.demo",
        instagramHandle: "@nusamodest.demo",
        tiktok: "https://tiktok.com/@nusamodest.demo",
        tiktokHandle: "@nusamodest.demo",
      },
    },
  },
  {
    id: "t8",
    slug: "langkah-studio",
    name: "Langkah Studio",
    category: "Fashion",
    desc: "Etalase modern untuk brand sepatu lokal, sandal kulit, tas harian, dan aksesoris fashion.",
    price: TEMPLATE_PRICE,
    variant: "fashion-footwear",
    accent: "#0F766E",
    bg: "#CCFBF1",
    highlights: ["Katalog Sepatu & Tas", "Rincian Ukuran & Harga", "Order Cepat via WA"],
    clientData: {
      businessName: "Langkah Studio Footwear",
      tagline: "Sepatu & Tas Lokal Ringan untuk Langkah Harian",
      badge: "Fashion • Footwear & Bag",
      about:
        "Langkah Studio memproduksi sneakers kanvas vulcanized, loafer kasual, dan tas selempang minimalis karya pengrajin lokal dengan bantalan empuk untuk dipakai seharian.",
      location: "Bandung • Pengiriman Seluruh Indonesia",
      hours: "Senin – Minggu • 09.00 – 21.00 WIB",
      accent: "#0F766E",
      accentSoft: "#CCFBF1",
      bg: "#F0FDFA",
      heroGradient: "linear-gradient(135deg, #134E4A 0%, #0F766E 60%, #14B8A6 100%)",
      gallery: [
        {
          title: "Kala Low Canvas",
          subtitle: "Kanvas 12oz + insole foam empuk, size 37–44",
          tag: "Best Seller",
          gradient: "linear-gradient(135deg, #115E59 0%, #2DD4BF 100%)",
          badgeColor: "#CCFBF1",
        },
        {
          title: "Sora Everyday Loafer",
          subtitle: "Kulit sintetis lembut, cocok untuk kerja & santai",
          tag: "Rapi",
          gradient: "linear-gradient(135deg, #1E293B 0%, #0F766E 100%)",
          badgeColor: "#E2E8F0",
        },
        {
          title: "Bumi Comfort Slide",
          subtitle: "Sandal slip-on ringan anti-selip",
          tag: "Harian",
          gradient: "linear-gradient(135deg, #0D9488 0%, #5EEAD4 100%)",
          badgeColor: "#CCFBF1",
        },
        {
          title: "Nara Mini Sling Bag",
          subtitle: "Water-repellent nylon dengan 3 kompartemen",
          tag: "Baru",
          gradient: "linear-gradient(135deg, #0F172A 0%, #334155 100%)",
          badgeColor: "#E2E8F0",
        },
      ],
      pricing: [
        {
          name: "Kala Low Canvas Sneakers",
          price: "Rp 249.000",
          desc: "Pilihan warna Cream, Black-White, dan Forest Green. Garansi lem 30 hari.",
          popular: true,
        },
        {
          name: "Sora Everyday Loafer",
          price: "Rp 279.000",
          desc: "Sol karet fleksibel, tidak bikin lecet untuk pemakaian kerja.",
        },
        {
          name: "Bumi Comfort Slide",
          price: "Rp 115.000",
          desc: "Tersedia ukuran 36–44, ringan & mudah dibersihkan.",
        },
        {
          name: "Bundling Sepatu + Sling Bag",
          price: "Rp 349.000",
          desc: "Lebih hemat Rp 50.000 + gratis kaus kaki premium.",
          popular: true,
        },
      ],
      testimonials: [
        {
          name: "Fikri Hakim",
          role: "Pembeli Depok",
          rating: 5,
          quote: "Sneakers lokal paling nyaman yang pernah saya pakai. Insole-nya empuk buat jalan jauh!",
        },
        {
          name: "Vina Marisa",
          role: "Pembeli Surabaya",
          rating: 5,
          quote: "Loafer-nya rapi banget buat dipakai ke kantor, size chart-nya akurat dan admin WA cepat balas.",
        },
        {
          name: "Damar Setiawan",
          role: "Pembeli Medan",
          rating: 5,
          quote: "Ambil paket bundling sepatu + sling bag, kualitas jahitan jauh di atas harganya.",
        },
      ],
      sellerContact: {
        whatsapp: "6282233516288",
        whatsappMessage: "Halo Langkah Studio, saya ingin cek ketersediaan ukuran sepatu/tas.",
        instagram: "https://instagram.com/langkahstudio.demo",
        instagramHandle: "@langkahstudio.demo",
        tiktok: "https://tiktok.com/@langkahstudio.demo",
        tiktokHandle: "@langkahstudio.demo",
      },
    },
  },
  {
    id: "t5",
    slug: "bersihkilat",
    name: "BersihKilat",
    category: "Jasa",
    desc: "Landing page bersih & terpercaya untuk jasa laundry express, cuci sepatu, dan perawatan rumah.",
    price: TEMPLATE_PRICE,
    variant: "jasa-clean",
    accent: "#059669",
    bg: "#D1FAE5",
    previewUrl: "https://bersihkilat.vercel.app/",
    highlights: ["Daftar Paket Layanan", "Galeri Hasil Pengerjaan", "Booking via WhatsApp"],
    clientData: {
      businessName: "BersihKilat",
      tagline: "Jasa Cuci Sepatu, Tas & Laundry Express Antar-Jemput",
      badge: "Jasa • Cleaning & Care",
      about:
        "Kilau Clean menangani perawatan sepatu sneakers, kulit, tas branded, hingga laundry pakaian kilat dengan cairan pembersih aman dan layanan antar-jemput gratis area kota.",
      location: "Jl. Kaliurang KM 6, Yogyakarta",
      hours: "Setiap hari • 08.00 – 21.00 WIB",
      accent: "#059669",
      accentSoft: "#D1FAE5",
      bg: "#ECFDF5",
      heroGradient: "linear-gradient(135deg, #064E3B 0%, #059669 60%, #10B981 100%)",
      gallery: [
        {
          title: "Deep Clean Sneakers",
          subtitle: "Bersih menyeluruh insole, midsole & upper",
          tag: "Populer",
          gradient: "linear-gradient(135deg, #047857 0%, #34D399 100%)",
          badgeColor: "#D1FAE5",
        },
        {
          title: "Unyellowing Midsole",
          subtitle: "Mengembalikan warna putih sol menguning",
          tag: "Treatment",
          gradient: "linear-gradient(135deg, #0F766E 0%, #2DD4BF 100%)",
          badgeColor: "#CCFBF1",
        },
        {
          title: "Bag & Backpack Care",
          subtitle: "Pembersihan lembut + anti-jamur",
          tag: "Aman",
          gradient: "linear-gradient(135deg, #065F46 0%, #6EE7B7 100%)",
          badgeColor: "#D1FAE5",
        },
        {
          title: "Antar-Jemput Gratis",
          subtitle: "Kurir jemput langsung ke rumah/kos Anda",
          tag: "Gratis",
          gradient: "linear-gradient(135deg, #115E59 0%, #14B8A6 100%)",
          badgeColor: "#CCFBF1",
        },
      ],
      pricing: [
        {
          name: "Fast Clean Sepatu (1 Hari)",
          price: "Rp 25.000",
          desc: "Pembersihan bagian luar (upper & midsole) selesai 24 jam.",
        },
        {
          name: "Deep Clean Full Treatment",
          price: "Rp 40.000",
          desc: "Pembersihan menyeluruh luar-dalam, tali sepatu & parfum anti-bakteri.",
          popular: true,
        },
        {
          name: "Deep Clean + Unyellowing",
          price: "Rp 65.000",
          desc: "Perawatan lengkap untuk sol putih yang sudah menguning.",
          popular: true,
        },
        {
          name: "Cuci Tas Ransel / Tote",
          price: "Rp 35.000",
          desc: "Pembersihan manual aman untuk bahan kanvas, nilon, dan kulit sintetis.",
        },
      ],
      testimonials: [
        {
          name: "Bagas Prakoso",
          role: "Mahasiswa",
          rating: 5,
          quote: "Sneakers putih saya balik kinclong lagi kayak baru! Jemput-antarnya juga gratis dan tepat waktu.",
        },
        {
          name: "Tania Wulandari",
          role: "Karyawan",
          rating: 5,
          quote: "Cuci tas kerja di sini aman banget, noda tinta hilang tanpa merusak warna bahan.",
        },
        {
          name: "Hendra Wijaya",
          role: "Pelanggan Tetap",
          rating: 5,
          quote: "Booking lewat WhatsApp gampang banget, ada update foto sebelum dan sesudah dicuci.",
        },
      ],
      sellerContact: {
        whatsapp: "6282233516288",
        whatsappMessage: "Halo Kilau Clean, saya ingin booking jasa cuci sepatu/antar-jemput.",
        instagram: "https://instagram.com/kilauclean.demo",
        instagramHandle: "@kilauclean.demo",
        tiktok: "https://tiktok.com/@kilauclean.demo",
        tiktokHandle: "@kilauclean.demo",
      },
    },
  },
  {
    id: "t6",
    slug: "studio-rupa",
    name: "Studio Rupa",
    category: "Jasa",
    desc: "Desain profesional untuk jasa foto produk, desain grafis, agency kecil, dan konsultan kreatif.",
    price: TEMPLATE_PRICE,
    variant: "jasa-studio",
    accent: "#4F46E5",
    bg: "#E0E7FF",
    highlights: ["Portofolio Hasil Karya", "Paket Harga Jelas", "Konsultasi Langsung WA"],
    clientData: {
      businessName: "Studio Rupa Kreatif",
      tagline: "Jasa Foto Produk & Desain Konten Sosial Media UMKM",
      badge: "Jasa • Foto & Desain",
      about:
        "Membantu brand UMKM tampil lebih meyakinkan melalui foto katalog produk beresolusi tinggi, desain feed Instagram, dan materi promosi siap tayang.",
      location: "Tangerang Selatan • Terima Kirim Produk",
      hours: "Senin – Sabtu • 09.00 – 18.00 WIB",
      accent: "#4F46E5",
      accentSoft: "#E0E7FF",
      bg: "#EEF2FF",
      heroGradient: "linear-gradient(135deg, #1E1B4B 0%, #4338CA 60%, #6366F1 100%)",
      gallery: [
        {
          title: "Foto Katalog E-Commerce",
          subtitle: "Background bersih + lighting studio tajam",
          tag: "Katalog",
          gradient: "linear-gradient(135deg, #312E81 0%, #6366F1 100%)",
          badgeColor: "#E0E7FF",
        },
        {
          title: "Foto Konsep Lifestyle",
          subtitle: "Styling properti tematik sesuai identitas brand",
          tag: "Best Seller",
          gradient: "linear-gradient(135deg, #4C1D95 0%, #A78BFA 100%)",
          badgeColor: "#EDE9FE",
        },
        {
          title: "Desain Feed & Story IG",
          subtitle: "Template promosi konsisten & menarik klik",
          tag: "Sosmed",
          gradient: "linear-gradient(135deg, #1D4ED8 0%, #38BDF8 100%)",
          badgeColor: "#E0F2FE",
        },
        {
          title: "Video Reels Produk",
          subtitle: "Video pendek 15–30 detik siap iklan",
          tag: "Video",
          gradient: "linear-gradient(135deg, #3730A3 0%, #818CF8 100%)",
          badgeColor: "#E0E7FF",
        },
      ],
      pricing: [
        {
          name: "Paket Foto Katalog (10 Foto)",
          price: "Rp 150.000",
          desc: "Background polos/warna solid, editing warna & resolusi HD.",
        },
        {
          name: "Paket Foto Konsep (10 Foto)",
          price: "Rp 290.000",
          desc: "Termasuk properti styling, arah konsep & 2x revisi minor.",
          popular: true,
        },
        {
          name: "Desain 12 Konten Instagram",
          price: "Rp 350.000",
          desc: "9 desain feed + 3 story promosi siap unggah.",
          popular: true,
        },
        {
          name: "Video Reels Produk (1 Video)",
          price: "Rp 180.000",
          desc: "Durasi 15–30 detik lengkap dengan transisi & teks promosi.",
        },
      ],
      testimonials: [
        {
          name: "Clara Wijaya",
          role: "Owner Skincare Lokal",
          rating: 5,
          quote: "Hasil foto konsepnya bikin produk kami kelihatan jauh lebih premium. Penjualan di marketplace ikut naik!",
        },
        {
          name: "Arif Hidayat",
          role: "Owner Kopi Kemasan",
          rating: 5,
          quote: "Cukup kirim sampel produk lewat kurir, 3 hari hasil foto sudah dikirim via Google Drive. Praktis banget.",
        },
        {
          name: "Maya Sari",
          role: "UMKM Kuliner",
          rating: 5,
          quote: "Timnya komunikatif saat diskusi konsep di WhatsApp, hasil desain feed-nya rapi dan sesuai warna brand.",
        },
      ],
      sellerContact: {
        whatsapp: "6282233516288",
        whatsappMessage: "Halo Studio Rupa, saya ingin konsultasi paket foto produk / desain.",
        instagram: "https://instagram.com/studiorupa.demo",
        instagramHandle: "@studiorupa.demo",
        tiktok: "https://tiktok.com/@studiorupa.demo",
        tiktokHandle: "@studiorupa.demo",
      },
    },
  },
  {
    id: "t9",
    slug: "servis-cepat",
    name: "Servis Cepat Home",
    category: "Jasa",
    desc: "Template informatif untuk jasa servis AC, perbaikan elektronik, dan teknisi panggilan bergaransi.",
    price: TEMPLATE_PRICE,
    variant: "jasa-repair",
    accent: "#0284C7",
    bg: "#E0F2FE",
    highlights: ["Daftar Layanan & Tarif Jelas", "Bukti Testimoni Klien", "Panggil Teknisi via WA"],
    clientData: {
      businessName: "Servis Cepat Home Care",
      tagline: "Jasa Cuci & Servis AC Panggilan Cepat, Rapi & Bergaransi",
      badge: "Jasa • Teknisi Panggilan",
      about:
        "Servis Cepat melayani cuci AC berkala, isi freon, bongkar pasang AC, serta perbaikan kulkas dan mesin cuci untuk rumah, kos, maupun kantor dengan teknisi berpengalaman.",
      location: "Area Jabodetabek • Panggilan ke Lokasi",
      hours: "Setiap hari • 07.30 – 20.30 WIB",
      accent: "#0284C7",
      accentSoft: "#E0F2FE",
      bg: "#F0F9FF",
      heroGradient: "linear-gradient(135deg, #0C4A6E 0%, #0284C7 60%, #38BDF8 100%)",
      gallery: [
        {
          title: "Cuci AC Split Rutin",
          subtitle: "Pembersihan indoor & outdoor + cek tekanan freon",
          tag: "Terlaris",
          gradient: "linear-gradient(135deg, #0369A1 0%, #38BDF8 100%)",
          badgeColor: "#E0F2FE",
        },
        {
          title: "Tambah & Isi Freon",
          subtitle: "Freon R32 / R410A asli, AC kembali dingin maksimal",
          tag: "Bergaransi",
          gradient: "linear-gradient(135deg, #075985 0%, #0EA5E9 100%)",
          badgeColor: "#E0F2FE",
        },
        {
          title: "Bongkar Pasang AC",
          subtitle: "Pemasangan rapi untuk pindah rumah atau unit baru",
          tag: "Profesional",
          gradient: "linear-gradient(135deg, #1E3A8A 0%, #60A5FA 100%)",
          badgeColor: "#DBEAFE",
        },
        {
          title: "Servis Kulkas & Mesin Cuci",
          subtitle: "Diagnosa transparan sebelum pengerjaan",
          tag: "Rumahan",
          gradient: "linear-gradient(135deg, #0F766E 0%, #38BDF8 100%)",
          badgeColor: "#E0F2FE",
        },
      ],
      pricing: [
        {
          name: "Cuci AC Split (0.5 – 1 PK)",
          price: "Rp 75.000 / unit",
          desc: "Termasuk cuci filter, evaporator, outdoor & plastik pelindung agar lantai tetap bersih.",
          popular: true,
        },
        {
          name: "Cuci AC Split (1.5 – 2 PK)",
          price: "Rp 90.000 / unit",
          desc: "Pembersihan menyeluruh + pengecekan kelistrikan & suhu.",
        },
        {
          name: "Paket Cuci + Tambah Freon",
          price: "Rp 185.000 / unit",
          desc: "Solusi cepat untuk AC kurang dingin, bergaransi 14 hari.",
          popular: true,
        },
        {
          name: "Bongkar Pasang AC Standar",
          price: "Rp 350.000 / unit",
          desc: "Pengerjaan rapi dan aman oleh 2 teknisi bersertifikat.",
        },
      ],
      testimonials: [
        {
          name: "Bapak Wahyu",
          role: "Pemilik Rumah Bekasi",
          rating: 5,
          quote: "Teknisinya datang tepat waktu, kerja bersih nggak bikin lantai basah, dan harga sesuai yang tertera di web.",
        },
        {
          name: "Rina Oktavia",
          role: "Pengelola Kos",
          rating: 5,
          quote: "Langganan cuci 12 unit AC kos tiap 3 bulan. Jadwal fleksibel dan gampang booking via WhatsApp.",
        },
        {
          name: "Andi Kurniawan",
          role: "Manajer Kantor",
          rating: 5,
          quote: "AC ruang rapat yang bocor langsung beres hari itu juga. Sangat direkomendasikan!",
        },
      ],
      sellerContact: {
        whatsapp: "6282233516288",
        whatsappMessage: "Halo Servis Cepat, saya ingin booking jadwal teknisi cuci/servis AC.",
        instagram: "https://instagram.com/serviscepat.demo",
        instagramHandle: "@serviscepat.demo",
        tiktok: "https://tiktok.com/@serviscepat.demo",
        tiktokHandle: "@serviscepat.demo",
      },
    },
  },
];

export function getTemplateBySlug(slug: string): TemplateItem | undefined {
  return TEMPLATES.find((t) => t.slug === slug);
}

export const FEATURES = [
  {
    title: "Dikelompokkan Sesuai Kategori UMKM",
    desc: "Pilih langsung template yang dirancang khusus untuk kebutuhan F&B, Fashion, maupun usaha Jasa.",
    icon: Sparkles,
  },
  {
    title: "Live Preview di Layar Ponsel",
    desc: "Coba dan gulir tampilan template secara langsung di simulasi layar ponsel sebelum memutuskan membeli.",
    icon: Smartphone,
  },
  {
    title: "Pemesanan Praktis via WhatsApp",
    desc: "Tanya paket, harga Rp 70.000, ketentuan pembelian, hingga pembayaran QRIS, e-wallet, atau transfer bank langsung bersama admin.",
    icon: MessageCircle,
  },
  {
    title: "Konsultasi & Kustomisasi Desain",
    desc: "Butuh penyesuaian warna, tata letak, atau konten khusus brand Anda? Tim kami siap membantu lewat konsultasi.",
    icon: SlidersHorizontal,
  },
  {
    title: "Harga Flat & Ramah UMKM",
    desc: "Semua template siap pakai disamaratakan Rp 70.000 dengan struktur penjualan lengkap untuk bantu konversi.",
    icon: Wallet,
  },
];
