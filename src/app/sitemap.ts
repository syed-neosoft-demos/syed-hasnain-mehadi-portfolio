import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";
import { projects } from "@/lib/profile";
import { projectPath } from "@/lib/projects";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  // Omit lastModified instead of inventing a fresh content date on every build.
  return [
    { url: absoluteUrl() },
    ...projects.map((project) => ({ url: absoluteUrl(projectPath(project)) })),
  ];
}
