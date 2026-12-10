"use client";

import { useEffect } from "react";
import {
  X,
  Smartphone,
  ExternalLink,
  MessageCircle,
  SlidersHorizontal,
  Check,
} from "lucide-react";
import type { TemplateItem } from "@/lib/data";
import { buildAdminWaUrl } from "@/lib/config";

interface Props {
  template: TemplateItem | null;
  onClose: () => void;
}

export default function MobilePreviewModal({ template, onClose }: Props) {
  useEffect(() => {
    if (!template) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [template, onClose]);

  if (!template) return null;

  const previewUrl = template.previewUrl ?? `/preview/${template.slug}`;

  const orderUrl = buildAdminWaUrl(
    `Halo Admin PageCraft, saya sudah melihat Live Preview template "${template.name}" (Kategori: ${template.category}, Harga: ${template.price}). Mohon info paket, ketentuan pembelian, dan cara pembayarannya.`
  );

  const customUrl = buildAdminWaUrl(
    `Halo Admin PageCraft, saya tertarik dengan template "${template.name}" (Kategori: ${template.category}) dan ingin konsultasi kustomisasi desain untuk usaha saya.`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Live Preview ${template.name}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/75 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl bg-white shadow-lift lg:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup pratinjau"
          className="absolute right-4 top-4 z-20 grid h-10 w-10 place-items-center rounded-full bg-white text-ink shadow-soft ring-1 ring-ink/10 transition hover:bg-mist"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Left: Phone Viewport Frame */}
        <div className="flex flex-1 flex-col items-center justify-center overflow-y-auto bg-mist px-4 py-6 sm:px-8">
          <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-ink/60">
            <Smartphone className="h-4 w-4 text-brand" />
            <span>Simulasi Layar Ponsel (375px) • Bisa di-scroll &amp; diklik</span>
          </div>

          <div className="relative w-full max-w-[360px] rounded-[2.6rem] bg-ink p-3 shadow-lift ring-4 ring-ink/10">
            {/* Phone notch */}
            <div className="mx-auto mb-2 flex h-5 w-28 items-center justify-center rounded-full bg-black/70">
              <span className="h-1.5 w-10 rounded-full bg-white/20" />
            </div>

            <div className="overflow-hidden rounded-[2rem] bg-white">
              <iframe
                src={previewUrl}
                title={`Live preview ${template.name}`}
                className="h-[64vh] max-h-[640px] min-h-[460px] w-full border-0"
              />
            </div>
          </div>
        </div>

        {/* Right: Template Details & WhatsApp Order Actions */}
        <div className="flex w-full flex-col justify-between overflow-y-auto border-t border-ink/5 bg-white p-6 lg:w-[380px] lg:border-l lg:border-t-0 lg:p-8">
          <div>
            <span className="inline-flex items-center rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">
              Kategori UMKM: {template.category}
            </span>
            <h3 className="mt-3 font-display text-2xl font-bold text-ink">
              {template.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink/65">
              {template.desc}
            </p>

            <div className="mt-5 rounded-2xl bg-mist p-4">
              <p className="text-xs font-medium text-ink/55">Harga Template Siap Pakai</p>
              <div className="mt-1 flex items-baseline justify-between">
                <span className="font-display text-2xl font-bold text-brand">
                  {template.price}
                </span>
                <span className="text-xs font-medium text-ink/55">
                  QRIS • E-Wallet • Transfer Bank
                </span>
              </div>
            </div>

            <div className="mt-5">
              <p className="text-xs font-bold uppercase tracking-wider text-ink/50">
                Struktur Web Landing Page Klien
              </p>
              <ul className="mt-3 space-y-2 text-sm text-ink/75">
                {[
                  "Profil bisnis, alamat & jam operasional",
                  "Galeri foto produk unggulan",
                  "Rincian harga / paket layanan",
                  "Bukti testimoni pelanggan",
                  "Tombol WhatsApp & media sosial penjual",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 space-y-2.5 border-t border-ink/5 pt-5">
            <a
              href={orderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-brand-dark"
            >
              <MessageCircle className="h-4 w-4" />
              Pesan via WhatsApp Admin
            </a>
            {/* <a
              href={customUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink ring-1 ring-ink/15 transition hover:bg-mist"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Konsultasi / Kustomisasi Desain
            </a> */}
            <a
              href={previewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-1.5 py-2 text-xs font-semibold text-ink/60 transition hover:text-brand"
            >
              Buka pratinjau di tab penuh
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
