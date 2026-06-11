import Link from "next/link";

type ProjectCardProps = {
  title: string;
  category?: string;
  summary?: string;
  href?: string;
  badge?: string;
  tags?: string[];
  actionLabel?: string;
  variant?: "default" | "featured" | "compact";
  previewImage?: string;
  previewImageAlt?: string;
};

export function ProjectCard({
  title,
  category = "Portfolio project",
  summary,
  href,
  badge,
  tags = [],
  actionLabel,
  variant = "default",
  previewImage,
  previewImageAlt,
}: ProjectCardProps) {
  const isCompact = variant === "compact";
  const isFeatured = variant === "featured";

  const content = (
    <article
      className={`group flex h-full flex-col overflow-hidden border border-line bg-surface transition duration-200 ${
        href ? "hover:-translate-y-1 hover:border-accent" : ""
      }`}
    >
      {previewImage && !isCompact ? (
        <div className="border-b border-line bg-surface-soft p-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={previewImage}
            alt={previewImageAlt ?? `${title} visual evidence preview`}
            loading="lazy"
            decoding="async"
            width={1200}
            height={760}
            className="aspect-[16/10] w-full border border-line bg-background object-cover"
          />
        </div>
      ) : null}

      <div className={`flex grow flex-col ${isCompact ? "p-5" : "p-6 md:p-7"}`}>
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">{category}</p>
            <h3 className={`${isFeatured ? "text-2xl md:text-3xl" : "text-xl md:text-2xl"} mt-4 font-semibold leading-tight tracking-[-0.03em] text-primary`}>
              {title}
            </h3>
          </div>
          {badge ? (
            <span className="max-w-[9rem] shrink-0 border border-line bg-surface-soft px-3 py-1 text-right text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-secondary">
              {badge}
            </span>
          ) : null}
        </div>

        <p className={`${isCompact ? "text-sm leading-6" : "text-sm leading-7"} text-secondary`}>
          {summary ?? "Project summary available on request."}
        </p>

        {tags.length ? (
          <div className="mt-7 flex flex-wrap gap-2" aria-label={`${title} capability tags`}>
            {tags.slice(0, isCompact ? 3 : 5).map((tag) => (
              <span key={tag} className="border border-line bg-surface-soft px-2.5 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-muted">
                {tag}
              </span>
            ))}
          </div>
        ) : null}

        <div className="mt-auto flex items-center justify-between border-t border-line pt-5 text-sm font-semibold text-primary">
          <span>{actionLabel ?? (href ? "View case study" : "Summary only")}</span>
          {href ? <span aria-hidden="true" className="text-accent transition duration-200 group-hover:translate-x-1">→</span> : <span className="text-muted">—</span>}
        </div>
      </div>
    </article>
  );

  if (!href) return content;

  return (
    <Link href={href} className="focus-ring block h-full">
      {content}
    </Link>
  );
}
