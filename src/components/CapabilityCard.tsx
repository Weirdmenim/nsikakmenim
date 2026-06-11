type CapabilityCardProps = {
  index: string;
  title: string;
  description?: string;
};

export function CapabilityCard({ index, title, description }: CapabilityCardProps) {
  return (
    <article className="group border border-line bg-surface p-6 transition duration-200 hover:border-accent">
      <div className="mb-8 flex items-center justify-between border-b border-line pb-5">
        <span className="text-xs font-bold uppercase tracking-[0.26em] text-accent">{index}</span>
        <span aria-hidden="true" className="h-px w-10 bg-accent transition duration-200 group-hover:w-16" />
      </div>
      <h3 className="text-xl font-semibold tracking-[-0.02em] text-primary">{title}</h3>
      {description ? <p className="mt-4 text-sm leading-7 text-secondary">{description}</p> : null}
    </article>
  );
}
