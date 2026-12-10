import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Building2, Linkedin } from "lucide-react";
import ProjectLinks from "@/components/project-links";
import { profile, projects } from "@/lib/profile";
import { projectPath } from "@/lib/projects";
import { absoluteUrl, seo } from "@/lib/site";
import {
  getProjectStructuredData,
  serializeStructuredData,
} from "@/lib/structured-data";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.id }));
}

function findProject(slug: string) {
  const project = projects.find((item) => item.id === slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = findProject((await params).slug);
  const title = `${project.name} project`;
  const description = `${project.name} — ${project.discipline}. ${profile.name}'s work at ${project.company}, using ${project.technologies.slice(0, 4).join(", ")}.`;
  const url = absoluteUrl(projectPath(project));
  const images = [
    {
      url: absoluteUrl("/social-card.png"),
      width: 1200,
      height: 630,
      type: "image/png",
      alt: seo.socialImageAlt,
    },
  ];

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | ${profile.name}`,
      description,
      url,
      siteName: seo.siteName,
      locale: "en_IN",
      type: "website",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${profile.name}`,
      description,
      images,
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const project = findProject((await params).slug);
  const relatedProjects = projects
    .filter((item) => item.id !== project.id && item.category === project.category)
    .slice(0, 3);

  return (
    <>
      <script
        id="project-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeStructuredData(getProjectStructuredData(project)),
        }}
      />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header className="project-page-header shell">
        <Link className="footer-brand" href="/">
          {profile.name}<span>.</span>
        </Link>
        <Link className="project-page-back" href="/#work">
          <ArrowLeft size={17} aria-hidden="true" /> All projects
        </Link>
      </header>
      <main id="main" className="project-page shell">
        <nav aria-label="Breadcrumb" className="project-breadcrumb">
          <ol>
            <li>
              <Link href="/">Portfolio</Link>
            </li>
            <li aria-current="page">{project.name}</li>
          </ol>
        </nav>
        <article className="project-overview">
          <span className="eyebrow">
            {project.category} · {project.discipline}
          </span>
          <h1>{project.name}</h1>
          <p className="project-page-byline">
            A project from <Link href="/#about">{profile.name}</Link>’s portfolio.
          </p>
          <dl className="dialog-facts">
            <div>
              <dt>Organization</dt>
              <dd>
                <Building2 size={16} aria-hidden="true" />
                {project.company}
              </dd>
            </div>
            <div>
              <dt>Timeline</dt>
              <dd>{project.date}</dd>
            </div>
          </dl>
          <section aria-labelledby="overview-title">
            <h2 id="overview-title">Project overview</h2>
            <p>{project.description}</p>
          </section>
          <section aria-labelledby="technologies-title">
            <h2 id="technologies-title">Technologies</h2>
            <ul className="skill-chips project-technology-list">
              {project.technologies.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
          </section>
          <ProjectLinks project={project} />
        </article>
        {relatedProjects.length > 0 && (
          <section className="related-projects" aria-labelledby="related-projects-title">
            <h2 id="related-projects-title">More {project.category.toLowerCase()}</h2>
            <ul>
              {relatedProjects.map((item) => (
                <li key={item.id}>
                  <Link href={projectPath(item)}>{item.name}</Link>
                  <p>{item.discipline}</p>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
      <footer className="site-footer">
        <div className="shell">
          <Link href="/">Explore {profile.name}’s portfolio</Link>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            <Linkedin size={16} aria-hidden="true" /> Connect on LinkedIn
          </a>
        </div>
      </footer>
    </>
  );
}
