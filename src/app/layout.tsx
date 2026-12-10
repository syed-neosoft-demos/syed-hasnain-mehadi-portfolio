import type { Metadata } from "next";
import { profile } from "@/lib/profile";
import { absoluteUrl, seo, siteUrl } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: seo.title, template: `%s | ${profile.name}` },
  description: seo.description,
  applicationName: seo.siteName,
  authors: [{ name: profile.name, url: profile.linkedin }],
  creator: profile.name,
  publisher: profile.name,
  category: "Technology",
  alternates: { canonical: absoluteUrl() },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
      : undefined,
  },
  openGraph: {
    title: "Syed Hasnain Mehadi — Senior Software Engineer",
    description: seo.description,
    url: absoluteUrl(),
    siteName: seo.siteName,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: absoluteUrl("/social-card.png"),
        width: 1200,
        height: 630,
        type: "image/png",
        alt: seo.socialImageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
    images: [{ url: absoluteUrl("/social-card.png"), alt: seo.socialImageAlt }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <meta
        name="google-site-verification"
        content="kkY7fu436jRr7H16utEc4HbGYEHL4iUwf7f4Itkbq-s"
      />
      <body>{children}</body>
    </html>
  );
}
