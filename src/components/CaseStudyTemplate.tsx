import { Button } from "@/components/Button";
import { ContactCTA } from "@/components/ContactCTA";
import { EvidenceCard } from "@/components/EvidenceCard";
import { EvidenceGallery } from "@/components/EvidenceGallery";
import { SectionHeader } from "@/components/SectionHeader";
import { fullCaseStudyProjects, type Project } from "@/data/projects";

type CaseStudyTemplateProps = {
  project: Project;
};

function ListBlock({ title, items, ordered = false }: { title: string; items: string[]; ordered?: boolean }) {
  if (!items.length) return null;

  const ListTag = ordered ? "ol" : "ul";

  return (
    <section className="border border-line bg-surface p-6 md:p-8">
      <h2 className="text-xl font-semibold tracking-[-0.03em] text-primary">{title}</h2>
      <ListTag className={`mt-5 grid gap-3 text-sm leading-7 text-secondary ${ordered ? "list-decimal pl-5" : "list-disc pl-5"}`}>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ListTag>
    </section>
  );
}

function NarrativeBlock({ eyebrow, title, children }: { eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <section className="border border-line bg-surface p-6 md:p-8">
      <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent">{eyebrow}</p>
      <h2 className="mt-4 text-2xl font-semibold tracking-[-0.04em] text-primary md:text-3xl">{title}</h2>
      <div className="mt-5 text-base leading-8 text-secondary">{children}</div>
    </section>
  );
}

function getSiblingProjects(project: Project) {
  const currentIndex = fullCaseStudyProjects.findIndex((item) => item.slug === project.slug);
  const previous = currentIndex > 0 ? fullCaseStudyProjects[currentIndex - 1] : undefined;
  const next = currentIndex >= 0 && currentIndex < fullCaseStudyProjects.length - 1 ? fullCaseStudyProjects[currentIndex + 1] : undefined;

  return { previous, next };
}

