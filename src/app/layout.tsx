import type { Metadata } from "next";
import localFont from "next/font/local";
import { profile } from "@/data/content";
import "./globals.css";

// Self-hosted Inter (variable weight), so the build never depends on Google Fonts.
const inter = localFont({
  src: "../fonts/InterVariable.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${profile.name} · ${profile.role}`,
  description: profile.intro,
  openGraph: {
    title: `${profile.name} · ${profile.role}`,
    description: profile.headline,
    images: ["/projects/smart-clinic.webp"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
