import type { Metadata } from "next";
import { site } from "@/lib/site";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeader } from "@/components/SectionHeader";
import { fullCaseStudyProjects, supportingProjects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Selected Work",
  description:
    "Selected Growth and Product Marketing case studies by Nsikak Menim, including OHealth, BuildGuard AI, Gomentum, TechiesMatch, and FreshNest.",
  alternates: { canonical: "/work" },
  openGraph: {
    title: "Selected Work | Nsikak Menim",
    description:
      "Explore Nsikak Menim’s Growth and Product Marketing case studies across product marketing, B2B growth, lifecycle growth, crisis communication, and campaign learning.",
    url: `${site.url}/work`,
    images: [{ url: site.ogImage, width: 1200, height: 630, alt: "Nsikak Menim selected work" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Selected Work | Nsikak Menim",
    description:
      "Growth and Product Marketing case studies by Nsikak Menim.",
    images: [site.ogImage],
  },
};

const filters = [
  "Product Marketing",
  "GTM",
  "B2B Growth",
  "Community",
  "Lifecycle",
  "Brand Strategy",
  "Crisis Communication",
  "Campaign Strategy",
];

export default function WorkPage() {
  return (
    <>
      <section className="border-b border-line bg-surface-soft">
        <div className="site-container py-16 md:py-24">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.65fr] lg:items-end">
            <SectionHeader
              eyebrow="Work"
              title="Selected growth and product-marketing work"
              description="Five projects are presented as full case studies. Supporting projects show additional brand, funnel, positioning, and customer-journey work without pretending every task has the same depth."
            />
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2" aria-label="Work page summary">
              <div className="border border-line bg-surface p-4">
                <p className="text-2xl font-semibold tracking-[-0.04em] text-primary">{fullCaseStudyProjects.length}</p>
                <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-muted">Case studies</p>
              </div>
              <div className="border border-line bg-surface p-4">
                <p className="text-2xl font-semibold tracking-[-0.04em] text-primary">{supportingProjects.length}</p>
                <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-muted">Supporting cards</p>
              </div>
              <div className="border border-line bg-surface p-4 sm:col-span-1 lg:col-span-2">
                <p className="text-2xl font-semibold tracking-[-0.04em] text-primary">8.92/10</p>
                <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-muted">Verified Gomentum score</p>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-2" aria-label="Capability tags represented in the portfolio">
            {filters.map((filter) => (
              <span key={filter} className="border border-line bg-surface px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-secondary">
                {filter}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="site-container section-padding">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-accent">Flagship case studies</p>
            <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.4rem)] leading-[0.98] tracking-[-0.04em] text-primary">
              Detailed project evidence
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-secondary">
            Each full case study separates the business challenge, contribution, completed outputs, evidence, intended impact, learning, and next improvements.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {fullCaseStudyProjects.map((project) => {
            const evidenceBadge = project.evidence.find((item) => item.type === "score")?.value ?? project.stage;

            return (
              <ProjectCard
                key={project.slug}
                title={project.shortTitle}
                category={project.category}
                summary={project.summary}
                href={`/work/${project.slug}`}
                badge={evidenceBadge}
                tags={project.tags.slice(0, 4)}
                actionLabel="View case study"
                variant="featured"
                previewImage={project.visualArtifacts[0]?.image}
                previewImageAlt={`${project.shortTitle} visual evidence preview`}
              />
            );
          })}
        </div>
      </section>

      <section className="border-y border-line bg-surface-soft">
        <div className="site-container section-padding">
          <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-accent">Supporting project experience</p>
              <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.4rem)] leading-[0.98] tracking-[-0.04em] text-primary">
                Additional evidence of range
              </h2>
              <p className="mt-5 text-sm leading-7 text-secondary">
                These projects stay as summary cards in this release. They broaden the story without creating broken or thin case-study pages.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {supportingProjects.map((project) => (
                <ProjectCard
                  key={project.slug}
                  title={project.shortTitle}
                  category={project.category}
                  summary={project.summary}
                  badge="Summary"
                  tags={project.tags.slice(0, 3)}
                  actionLabel="Summary only"
                  variant="compact"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="site-container py-16 md:py-20">
        <div className="border border-line bg-surface p-6 md:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-accent">How to read this portfolio</p>
          <div className="mt-6 grid gap-5 md:grid-cols-4">
            {[
              ["Completed output", "What was actually created during the project."],
              ["Verified evidence", "Scores, live assets, or completed deliverables where available."],
              ["Intended impact", "The business result the strategy was designed to support."],
              ["Next improvement", "What would make the work stronger with more data or implementation time."],
            ].map(([title, description]) => (
              <div key={title} className="border-t border-line pt-4">
                <p className="font-semibold tracking-[-0.02em] text-primary">{title}</p>
                <p className="mt-2 text-sm leading-7 text-secondary">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
