import type { VisualArtifact } from "@/data/projects";

type EvidenceGalleryProps = {
  artifacts: VisualArtifact[];
};

export function EvidenceGallery({ artifacts }: EvidenceGalleryProps) {
  if (!artifacts.length) return null;

  return (
    <div className="grid gap-5 md:grid-cols-2">
      {artifacts.map((artifact, index) => (
        <article key={artifact.title} className="group overflow-hidden border border-line bg-surface transition duration-200 hover:-translate-y-1 hover:border-accent">
          {artifact.image ? (
            <div className="border-b border-line bg-surface-soft p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={artifact.image}
                alt={`${artifact.title} evidence artefact`}
                loading="lazy"
                decoding="async"
                width={1200}
                height={760}
                className="aspect-[16/10] w-full border border-line bg-background object-cover"
              />
            </div>
          ) : (
            <div className="editorial-grid flex aspect-[16/10] flex-col justify-between border-b border-line bg-surface-soft p-6">
              <div className="flex items-start justify-between gap-6">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent">
                  Artefact {String(index + 1).padStart(2, "0")}
                </p>
                <span className="h-10 w-10 border border-line bg-surface" aria-hidden="true" />
              </div>
              <p className="max-w-sm font-display text-2xl leading-tight tracking-[-0.04em] text-primary">
                {artifact.fallbackText}
              </p>
            </div>
          )}
          <div className="p-6">
            <div className="mb-3 flex items-center justify-between gap-4">
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-accent">
                Visual evidence {String(index + 1).padStart(2, "0")}
              </p>
              <span className="h-px flex-1 bg-line" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-semibold tracking-[-0.03em] text-primary">{artifact.title}</h3>
            <p className="mt-3 text-sm leading-7 text-secondary">{artifact.description}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
