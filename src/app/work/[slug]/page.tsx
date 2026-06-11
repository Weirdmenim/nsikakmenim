import type { Metadata } from "next";
import { site } from "@/lib/site";
import { notFound } from "next/navigation";
import { CaseStudyTemplate } from "@/components/CaseStudyTemplate";
import { fullCaseStudyProjects, getCaseStudyProjectBySlug } from "@/data/projects";

type PageParams = Promise<{ slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return fullCaseStudyProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: PageParams }): Promise<Metadata> {
  const { slug } = await params;
  const project = getCaseStudyProjectBySlug(slug);

  if (!project) {
    return {
      title: "Case Study",
      description: "Growth and Product Marketing portfolio case study.",
    };
  }

  const title = `${project.shortTitle} Case Study`;
  const description = `${project.title}: ${project.summary}`;
  const url = `${site.url}/work/${project.slug}`;

  return {
    title,
    description,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: `${title} | Nsikak Menim`,
      description,
      url,
      images: [{ url: site.ogImage, width: 1200, height: 630, alt: `${project.shortTitle} case study by Nsikak Menim` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Nsikak Menim`,
      description,
      images: [site.ogImage],
    },
  };
}

export default async function CaseStudyPage({ params }: { params: PageParams }) {
  const { slug } = await params;
  const project = getCaseStudyProjectBySlug(slug);

  if (!project) notFound();

  return <CaseStudyTemplate project={project} />;
}
