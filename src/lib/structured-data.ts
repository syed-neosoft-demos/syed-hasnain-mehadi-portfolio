import {
  certifications,
  education,
  expertise,
  profile,
  projects,
  type Project,
} from "@/lib/profile";
import { getLiveProjectUrls, projectPath } from "@/lib/projects";
import { absoluteUrl, profileSlug, seo } from "@/lib/site";

export function getProfileStructuredData() {
  const personId = absoluteUrl(`#${profileSlug}`);
  const websiteId = absoluteUrl("#website");
  const pageId = absoluteUrl("#profile-page");

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: absoluteUrl(),
        name: seo.siteName,
        alternateName: profile.name,
        description: seo.description,
        inLanguage: "en-IN",
        publisher: { "@id": personId },
        about: { "@id": personId },
        mentions: projects.map((project) => ({
          "@id": absoluteUrl(`${projectPath(project)}#project`),
        })),
      },
      {
        "@type": "ProfilePage",
        "@id": pageId,
        url: absoluteUrl(),
        name: seo.title,
        description: seo.description,
        inLanguage: "en-IN",
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
        about: { "@id": personId },
      },
      {
        "@type": "ItemList",
        "@id": absoluteUrl("#project-list"),
        name: "Projects & integrations",
        url: absoluteUrl("#work"),
        numberOfItems: projects.length,
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: getProjectEntity(project),
        })),
      },
      {
        "@type": "Person",
        "@id": personId,
        identifier: profileSlug,
        name: profile.name,
        givenName: "Syed Hasnain",
        familyName: "Mehadi",
        url: absoluteUrl(),
        description: profile.about[0],
        jobTitle: profile.role,
        mainEntityOfPage: { "@id": pageId },
        sameAs: [profile.linkedin],
        worksFor: { "@type": "Organization", name: profile.company },
        workLocation: {
          "@type": "Place",
          name: profile.location,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Mumbai",
            addressRegion: "Maharashtra",
            addressCountry: "IN",
          },
        },
        knowsLanguage: ["English", "Hindi"],
        knowsAbout: [
          "MERN stack development",
          "Full-stack web development",
          ...new Set(expertise.flatMap((group) => group.skills)),
        ],
        alumniOf: education.map((item) => ({
          "@type": "CollegeOrUniversity",
          name: item.school,
        })),
        hasCredential: [
          ...education.map((item) => ({
            "@type": "EducationalOccupationalCredential",
            name: `${item.degree} (${item.abbreviation})`,
            credentialCategory: "Degree",
            recognizedBy: { "@type": "CollegeOrUniversity", name: item.school },
          })),
          ...certifications.map((item) => ({
            "@type": "EducationalOccupationalCredential",
            name: item.name,
            credentialCategory: "Certificate",
            identifier: item.credential,
            url: `https://www.udemy.com/certificate/${item.credential}/`,
            recognizedBy: { "@type": "Organization", name: item.issuer },
          })),
        ],
      },
    ],
  };
}

function getProjectEntity(project: Project) {
  const url = absoluteUrl(projectPath(project));

  return {
    "@type": "CreativeWork",
    "@id": `${url}#project`,
    url,
    name: project.name,
    description: project.description,
    genre: project.discipline,
    keywords: project.technologies,
    contributor: { "@id": absoluteUrl(`#${profileSlug}`) },
  };
}

export function getProjectStructuredData(project: Project) {
  const url = absoluteUrl(projectPath(project));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: `${project.name} project | ${profile.name}`,
        description: project.description,
        inLanguage: "en-IN",
        isPartOf: { "@id": absoluteUrl("#website") },
        author: { "@id": absoluteUrl(`#${profileSlug}`) },
        mainEntity: { "@id": `${url}#project` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        relatedLink: getLiveProjectUrls(project),
      },
      getProjectEntity(project),
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Portfolio",
            item: absoluteUrl(),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: project.name,
            item: url,
          },
        ],
      },
      {
        "@type": "Person",
        "@id": absoluteUrl(`#${profileSlug}`),
        name: profile.name,
        url: absoluteUrl(),
        sameAs: [profile.linkedin],
      },
      {
        "@type": "WebSite",
        "@id": absoluteUrl("#website"),
        url: absoluteUrl(),
        name: seo.siteName,
      },
    ],
  };
}

// JSON-LD belongs in the initial HTML. Escape '<' so future profile edits cannot
// terminate the script element, even when the content contains HTML-like text.
export function serializeStructuredData(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
