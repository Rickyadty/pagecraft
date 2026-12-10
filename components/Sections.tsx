"use client";

import { useState } from "react";
import {
  Target,
  Eye,
  ArrowUpRight,
  QrCode,
  Wallet,
  Landmark,
  CheckCircle2,
  MessageCircle,
  SlidersHorizontal,
} from "lucide-react";
import Button from "./Button";
import TemplateCatalog from "./TemplateCatalog";
import {
  BRAND,
  PAYMENT_METHODS,
  PURCHASE_TERMS,
  DEFAULT_CONSULT_WA_URL,
  buildAdminWaUrl,
} from "@/lib/config";
import { UMKM_CATEGORIES, TEMPLATES, FEATURES, type UmkmCategory } from "@/lib/data";

function Heading({ title, text, center = false }: { title: string; text: string; center?: boolean }) {
  return (
    <div className={`max-w-xl ${center ? "mx-auto text-center" : ""}`}>
      <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">{title}</h2>
      <p className="mt-4 text-lg leading-relaxed text-ink/60">{text}</p>
    </div>
  );
}

const wrap = "mx-auto max-w-6xl px-5 sm:px-8";

export function Featured() {
  return <TemplateCatalog />;
}

export function Categories() {
  const handleSelectCategory = (category: UmkmCategory) => {
    window.dispatchEvent(new CustomEvent("pagecraft:select-category", { detail: category }));
    document.getElementById("templates")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="bg-mist py-24 sm:py-32">
      <div className={wrap}>
        <Heading
          center
          title="Dikelompokkan Sesuai Kategori UMKM"
          text="Temukan struktur landing page yang paling pas dengan jenis usaha Anda: F&B, Fashion, atau Jasa."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-3">
          {UMKM_CATEGORIES.map(({ id, name, desc, icon: Icon }) => {
            const count = TEMPLATES.filter((t) => t.category === id).length;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleSelectCategory(id)}
                className="group flex flex-col items-start gap-4 rounded-3xl bg-white p-6 text-left shadow-soft transition hover:-translate-y-1 hover:shadow-lift"
              >
                <div className="flex w-full items-center justify-between">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand-soft text-brand transition group-hover:bg-brand group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-ink/30 transition group-hover:text-brand" />
                </div>
                <div>
                  <span className="block font-display text-xl font-bold">{name}</span>
                  <span className="mt-1 block text-xs font-semibold text-brand">{count} template siap preview</span>
                  <p className="mt-2 text-sm leading-relaxed text-ink/60">{desc}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const paymentIcons = [QrCode, Wallet, Landmark];

export function PaymentAndOrder() {
  return (
    <section id="pembayaran" className="py-24 sm:py-32">
      <div className={wrap}>
        <Heading
          center
          title="Transaksi Praktis via WhatsApp"
          text="Proses pemesanan dilakukan langsung melalui percakapan WhatsApp Admin PageCraft untuk info paket, harga Rp 70.000, dan ketentuan pembelian."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {PAYMENT_METHODS.map((method, idx) => {
            const Icon = paymentIcons[idx] ?? Wallet;
            return (
              <div
                key={method.name}
                className="rounded-3xl bg-white p-7 shadow-soft ring-1 ring-ink/5"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-soft text-brand">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold">{method.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">{method.detail}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {method.providers.map((p) => (
                    <span
                      key={p}
                      className="rounded-full bg-mist px-3 py-1 text-xs font-semibold text-ink/75"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 rounded-3xl bg-mist p-7 sm:p-9">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h3 className="font-display text-xl font-bold">Ketentuan Pembelian &amp; Info Paket</h3>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink/75">
                {PURCHASE_TERMS.map((term) => (
                  <li key={term} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                    <span>{term}</span>
                  </li>
                ))}
              </ul>
            </div>
            {/* <div className="shrink-0">
              <Button size="lg">Tanya Paket di WhatsApp</Button>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
}

export function CustomConsultation() {
  const [businessName, setBusinessName] = useState("");
  const [category, setCategory] = useState<UmkmCategory>("F&B");
  const [notes, setNotes] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = [
      "Halo Admin PageCraft, saya ingin konsultasi & permintaan kustomisasi desain landing page.",
      `• Nama Usaha: ${businessName.trim() || "-"}`,
      `• Kategori UMKM: ${category}`,
      `• Kebutuhan Kustomisasi: ${notes.trim() || "Ingin diskusi penyesuaian tampilan & konten."}`,
    ].join("\n");
    window.open(buildAdminWaUrl(message), "_blank", "noopener,noreferrer");
  };

  return (
    <section id="konsultasi" className="bg-mist py-24 sm:py-32">
      <div className={`${wrap} grid items-center gap-12 lg:grid-cols-2`}>
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-brand shadow-soft">
            <SlidersHorizontal className="h-3.5 w-3.5" /> Layanan Kustomisasi
          </span>
          <h2 className="mt-5 font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Butuh Konsultasi &amp; Kustomisasi Desain?
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink/65">
            Selain template siap pakai Rp 70.000, tim PageCraft melayani konsultasi dan penyesuaian warna, susunan bagian, foto produk, hingga integrasi tautan WhatsApp &amp; media sosial bisnis Anda.
          </p>
          {/* <div className="mt-7">
            <Button href={DEFAULT_CONSULT_WA_URL} variant="ghost" size="lg">
              Chat Konsultasi Langsung
            </Button>
          </div> */}
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl bg-white p-7 shadow-soft ring-1 ring-ink/5 sm:p-8"
        >
          <h3 className="font-display text-xl font-bold">Kirim Brief Kustomisasi ke WhatsApp</h3>
          <p className="mt-1 text-sm text-ink/60">
            Isi singkat kebutuhan usaha Anda agar admin bisa langsung memberi rekomendasi terbaik.
          </p>

          <div className="mt-6 space-y-4">
            <div>
              <label htmlFor="consult-name" className="block text-sm font-semibold text-ink">
                Nama Usaha / Brand
              </label>
              <input
                id="consult-name"
                type="text"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="Contoh: Kopi Senja / Butik Nusa"
                className="mt-1.5 w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-sm text-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/15"
              />
            </div>

            <div>
              <span className="block text-sm font-semibold text-ink">Kategori UMKM</span>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {UMKM_CATEGORIES.map(({ id, name }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setCategory(id)}
                    className={`rounded-xl px-3 py-2.5 text-sm font-semibold transition ${category === id
                      ? "bg-brand text-white shadow-soft"
                      : "bg-mist text-ink/75 hover:bg-brand-soft hover:text-brand"
                      }`}
                  >
                    {name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="consult-notes" className="block text-sm font-semibold text-ink">
                Permintaan Kustomisasi / Catatan
              </label>
              <textarea
                id="consult-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Contoh: Ingin ubah warna dominan ke hijau botol, tambah katalog 10 menu, dan pasang tombol IG + WhatsApp."
                className="mt-1.5 w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-sm text-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/15"
              />
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-semibold text-white shadow-soft transition hover:bg-brand-dark"
            >
              <MessageCircle className="h-4 w-4" />
              Kirim Konsultasi via WhatsApp
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

export function WhyUs() {
  return (
    <section className="py-24 sm:py-32">
      <div className={`${wrap} grid gap-14 lg:grid-cols-[1fr_1.4fr]`}>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Heading
            title="Kenapa Memilih PageCraft?"
            text="Dirancang khusus agar pelaku UMKM bisa punya landing page profesional dengan cepat, rapi, dan terjangkau."
          />
        </div>
        <div className="divide-y divide-ink/10">
          {FEATURES.map(({ title, desc, icon: Icon }) => (
            <div key={title} className="flex gap-5 py-7 first:pt-0">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-ink text-white">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-xl font-bold">{title}</h3>
                <p className="mt-1.5 max-w-md leading-relaxed text-ink/60">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="border-t border-ink/5 bg-white py-24 text-ink sm:py-32">
      <div className={`${wrap} grid gap-14 lg:grid-cols-2`}>
        <div>
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Website Praktis untuk Pertumbuhan UMKM.
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink/65">
            {BRAND.name} membantu pemilik usaha F&amp;B, Fashion, dan Jasa memiliki halaman penjualan online yang lengkap — mulai dari profil bisnis, galeri produk, rincian harga, bukti testimoni, hingga tombol tautan WhatsApp &amp; media sosial penjual.
          </p>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-ink/65">
            Cukup pratinjau langsung di layar ponsel, pilih template favorit Anda, dan selesaikan pemesanan dengan mudah bersama admin kami di WhatsApp.
          </p>
        </div>
        <div className="grid gap-4 self-center">
          {[
            {
              icon: Eye,
              t: "Visi Kami",
              d: "Membuat setiap UMKM di Indonesia mudah memiliki landing page kredibel tanpa biaya besar atau proses rumit.",
            },
            {
              icon: Target,
              t: "Tujuan Kami",
              d: "Menghadirkan template siap pakai Rp 70.000 dengan layanan konsultasi & kustomisasi desain yang responsif.",
            },
          ].map(({ icon: Icon, t, d }) => (
            <div key={t} className="rounded-3xl bg-mist p-7 ring-1 ring-ink/5">
              <Icon className="h-6 w-6 text-brand" />
              <h3 className="mt-4 font-display text-xl font-bold text-ink">{t}</h3>
              <p className="mt-2 leading-relaxed text-ink/65">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCTA() {
  return null;
  // return (
  //   <section className="px-5 py-24 sm:px-8 sm:py-32">
  //     <div className="mx-auto max-w-6xl rounded-[2rem] bg-brand px-6 py-16 text-center text-white sm:px-12 sm:py-24">
  //       <h2 className="mx-auto max-w-2xl font-display text-4xl font-bold tracking-tight sm:text-5xl">
  //         Siap Punya Landing Page untuk Usaha Anda?
  //       </h2>
  //       <p className="mx-auto mt-5 max-w-lg text-lg text-white/80">
  //         Semua template UMKM hanya Rp 70.000. Hubungi Admin PageCraft via WhatsApp untuk pemesanan atau konsultasi kustomisasi desain.
  //       </p>
  //       <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
  //         <Button variant="light" size="lg">
  //           Pesan via WhatsApp Admin
  //         </Button>
  //       </div>
  //     </div>
  //   </section>
  // );
}
