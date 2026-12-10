import { Check, Star } from "lucide-react";
import Button from "./Button";
import TemplatePreview from "./TemplatePreview";
import { TEMPLATES } from "@/lib/data";
import { TEMPLATE_PRICE } from "@/lib/config";

export default function Hero() {
  const [a, b, c] = [TEMPLATES[3], TEMPLATES[0], TEMPLATES[6]];
  return (
    <section id="home" className="relative overflow-hidden bg-mist pt-32 sm:pt-36">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:pb-28">
        <div className="animate-rise">
          {/* <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-sm font-medium text-ink/70 shadow-soft">
            <Star className="h-4 w-4 fill-brand text-brand" /> Template UMKM F&amp;B, Fashion &amp; Jasa • Mulai {TEMPLATE_PRICE}
          </p> */}
          <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-[4.25rem]">
            Landing Page UMKM, <br className="hidden sm:block" />Siap Pakai &amp; Siap Jualan.
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink/65">
            Coba tampilan template langsung di layar ponsel sebelum membeli. Pesan praktis via WhatsApp Admin dengan pembayaran QRIS, e-wallet, atau transfer bank.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button href="#templates" size="lg">
              Lihat Template
            </Button>
            <Button variant="ghost" size="lg">
              Pesan via WhatsApp
            </Button>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink/60">
            {["Harga flat Rp 70.000", "Live Preview layar ponsel", "Bisa konsultasi & kustomisasi"].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-brand" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* Mockup stack */}
        <div className="relative mx-auto h-[360px] w-full max-w-[520px] animate-rise [animation-delay:.15s] sm:h-[440px]">
          <div className="absolute left-0 top-10 w-[62%] -rotate-6">
            <TemplatePreview slug={b.slug} previewUrl={b.previewUrl} title={b.name} bg={b.bg} className="shadow-lift" />
          </div>
          <div className="absolute right-0 top-0 w-[62%] rotate-6">
            <TemplatePreview slug={c.slug} previewUrl={c.previewUrl} title={c.name} bg={c.bg} className="shadow-lift" />
          </div>
          <div className="absolute inset-x-[14%] bottom-0 z-10 animate-drift">
            <TemplatePreview slug={a.slug} previewUrl={a.previewUrl} title={a.name} bg={a.bg} className="shadow-lift" />
          </div>
          <div className="absolute -left-2 bottom-24 z-20 hidden items-center gap-2.5 rounded-2xl bg-white px-4 py-3 shadow-lift sm:flex">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-soft">
              <Check className="h-4 w-4 text-brand" />
            </span>
            <span className="text-sm font-semibold">Live Preview Ponsel</span>
          </div>
        </div>
      </div>
    </section>
  );
}
