import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { siteUrl, description } from "@/config/site";
import "./globals.css";
import "@/styles/sos-signal.css";
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const space = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});
export const metadata: Metadata = {
  metadataBase: siteUrl ?? undefined,
  title: {
    default: "Limbuzz — A faster way to reach out for help.",
    template: "%s | Limbuzz",
  },
  description,
  robots: siteUrl
    ? { index: true, follow: true }
    : { index: false, follow: false },
  openGraph: {
    title: "Limbuzz — A faster way to reach out for help.",
    description,
    type: "website",
    locale: "en_NG",
    siteName: "Limbuzz",
    images: siteUrl
      ? [
          {
            url: new URL("/opengraph-image.png", siteUrl).href,
            width: 1200,
            height: 630,
            alt: "Limbuzz personal safety app",
          },
        ]
      : [],
  },
  twitter: {
    card: "summary_large_image",
    title: "Limbuzz",
    description,
    images: siteUrl ? [new URL("/opengraph-image.png", siteUrl).href] : [],
  },
  icons: { icon: "/brand/favicon.png", apple: "/brand/icon.png" },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${space.variable}`}
    >
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
