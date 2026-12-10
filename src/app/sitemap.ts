import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  // This is a one-page portfolio. Section fragments are not separate pages.
  // Omit lastModified instead of inventing a fresh content date on every build.
  return [{ url: absoluteUrl() }];
}
