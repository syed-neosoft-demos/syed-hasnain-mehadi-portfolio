import type { Project } from "@/lib/profile";

export function projectPath(project: Pick<Project, "id">): string {
  return `/projects/${encodeURIComponent(project.id)}`;
}

export function getLiveProjectUrls(project: Project): string[] {
  const urls = Array.isArray(project.liveProjectUrl)
    ? project.liveProjectUrl
    : [project.liveProjectUrl ?? ""];

  return [...new Set(urls.map((url) => url.trim()))].filter((value) => {
    try {
      const url = new URL(value);
      return (
        ["https:", "http:"].includes(url.protocol) &&
        !url.username &&
        !url.password
      );
    } catch {
      return false;
    }
  });
}
