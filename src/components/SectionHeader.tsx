type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeader({ eyebrow, title, description, align = "left" }: SectionHeaderProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-reading text-center" : "max-w-reading"}>
      {eyebrow ? (
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.26em] text-accent">{eyebrow}</p>
      ) : null}
      <h2 className="font-display text-[clamp(2rem,4vw,3.8rem)] leading-[0.98] tracking-[-0.04em] text-primary">
        {title}
      </h2>
      {description ? <p className="mt-5 text-base leading-8 text-secondary md:text-lg">{description}</p> : null}
    </div>
  );
}
