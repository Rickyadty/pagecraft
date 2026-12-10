"use client";

import { useEffect, useMemo, useState } from "react";
import { Smartphone, MessageCircle, ChevronLeft, ChevronRight } from "lucide-react";
import TemplatePreview from "./TemplatePreview";
import MobilePreviewModal from "./MobilePreviewModal";
import { GlassCard } from "@/components/liquid-glass/glass-card";
import {
  TEMPLATES,
  UMKM_CATEGORIES,
  type TemplateItem,
  type UmkmCategory,
} from "@/lib/data";
import { buildAdminWaUrl } from "@/lib/config";

const PAGE_SIZE = 3;

export default function TemplateCatalog() {
  const [selectedCategory, setSelectedCategory] = useState<UmkmCategory | null>(null);
  const [page, setPage] = useState(0);
  const [previewTemplate, setPreviewTemplate] = useState<TemplateItem | null>(null);

  useEffect(() => {
    const handler = (e: Event) => {
      const customEvent = e as CustomEvent<UmkmCategory>;
      if (customEvent.detail) {
        setSelectedCategory(customEvent.detail);
        setPage(0);
      }
    };
    window.addEventListener("pagecraft:select-category", handler);
    return () => window.removeEventListener("pagecraft:select-category", handler);
  }, []);

  const filteredTemplates = useMemo(() => {
    if (selectedCategory) {
      return TEMPLATES.filter((t) => t.category === selectedCategory);
    }
    // Saat tidak ada kategori dipilih, tampilkan bergantian 1 F&B, 1 Fashion, 1 Jasa per halaman
    const grouped = UMKM_CATEGORIES.map((c) => TEMPLATES.filter((t) => t.category === c.id));
    const maxLen = Math.max(...grouped.map((g) => g.length));
    const interleaved: TemplateItem[] = [];
    for (let i = 0; i < maxLen; i++) {
      for (const group of grouped) {
        if (group[i]) interleaved.push(group[i]);
      }
    }
    return interleaved;
  }, [selectedCategory]);

  const totalPages = Math.max(1, Math.ceil(filteredTemplates.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages - 1);
  const visibleTemplates = filteredTemplates.slice(
    safePage * PAGE_SIZE,
    safePage * PAGE_SIZE + PAGE_SIZE
  );

  const handleToggleCategory = (cat: UmkmCategory) => {
    setSelectedCategory((prev) => (prev === cat ? null : cat));
    setPage(0);
  };

  const handlePrev = () => setPage((p) => (p - 1 + totalPages) % totalPages);
  const handleNext = () => setPage((p) => (p + 1) % totalPages);

  return (
    <section id="templates" className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 mx-auto h-[420px] max-w-5xl -translate-y-1/2 rounded-full bg-gradient-to-r from-brand/15 via-sky-300/20 to-indigo-400/15 blur-3xl"
      />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Katalog Template UMKM
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-ink/60">
              Pilih kategori usaha Anda, coba tampilan langsung di layar ponsel, lalu pesan praktis lewat WhatsApp Admin.
            </p>
          </div>

          {/* 3 Tombol Kategori Template (menggantikan tombol Browse all templates) */}
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter kategori UMKM">
            {UMKM_CATEGORIES.map(({ id, name, icon: Icon }) => {
              const active = selectedCategory === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleToggleCategory(id)}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition duration-200 ${active
                      ? "bg-brand text-white shadow-soft"
                      : "bg-white text-ink ring-1 ring-ink/15 hover:bg-brand-soft hover:text-brand hover:ring-brand/30"
                    }`}
                >
                  <Icon className="h-4 w-4" />
                  {name}
                </button>
              );
            })}
          </div>
        </div>

        {selectedCategory && (
          <div className="mt-6 flex items-center justify-between rounded-2xl bg-mist px-4 py-3 text-sm">
            <span className="text-ink/75">
              Menampilkan template kategori{" "}
              <strong className="font-semibold text-ink">{selectedCategory}</strong>{" "}
              ({filteredTemplates.length} template)
            </span>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory(null);
                setPage(0);
              }}
              className="font-semibold text-brand hover:underline"
            >
              Tampilkan semua
            </button>
          </div>
        )}

        <div className="relative mt-12">
          {totalPages > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Template sebelumnya"
                className="absolute -left-3 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white text-ink shadow-lift ring-1 ring-ink/10 transition hover:bg-brand hover:text-white lg:grid xl:-left-14"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Template berikutnya"
                className="absolute -right-3 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white text-ink shadow-lift ring-1 ring-ink/10 transition hover:bg-brand hover:text-white lg:grid xl:-right-14"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {visibleTemplates.map((t) => {
              const orderWaUrl = buildAdminWaUrl(
                `Halo Admin PageCraft, saya ingin memesan template "${t.name}" (Kategori: ${t.category}, Harga: ${t.price}). Mohon informasi paket, harga, dan ketentuan pembeliannya.`
              );

              return (
                <GlassCard
                  key={t.id}
                  tint={0.78}
                  blur={4}
                  className="group flex flex-col rounded-3xl p-3 ring-1 ring-ink/5 transition duration-300 hover:-translate-y-1"
                >
                  <div className="relative overflow-hidden rounded-2xl bg-mist/80 p-5">
                    <span className="absolute left-3 top-3 z-10 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-ink shadow-sm ring-1 ring-ink/5">
                      {t.category}
                    </span>
                    <TemplatePreview
                      slug={t.slug}
                      previewUrl={t.previewUrl}
                      title={t.name}
                      bg={t.bg}
                      className="shadow-soft transition duration-500 group-hover:scale-[1.04]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-4 pb-3">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-xl font-bold">{t.name}</h3>
                      <span className="shrink-0 rounded-full bg-brand-soft px-3 py-1 text-sm font-semibold text-brand">
                        {t.price}
                      </span>
                    </div>
                    <p className="mt-2 text-[15px] leading-relaxed text-ink/60">
                      {t.desc}
                    </p>

                    <div className="mt-5 flex flex-col gap-2.5 pt-2 sm:flex-row">
                      <button
                        type="button"
                        onClick={() => setPreviewTemplate(t)}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-mist/90 px-4 py-2.5 text-sm font-semibold text-ink transition hover:bg-brand-soft hover:text-brand"
                      >
                        <Smartphone className="h-4 w-4" />
                        Live Preview
                      </button>
                      <a
                        href={orderWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-brand px-4 py-2.5 text-sm font-semibold text-white shadow-soft transition hover:bg-brand-dark"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Pesan WA
                      </a>
                    </div>
                  </div>
                </GlassCard>
              );
            })}
          </div>

          {totalPages > 1 && (
            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Template sebelumnya"
                className="grid h-10 w-10 place-items-center rounded-full bg-white text-ink shadow-soft ring-1 ring-ink/10 transition hover:bg-brand hover:text-white lg:hidden"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div className="flex items-center gap-2" role="tablist" aria-label="Halaman template">
                {Array.from({ length: totalPages }).map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setPage(idx)}
                    aria-label={`Halaman ${idx + 1}`}
                    aria-current={safePage === idx ? "page" : undefined}
                    className={`h-2.5 rounded-full transition-all ${safePage === idx ? "w-8 bg-brand" : "w-2.5 bg-ink/20 hover:bg-ink/40"
                      }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Template berikutnya"
                className="grid h-10 w-10 place-items-center rounded-full bg-white text-ink shadow-soft ring-1 ring-ink/10 transition hover:bg-brand hover:text-white lg:hidden"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>
      </div>

      <MobilePreviewModal
        template={previewTemplate}
        onClose={() => setPreviewTemplate(null)}
      />
    </section>
  );
}
