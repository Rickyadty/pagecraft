import { ArrowUpRight } from "lucide-react";
import { DEFAULT_ORDER_WA_URL } from "@/lib/config";

type Props = {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "ghost" | "light";
  size?: "md" | "lg";
  className?: string;
};

const styles = {
  primary: "bg-brand text-white hover:bg-brand-dark shadow-soft",
  ghost: "bg-white text-ink ring-1 ring-ink/10 hover:ring-ink/30",
  light: "bg-white text-ink hover:bg-brand-soft",
};

/** Tombol utama PageCraft: default mengarah ke WhatsApp Admin PageCraft, atau ke href kustom. */
export default function Button({
  children,
  href = DEFAULT_ORDER_WA_URL,
  variant = "primary",
  size = "md",
  className = "",
}: Props) {
  const isExternal = href.startsWith("http");

  return (
    <a
      href={href}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group inline-flex items-center justify-center gap-2 rounded-full font-semibold transition duration-200 hover:-translate-y-0.5 ${
        size === "lg" ? "px-7 py-3.5 text-base" : "px-5 py-2.5 text-sm"
      } ${styles[variant]} ${className}`}
    >
      {children}
      <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  );
}
