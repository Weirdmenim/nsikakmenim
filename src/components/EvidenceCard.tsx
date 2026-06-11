type EvidenceCardProps = {
  label: string;
  value: string;
  note?: string;
};

const noteLabels: Record<string, string> = {
  score: "Verified score",
  live: "Live asset",
  output: "Completed output",
  limitation: "Known limitation",
  learning: "Learning",
};

function getValueSize(value: string) {
  if (value.length > 52) return "text-base md:text-lg";
  if (value.length > 36) return "text-lg md:text-xl";
  if (value.length > 18) return "text-2xl";
  return "text-3xl";
}

export function EvidenceCard({ label, value, note }: EvidenceCardProps) {
  const displayNote = note ? noteLabels[note] ?? note : undefined;

  return (
    <article className="min-w-0 border border-line bg-surface-soft p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-muted">{label}</p>
        {displayNote ? (
          <span className="border border-line bg-surface px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-accent">
            {displayNote}
          </span>
        ) : null}
      </div>
      <p className={`mt-4 break-words font-display leading-tight tracking-[-0.04em] text-primary ${getValueSize(value)}`}>
        {value}
      </p>
    </article>
  );
}
