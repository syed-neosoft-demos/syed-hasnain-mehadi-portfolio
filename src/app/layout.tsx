import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Syed Hasnain Mehadi — Senior Software Engineer | MERN Stack",
  description:
    "Senior Software Engineer with 5+ years of experience in MERN stack development, React, Next.js, Node.js, TypeScript, microservices, and AWS. Based in Mumbai, India.",
  openGraph: {
    title: "Syed Hasnain Mehadi — Senior Software Engineer",
    description:
      "Explore my full-stack engineering experience, technical expertise, professional projects, education, and certifications.",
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
