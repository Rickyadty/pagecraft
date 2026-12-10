import {
  MapPin,
  Clock,
  Star,
  MessageCircle,
  Instagram,
  Share2,
  CheckCircle2,
  Sparkles,
  Tag,
  Camera,
} from "lucide-react";
import type { TemplateItem } from "@/lib/data";

function buildSellerWaUrl(phone: string, text: string) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

export default function ClientLandingPage({ template }: { template: TemplateItem }) {
  const { clientData } = template;
  const sellerWaUrl = buildSellerWaUrl(
    clientData.sellerContact.whatsapp,
    clientData.sellerContact.whatsappMessage
  );

  return (
    <div
      className="min-h-screen pb-24 text-ink"
      style={{ backgroundColor: clientData.bg }}
    >
      <div className="mx-auto max-w-md bg-white shadow-soft min-h-screen">
        {/* 1. Profil Bisnis */}
        <header
          className="relative overflow-hidden px-5 pb-8 pt-7 text-white"
          style={{ background: clientData.heroGradient }}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" />
              {clientData.badge}
            </span>
            <span className="rounded-full bg-black/20 px-2.5 py-1 text-[11px] font-medium text-white/90">
              Preview PageCraft
            </span>
          </div>

          <h1 className="mt-5 font-display text-2xl font-bold leading-tight">
            {clientData.businessName}
          </h1>
          <p className="mt-1.5 text-sm font-medium text-white/90">
            {clientData.tagline}
          </p>
          <p className="mt-3 text-xs leading-relaxed text-white/80">
            {clientData.about}
          </p>

          <div className="mt-4 space-y-1.5 rounded-2xl bg-black/20 p-3 text-xs text-white/90 backdrop-blur-sm">
            <div className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <span>{clientData.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-3.5 w-3.5 shrink-0" />
              <span>{clientData.hours}</span>
            </div>
          </div>

          <div className="mt-5 flex gap-2.5">
            <a
              href={sellerWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-bold shadow-sm transition hover:opacity-95"
              style={{ color: clientData.accent }}
            >
              <MessageCircle className="h-4 w-4" />
              Chat WhatsApp
            </a>
            <a
              href="#harga"
              className="inline-flex items-center justify-center rounded-xl bg-white/15 px-4 py-2.5 text-xs font-semibold text-white ring-1 ring-white/25 transition hover:bg-white/25"
            >
              Lihat Harga
            </a>
          </div>
        </header>

        {/* 2. Galeri Foto Produk */}
        <section id="galeri" className="px-5 py-6">
          <div className="flex items-center justify-between">
            <div>
              <p
                className="text-[11px] font-bold uppercase tracking-wider"
                style={{ color: clientData.accent }}
              >
                Galeri Produk
              </p>
              <h2 className="font-display text-lg font-bold text-ink">
                Koleksi &amp; Produk Unggulan
              </h2>
            </div>
            <Camera className="h-5 w-5 text-ink/35" />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            {clientData.gallery.map((item) => (
              <div
                key={item.title}
                className="overflow-hidden rounded-2xl border border-ink/5 bg-white shadow-sm"
              >
                <div
                  className="relative flex aspect-[4/3] flex-col justify-between p-3 text-white"
                  style={{ background: item.gradient }}
                >
                  <span
                    className="w-fit rounded-full px-2 py-0.5 text-[10px] font-bold text-ink"
                    style={{ backgroundColor: item.badgeColor }}
                  >
                    {item.tag}
                  </span>
                  <div className="h-8 w-8 self-end rounded-xl bg-white/20 backdrop-blur-sm" />
                </div>
                <div className="p-3">
                  <h3 className="font-display text-xs font-bold leading-snug text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[11px] leading-relaxed text-ink/60">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Rincian Harga */}
        <section
          id="harga"
          className="px-5 py-6"
          style={{ backgroundColor: clientData.bg }}
        >
          <div className="flex items-center justify-between">
            <div>
              <p
                className="text-[11px] font-bold uppercase tracking-wider"
                style={{ color: clientData.accent }}
              >
                Rincian Harga
              </p>
              <h2 className="font-display text-lg font-bold text-ink">
                Daftar Menu &amp; Paket
              </h2>
            </div>
            <Tag className="h-5 w-5 text-ink/35" />
          </div>

          <div className="mt-4 space-y-3">
            {clientData.pricing.map((item) => {
              const itemWa = buildSellerWaUrl(
                clientData.sellerContact.whatsapp,
                `Halo ${clientData.businessName}, saya ingin pesan ${item.name} (${item.price}).`
              );
              return (
                <div
                  key={item.name}
                  className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-ink/5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <h3 className="font-display text-sm font-bold text-ink">
                          {item.name}
                        </h3>
                        {item.popular && (
                          <span
                            className="rounded-full px-2 py-0.5 text-[10px] font-bold"
                            style={{
                              backgroundColor: clientData.accentSoft,
                              color: clientData.accent,
                            }}
                          >
                            Favorit
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-ink/60">
                        {item.desc}
                      </p>
                    </div>
                    <span
                      className="shrink-0 font-display text-sm font-bold"
                      style={{ color: clientData.accent }}
                    >
                      {item.price}
                    </span>
                  </div>
                  <a
                    href={itemWa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold transition hover:underline"
                    style={{ color: clientData.accent }}
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    Pesan sekarang via WhatsApp
                  </a>
                </div>
              );
            })}
          </div>
        </section>

        {/* 4. Bukti Testimoni */}
        <section id="testimoni" className="px-5 py-6">
          <p
            className="text-[11px] font-bold uppercase tracking-wider"
            style={{ color: clientData.accent }}
          >
            Bukti Testimoni
          </p>
          <h2 className="font-display text-lg font-bold text-ink">
            Kata Pelanggan Kami
          </h2>

          <div className="mt-4 space-y-3">
            {clientData.testimonials.map((item) => (
              <div
                key={item.name}
                className="rounded-2xl border border-ink/5 bg-mist/60 p-4"
              >
                <div className="flex items-center gap-1 text-amber-500">
                  {Array.from({ length: item.rating }).map((_, idx) => (
                    <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-ink/80">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div className="mt-3 flex items-center justify-between text-[11px]">
                  <span className="font-bold text-ink">{item.name}</span>
                  <span className="inline-flex items-center gap-1 text-ink/55">
                    <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                    {item.role}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Tombol Tautan Penjual (WhatsApp & Media Sosial) */}
        <section id="kontak-penjual" className="px-5 pb-8 pt-2">
          <div
            className="rounded-2xl p-5 text-white"
            style={{ background: clientData.heroGradient }}
          >
            <h2 className="font-display text-base font-bold">
              Hubungi {clientData.businessName}
            </h2>
            <p className="mt-1 text-xs text-white/80">
              Pesan langsung melalui WhatsApp atau ikuti update promo terbaru di media sosial kami.
            </p>

            <div className="mt-4 space-y-2.5">
              <a
                href={sellerWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-xs font-bold text-white shadow-sm transition hover:brightness-95"
              >
                <MessageCircle className="h-4 w-4" />
                Pesan via WhatsApp Penjual
              </a>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={clientData.sellerContact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 rounded-xl bg-white/15 px-3 py-2.5 text-xs font-semibold text-white ring-1 ring-white/25 transition hover:bg-white/25"
                >
                  <Instagram className="h-3.5 w-3.5" />
                  Instagram
                </a>
                {clientData.sellerContact.tiktok && (
                  <a
                    href={clientData.sellerContact.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-xl bg-white/15 px-3 py-2.5 text-xs font-semibold text-white ring-1 ring-white/25 transition hover:bg-white/25"
                  >
                    <Share2 className="h-3.5 w-3.5" />
                    TikTok
                  </a>
                )}
              </div>
            </div>
          </div>

          <p className="mt-5 text-center text-[11px] text-ink/45">
            Dibuat dengan template <span className="font-semibold text-ink/70">PageCraft</span>
          </p>
        </section>
      </div>

      {/* Sticky Bottom Seller CTA */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-ink/10 bg-white/95 px-4 py-3 backdrop-blur-md">
        <div className="mx-auto flex max-w-md items-center gap-2">
          <a
            href={sellerWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:opacity-95"
            style={{ backgroundColor: clientData.accent }}
          >
            <MessageCircle className="h-4 w-4" />
            Order via WhatsApp
          </a>
          <a
            href={clientData.sellerContact.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram Penjual"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-ink/10 text-ink transition hover:bg-mist"
          >
            <Instagram className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
