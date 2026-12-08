import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Syed Hasnain Mehadi — Software Engineer",
  description:
    "Senior Software Engineer at NeoSOFT, based in Mumbai. Explore Syed Hasnain Mehadi’s work across learning platforms, healthcare, and commerce integrations.",
  openGraph: {
    title: "Syed Hasnain Mehadi — Software Engineer",
    description:
      "Thoughtful code. Meaningful experiences. Explore my selected work.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
