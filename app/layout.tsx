import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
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
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