export function CaseStudyTemplate({ project }: CaseStudyTemplateProps) {
  const { previous, next } = getSiblingProjects(project);
  const heroArtifact = project.visualArtifacts.find((artifact) => artifact.image);

  return (
    <>
      <section className="editorial-grid border-b border-line bg-surface-soft">
        <div className="site-container py-20 md:py-28">
          <div className="grid gap-12 lg:grid-cols-[0.95fr_0.55fr] lg:items-end">
            <div>
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.26em] text-accent">
                {project.stage} • {project.category}
              </p>
              <h1 className="max-w-5xl font-display text-[clamp(3rem,7vw,6.2rem)] leading-[0.9] tracking-[-0.07em] text-primary">
                {project.title}
              </h1>
              <p className="mt-8 max-w-3xl text-lg leading-8 text-secondary md:text-xl md:leading-9">
                {project.summary}
              </p>
              <div className="mt-8 flex flex-wrap gap-2" aria-label={`${project.shortTitle} capability tags`}>
                {project.tags.map((tag) => (
                  <span key={tag} className="border border-line bg-surface px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <aside className="overflow-hidden border border-line bg-surface" aria-label="Project credibility summary">
              {heroArtifact?.image ? (
                <div className="border-b border-line bg-surface-soft p-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={heroArtifact.image}
                    alt={`${heroArtifact.title} visual evidence preview`}
                    loading="eager"
                    decoding="async"
                    width={1200}
                    height={760}
                    className="aspect-[16/10] w-full border border-line bg-background object-cover"
                  />
                </div>
              ) : null}
              <div className="p-6">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent">Case-study summary</p>
              <dl className="mt-6 space-y-5 text-sm">
                <div>
                  <dt className="font-semibold text-primary">Role focus</dt>
                  <dd className="mt-1 leading-6 text-secondary">{project.category}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-primary">Evidence type</dt>
                  <dd className="mt-1 leading-6 text-secondary">Completed outputs, verified evidence, intended impact, learning, and next improvements.</dd>
                </div>
              </dl>
              {project.links.length ? (
                <div className="mt-6 flex flex-col gap-3">
                  {project.links.map((link) => (
                    <Button key={link.href} href={link.href} variant={link.type === "live" ? "primary" : "outline"}>
                      {link.label}
                    </Button>
                  ))}
                </div>
              ) : null}
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="site-container py-12">
        <div className="grid gap-4 md:grid-cols-3">
          {project.evidence.slice(0, 3).map((item) => (
            <EvidenceCard key={`${item.label}-${item.value}`} label={item.label} value={item.value} note={item.type} />
          ))}
        </div>
      </section>

      <section className="site-container section-padding pt-8">
        <div className="grid gap-12 lg:grid-cols-[0.38fr_0.62fr]">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeader
              eyebrow="Case study"
              title="The problem, contribution, evidence, and learning"
              description="Each case study separates completed work from intended impact so the portfolio stays credible and useful to reviewers."
            />
          </aside>

          <div className="space-y-6">
            <NarrativeBlock eyebrow="Business challenge" title="What needed to be solved">
              <p>{project.challenge}</p>
            </NarrativeBlock>

            <ListBlock title="My contribution" items={project.contribution} />

            <NarrativeBlock eyebrow="Core insight" title="What shaped the strategy">
              <p className="font-display text-2xl leading-snug tracking-[-0.04em] text-primary md:text-3xl">
                {project.insight}
              </p>
            </NarrativeBlock>

            <ListBlock title="Strategy or approach" items={project.approach} ordered />

            <ListBlock title="Deliverables completed" items={project.deliverables} />

            <section className="border border-line bg-surface p-6 md:p-8">
              <div className="mb-8">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent">Visual evidence</p>
                <h2 className="mt-4 text-2xl font-semibold tracking-[-0.04em] text-primary md:text-3xl">
                  Selected evidence artefacts
                </h2>
                <p className="mt-4 text-base leading-8 text-secondary">
                  These artefacts summarise the frameworks, flows, and decision structures behind the work so reviewers can understand the quality of thinking without leaving the page.
                </p>
              </div>
              <EvidenceGallery artifacts={project.visualArtifacts} />
            </section>

            <section className="border border-line bg-surface p-6 md:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent">Evidence and credibility</p>
              <h2 className="mt-4 text-2xl font-semibold tracking-[-0.04em] text-primary md:text-3xl">
                What the portfolio can verify
              </h2>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {project.evidence.map((item) => (
                  <EvidenceCard key={`${item.label}-${item.value}`} label={item.label} value={item.value} note={item.type} />
                ))}
              </div>
            </section>

            <ListBlock title="Intended or projected impact" items={project.intendedImpact} />

            <NarrativeBlock eyebrow="Key learning" title="What this project strengthened">
              <p>{project.learning}</p>
            </NarrativeBlock>

            <ListBlock title="What I would improve next" items={project.improvements} />

            {project.links.length ? (
              <section className="border border-line bg-surface p-6 md:p-8">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent">External links</p>
                <h2 className="mt-4 text-2xl font-semibold tracking-[-0.04em] text-primary md:text-3xl">
                  Supporting assets
                </h2>
                <div className="mt-6 flex flex-wrap gap-3">
                  {project.links.map((link) => (
                    <Button key={link.href} href={link.href} variant={link.type === "live" ? "primary" : "outline"}>
                      {link.label}
                    </Button>
                  ))}
                </div>
              </section>
            ) : null}

            <nav className="grid gap-4 border-t border-line pt-8 md:grid-cols-2" aria-label="Case study navigation">
              {previous ? (
                <Button href={`/work/${previous.slug}`} variant="outline" className="justify-start">
                  ← Previous: {previous.shortTitle}
                </Button>
              ) : <span />}
              {next ? (
                <Button href={`/work/${next.slug}`} variant="outline" className="justify-start md:justify-end">
                  Next: {next.shortTitle} →
                </Button>
              ) : <span />}
            </nav>
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
