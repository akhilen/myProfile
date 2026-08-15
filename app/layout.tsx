import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Akhil E N | Full-Stack Developer",
  description: "Portfolio of Akhil E N, a Bengaluru-based full-stack developer specializing in React.js, Node.js, and Spring Boot.",
  openGraph: {
    title: "Akhil E N | Full-Stack Developer",
    description: "React.js, Node.js, and Spring Boot developer building reliable, human-centered web products.",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Akhil E N - Full-Stack Developer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Akhil E N | Full-Stack Developer",
    description: "React.js, Node.js, and Spring Boot developer building reliable, human-centered web products.",
    images: ["/og.png"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
