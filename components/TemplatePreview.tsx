type Props = {
  slug: string;
  previewUrl?: string;
  title?: string;
  bg: string;
  className?: string;
};

/** Menampilkan pratinjau tampilan awal (above-the-fold) langsung dari setiap template. */
export default function TemplatePreview({
  slug,
  previewUrl,
  title = "Pratinjau template",
  bg,
  className = "",
}: Props) {
  const isExternal = Boolean(previewUrl);
  const src = previewUrl ?? `/preview/${slug}`;
  const displayUrl = previewUrl
    ? previewUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : `pagecraft.id/preview/${slug}`;

  return (
    <div
      className={`flex aspect-[4/3] flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-ink/5 ${className}`}
    >
      {/* Browser top bar */}
      <div className="flex items-center gap-1.5 border-b border-ink/5 bg-white px-3 py-2">
        {["#FF6B6B", "#FFC53D", "#3DD68C"].map((c) => (
          <i
            key={c}
            className="h-2 w-2 rounded-full"
            style={{ background: c, opacity: 0.85 }}
          />
        ))}
        <div className="ml-2 truncate rounded-full bg-mist px-2.5 py-0.5 text-[10px] font-medium text-ink/45">
          {displayUrl}
        </div>
      </div>

      {/* Live above-the-fold iframe preview */}
      <div className="relative flex-1 overflow-hidden" style={{ background: bg }}>
        <iframe
          src={src}
          title={`Tampilan awal ${title}`}
          loading="lazy"
          scrolling="no"
          tabIndex={-1}
          aria-hidden="true"
          className={`pointer-events-none absolute left-0 top-0 border-0 origin-top-left ${
            isExternal
              ? "h-[333.34%] w-[333.34%] scale-[0.3]"
              : "h-[150%] w-[150%] scale-[0.6667]"
          }`}
        />
        <div className="absolute inset-0" aria-hidden="true" />
      </div>
    </div>
  );
}
