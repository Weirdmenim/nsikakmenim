import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { CapabilityCard } from "@/components/CapabilityCard";
import { ContactCTA } from "@/components/ContactCTA";
import { EvidenceCard } from "@/components/EvidenceCard";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeader } from "@/components/SectionHeader";
import { featuredProjects, fullCaseStudyProjects, projects } from "@/data/projects";


export const metadata: Metadata = {
  title: "Nsikak Menim | Growth & Product Marketing Associate",
  description:
    "Portfolio of Nsikak Menim, a Growth and Product Marketing Associate focused on customer insight, product positioning, GTM strategy, and measurable growth execution.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Nsikak Menim | Growth & Product Marketing Associate",
    description:
      "Explore Nsikak Menim’s Growth and Product Marketing portfolio across product positioning, GTM strategy, lifecycle growth, and case-study evidence.",
    url: "/",
  },
};

const capabilities = [
  {
    title: "Customer and Market Research",
    description: "Audience definition, customer problems, market context, competitor review, and insight development.",
  },
  {
    title: "Product Positioning and Messaging",
    description: "Product value, trust, differentiation, founder communication, and audience-specific messaging.",
  },
  {
    title: "GTM and Funnel Strategy",
    description: "Market-entry planning, campaign logic, demand creation, customer journeys, and sales-marketing alignment.",
  },
  {
    title: "Growth Execution and Measurement",
    description: "Community, lifecycle email, SEO, CRO, adoption, experimentation, and meaningful KPI thinking.",
  },
];

const journey = [
  "Brand and Funnel Analysis",
  "Campaign Strategy",
  "Product Marketing",
  "B2B Growth",
  "Crisis Communication",
  "Community and Lifecycle Growth",
  "SEO and Conversion",
];

const ventureProducts = [
  { name: "ExamDash", detail: "Exam-readiness and learning product" },
  { name: "Klineyes", detail: "Early-stage Buildprize portfolio product" },
  { name: "OneTask", detail: "Productivity and task-initiation product" },
  { name: "CeliviPharm", detail: "Pharmaceutical distribution and operations initiative" },
];

const proofPoints = [
  { label: "Full case studies", value: String(fullCaseStudyProjects.length), note: "Product marketing, B2B growth, lifecycle growth, crisis communication, and campaign learning." },
  { label: "Verified score", value: "8.92/10", note: "Gomentum community-led growth case." },
  { label: "Live asset", value: "Gomentum", note: "Public website available for review." },
];

