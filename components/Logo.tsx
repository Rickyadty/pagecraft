import { BRAND } from "@/lib/config";
import Image from "next/image";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#home" className="flex items-center gap-2.5" aria-label={BRAND.name}>
      <Image src="/logo.png" alt="" width={40} height={40} className="h-10 w-10 object-contain" />
      <span className={`font-display text-xl font-bold tracking-tight ${light ? "text-white" : "text-ink"}`}>{BRAND.name}</span>
    </a>
  );
}
