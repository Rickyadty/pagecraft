// Ganti nomor WhatsApp Admin PageCraft di bawah ini (format internasional tanpa + atau 0 di depan).
export const WHATSAPP_ADMIN_NUMBER = "6282233516288";

export const TEMPLATE_PRICE = "Rp 70.000";

export function buildAdminWaUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_ADMIN_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_ORDER_WA_URL = buildAdminWaUrl(
  "Halo Admin PageCraft, saya tertarik memesan template landing page UMKM (Rp 70.000). Mohon info paket, harga, dan ketentuan pembeliannya."
);

export const DEFAULT_CONSULT_WA_URL = buildAdminWaUrl(
  "Halo Admin PageCraft, saya ingin konsultasi dan menanyakan layanan kustomisasi desain landing page untuk usaha saya."
);

export const BRAND = {
  name: "PageCraft",
  tagline: "Template Landing Page Siap Pakai untuk UMKM",
  description:
    "PageCraft menyediakan template landing page siap pakai untuk UMKM F&B, Fashion, dan Jasa dengan pratinjau langsung layar ponsel, pemesanan via WhatsApp, serta layanan konsultasi & kustomisasi desain.",
  email: "pagecraft78@gmail.com",
};

export const NAV_LINKS = [
  { label: "Beranda", href: "#home" },
  { label: "Template", href: "#templates" },
  { label: "Pembayaran", href: "#pembayaran" },
  { label: "Konsultasi", href: "#konsultasi" },
  { label: "Tentang", href: "#about" },
];

export const SOCIALS = [
  { label: "Instagram", href: "https://instagram.com/pagecraft.id" },
  { label: "Twitter", href: "https://twitter.com/pagecraft_id" },
  { label: "YouTube", href: "https://youtube.com/@pagecraft" },
];

export const PAYMENT_METHODS = [
  {
    name: "QRIS",
    detail: "Scan instan dari semua aplikasi mobile banking & e-wallet berlogo QRIS.",
    providers: ["Semua Bank", "All E-Wallet"],
  },
  {
    name: "E-Wallet",
    detail: "Pembayaran praktis tanpa biaya admin tambahan melalui dompet digital populer.",
    providers: ["GoPay", "OVO", "DANA", "ShopeePay"],
  },
  {
    name: "Transfer Bank",
    detail: "Transfer langsung ke rekening resmi PageCraft dengan konfirmasi cepat di WhatsApp.",
    providers: ["BCA", "BRI", "Mandiri"],
  },
];

export const PURCHASE_TERMS = [
  "Harga flat Rp 70.000 per template siap pakai untuk semua kategori UMKM (F&B, Fashion, dan Jasa).",
  "Informasi detail paket, estimasi pengerjaan, dan ketentuan pembelian dikonfirmasi langsung melalui WhatsApp Admin PageCraft.",
  "Transaksi diproses aman via chat WhatsApp menggunakan QRIS, e-wallet, atau transfer bank.",
  "Tersedia layanan konsultasi dan kustomisasi warna, tata letak, maupun konten sesuai kebutuhan brand Anda.",
];
