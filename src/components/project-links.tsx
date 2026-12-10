import { ExternalLink } from "lucide-react";
import type { Project } from "@/lib/profile";
import { getLiveProjectUrls } from "@/lib/projects";

export default function ProjectLinks({ project }: { project: Project }) {
  const urls = getLiveProjectUrls(project);
  if (urls.length === 0) return null;

  return (
    <div className="project-live-links">
      {urls.map((url, index) => (
        <a
          key={url}
          className="button button-secondary"
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${project.name}${urls.length > 1 ? ` live project ${index + 1}` : " live project"} (opens in a new tab)`}
          title={url}
        >
          <ExternalLink size={16} aria-hidden="true" />
          {urls.length === 1 ? "Visit live project" : `Live project ${index + 1}`}
        </a>
      ))}
    </div>
  );
}
