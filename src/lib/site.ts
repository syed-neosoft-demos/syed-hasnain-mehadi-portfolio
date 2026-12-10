// Keep the public identity stable when changing hosting providers or domains.
export const profileSlug = "syed-hasnain-mehadi";

const configuredUrl =
  process.env.SITE_URL?.trim() || `https://${profileSlug}.onrender.com/`;

function normalizeSiteUrl(value: string): URL {
  const url = new URL(value);
  const localHost = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);

  if (
    (url.protocol !== "https:" && !(localHost && url.protocol === "http:")) ||
    url.username ||
    url.password ||
    url.pathname !== "/" ||
    url.search ||
    url.hash
  ) {
    throw new Error(
      "SITE_URL must be your public HTTPS origin, for example https://syed-hasnain-mehadi.onrender.com/. Do not include paths, credentials, queries, or fragments.",
    );
  }

  return new URL(`${url.origin}/`);
}

export const siteUrl = normalizeSiteUrl(configuredUrl);

export function absoluteUrl(path = "/"): string {
  return new URL(path, siteUrl).toString();
}

export const seo = {
  title:
    "Syed Hasnain Mehadi | Senior Software Engineer & MERN Stack Developer",
  description:
    "Syed Hasnain Mehadi is a Senior Software Engineer at NeoSOFT in Mumbai with 5+ years in MERN, React, Next.js, Node.js, TypeScript, microservices, and AWS.",
  siteName: "Syed Hasnain Mehadi — Software Engineer",
  socialImageAlt:
    "Syed Hasnain Mehadi — Senior Software Engineer at NeoSOFT, Mumbai. MERN stack, React, Next.js, Node.js, TypeScript, and AWS.",
};
