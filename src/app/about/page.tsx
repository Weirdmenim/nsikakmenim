import type { Metadata } from "next";
import { site } from "@/lib/site";
import { ContactCTA } from "@/components/ContactCTA";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Nsikak Menim, a Growth and Product Marketing Associate with marketing-management, venture-building, analytical, and operations experience.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Nsikak Menim",
    description:
      "Learn about Nsikak Menim’s growth, product marketing, marketing-management, venture-building, analytical, and operations background.",
    url: `${site.url}/about`,
    images: [{ url: site.ogImage, width: 1200, height: 630, alt: "About Nsikak Menim" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Nsikak Menim",
    description: "Growth and Product Marketing background of Nsikak Menim.",
    images: [site.ogImage],
  },
};

const experience = [
  {
    title: "Venture Studio Director — Buildprize",
    period: "July 2025–Present",
    points: [
      "Supports opportunity assessment, customer discovery, product positioning, MVP planning, and GTM preparation across early-stage products.",
      "Portfolio exposure includes ExamDash, Klineyes, OneTask, CeliviPharm, and other emerging ventures.",
    ],
  },
  {
    title: "Marketing Manager — Andelinks Limited",
    period: "2021–2023",
    points: [
      "Worked across product communication, campaign coordination, distributor and retailer support, sales enablement, and marketing reporting.",
      "Developed practical commercial context from household electronics distribution and customer-facing channel activity.",
    ],
  },
  {
    title: "Network Operations Centre Manager — ITPROX",
    period: "2014–2019",
    points: [
      "Built transferable strengths in operational analysis, stakeholder communication, team coordination, incident handling, performance reporting, and process improvement.",
    ],
  },
];

const education = [
  "MBA — Obafemi Awolowo University, 2015–2017",
  "M.Eng, Power Engineering — University of Lagos, 2011–2014",
  "B.Eng, Electrical/Electronics Engineering — Abubakar Tafawa Balewa University, 2004–2010",
];

const focusAreas = [
  "Customer and market research",
  "Product positioning and messaging",
  "GTM and funnel strategy",
  "Growth execution and measurement",
];

export default function AboutPage() {
  return (
    <>
      <section className="site-container section-padding">
        <div className="grid gap-12 lg:grid-cols-[0.45fr_0.55fr] lg:items-start">
          <SectionHeader
            eyebrow="About"
            title="Engineering discipline, marketing experience, and venture-building exposure"
            description="Nsikak combines analytical training, operational leadership, marketing-management experience, and practical Growth and Product Marketing projects for early-stage products."
          />
          <div className="border border-line bg-surface p-6 md:p-8">
            <p className="font-display text-2xl leading-snug tracking-[-0.04em] text-primary md:text-3xl">
              The portfolio is focused on how customer insight becomes clearer positioning, practical GTM decisions, and measurable growth experiments.
            </p>
            <p className="mt-6 text-base leading-8 text-secondary">
              Nsikak is building toward Growth and Product Marketing roles where product understanding, customer research, commercial reasoning, and execution discipline are required together.
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-[0.68fr_0.32fr]">
          <section className="space-y-5" aria-labelledby="experience-heading">
            <h2 id="experience-heading" className="font-display text-4xl tracking-[-0.05em] text-primary">
              Experience summary
            </h2>
            {experience.map((item) => (
              <article key={item.title} className="border border-line bg-surface p-6 md:p-8">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent">{item.period}</p>
                <h3 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-primary">{item.title}</h3>
                <ul className="mt-5 grid gap-3 text-sm leading-7 text-secondary md:text-base md:leading-8">
                  {item.points.map((point) => (
                    <li key={point} className="border-l border-line pl-4">{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </section>

          <aside className="space-y-5">
            <section className="border border-line bg-surface p-6">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent">Current focus</p>
              <div className="mt-5 grid gap-3">
                {focusAreas.map((area) => (
                  <p key={area} className="border border-line bg-surface-soft px-4 py-3 text-sm font-semibold text-primary">
                    {area}
                  </p>
                ))}
              </div>
            </section>
            <section className="border border-line bg-surface p-6">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent">Education</p>
              <ul className="mt-5 grid gap-4 text-sm leading-7 text-secondary">
                {education.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
            <section className="border border-line bg-surface p-6">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent">Professional development</p>
              <p className="mt-5 text-sm leading-7 text-secondary">
                HNG 14 Sales and Marketing Track, alongside Buildprize marketing, product-management, and venture-building development.
              </p>
            </section>
          </aside>
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
