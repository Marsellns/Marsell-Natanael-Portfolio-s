import { notFound } from "next/navigation";
import { projects, getProjectBySlug, getAllProjectSlugs } from "@/data/projects";
import ProjectDetail from "@/components/ProjectDetail";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

/** Generate all project slugs for static rendering */
export async function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

/** Dynamic metadata for each project page */
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found — MNS Portfolio" };
  }

  return {
    title: `${project.title} — Marsell Natanael Simanjorang`,
    description: project.description,
    openGraph: {
      title: `${project.title} — MNS Portfolio`,
      description: project.description,
      type: "article",
      images: project.coverImage ? [{ url: project.coverImage }] : undefined,
    },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;

  return <ProjectDetail slug={slug} />;
}