export default function Home() {
  return (
    <>
      <section className="editorial-grid border-b border-line">
        <div className="site-container py-14 md:py-20 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-accent">
                Growth & Product Marketing Associate
              </p>
              <h1 className="max-w-5xl font-display text-[clamp(3.2rem,8vw,7rem)] leading-[0.88] tracking-[-0.07em] text-primary">
                Nsikak Menim
              </h1>
              <p className="mt-8 max-w-3xl text-xl leading-9 tracking-[-0.01em] text-secondary md:text-2xl md:leading-10">
                I help early-stage products turn customer insight into clearer positioning, practical GTM decisions, and measurable growth experiments.
              </p>
              <p className="mt-6 max-w-2xl text-base leading-8 text-secondary md:text-lg">
                A recruiter-facing portfolio of product marketing, GTM, lifecycle growth, crisis communication, and commercial-learning work across early-stage product contexts.
              </p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Button href="/work">View Selected Work</Button>
                <Button href="/downloads/nsikak-menim-cv.pdf" variant="outline">Download CV</Button>
                <Button href="/downloads/nsikak-menim-marketing-portfolio.pdf" variant="text">Download Full Portfolio</Button>
              </div>
            </div>
            <aside className="border border-line bg-surface p-6 md:p-8" aria-label="Portfolio proof snapshot">
              <div className="flex items-center justify-between gap-4 border-b border-line pb-5">
                <p className="text-xs font-bold uppercase tracking-[0.26em] text-accent">Proof snapshot</p>
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">Lagos, Nigeria</span>
              </div>
              <div className="mt-7 grid gap-4">
                {proofPoints.map((point) => (
                  <EvidenceCard key={point.label} label={point.label} value={point.value} note={point.note} />
                ))}
              </div>
              <div className="mt-7 border-t border-line pt-5">
                <p className="text-sm leading-7 text-secondary">
                  The portfolio separates completed outputs, verified evidence, intended impact, learning, and next improvements.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="site-container section-padding">
        <SectionHeader
          eyebrow="Capabilities"
          title="From customer insight to practical growth decisions"
          description="The work is organised around four capability groups so each project can be evaluated by the problem it addressed, the thinking behind the approach, and the evidence available."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((capability, index) => (
            <CapabilityCard
              key={capability.title}
              index={`0${index + 1}`}
              title={capability.title}
              description={capability.description}
            />
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-surface-soft">
        <div className="site-container section-padding">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeader
              eyebrow="Selected work"
              title="Three flagship projects anchor the portfolio"
              description="These cases show customer insight, GTM reasoning, lifecycle thinking, and evidence-led communication across different product contexts."
            />
            <Button href="/work" variant="outline" className="w-fit">View all projects</Button>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {featuredProjects.map((project) => (
              <ProjectCard
                key={project.slug}
                title={project.shortTitle}
                category={project.category}
                summary={project.summary}
                href={`/work/${project.slug}`}
                badge={project.stage}
                tags={project.tags.slice(0, 3)}
                actionLabel="View case study"
                variant="featured"
                previewImage={project.visualArtifacts[0]?.image}
                previewImageAlt={`${project.shortTitle} visual evidence preview`}
              />
            ))}
          </div>

          <div className="mt-12 grid gap-6 border-t border-line pt-8 lg:grid-cols-[0.7fr_1.3fr] lg:items-start">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-accent">Additional experience</p>
              <p className="mt-4 text-sm leading-7 text-secondary">
                Supporting work adds evidence of brand, funnel, crisis, campaign, and customer-journey thinking without overloading the homepage.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {projects
                .filter((project) => !project.featured)
                .slice(0, 4)
                .map((project) => (
                  <ProjectCard
                    key={project.slug}
                    title={project.shortTitle}
                    category={project.category}
                    summary={project.summary}
                    href={project.hasCaseStudy ? `/work/${project.slug}` : undefined}
                    badge={project.hasCaseStudy ? project.stage : "Summary"}
                    tags={project.tags.slice(0, 2)}
                    actionLabel={project.hasCaseStudy ? "View case study" : "Summary only"}
                    variant="compact"
                  />
                ))}
            </div>
          </div>
        </div>
      </section>

      <section className="site-container section-padding">
        <SectionHeader
          eyebrow="Growth journey"
          title="A structured path from brand analysis to conversion"
          description="The portfolio shows progression from early brand and funnel analysis into product marketing, B2B growth, crisis communication, lifecycle growth, SEO, and conversion thinking."
        />
        <div className="mt-12 overflow-hidden border border-line bg-surface">
          <div className="grid md:grid-cols-2 lg:grid-cols-7">
            {journey.map((item, index) => (
              <div key={item} className="border-b border-line p-5 last:border-b-0 md:border-r md:last:border-r-0 lg:border-b-0">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent">{String(index + 1).padStart(2, "0")}</p>
                <p className="mt-4 text-sm font-semibold leading-6 text-primary">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-dark text-white">
        <div className="site-container py-20 md:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.26em] text-accent-soft">Current venture-building experience</p>
              <h2 className="mt-5 font-display text-[clamp(2rem,4vw,3.8rem)] leading-[0.98] tracking-[-0.04em]">
                Venture Studio Director — Buildprize
              </h2>
              <p className="mt-6 text-base leading-8 text-white/75 md:text-lg">
                The Buildprize role adds current venture-building context while the site remains focused on Growth and Product Marketing evidence.
              </p>
              <Button href="https://www.buildprize.org" variant="outline" className="mt-8 border-white/25 text-white hover:border-white hover:bg-white hover:text-dark">
                Visit Buildprize
              </Button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {ventureProducts.map((product) => (
                <div key={product.name} className="border border-white/15 bg-white/[0.04] p-6">
                  <p className="text-xl font-semibold tracking-[-0.03em] text-white">{product.name}</p>
                  <p className="mt-3 text-sm leading-7 text-white/65">{product.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
