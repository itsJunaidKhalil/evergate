import type { Metadata, Viewport } from "next";
import { Chakra_Petch, Share_Tech_Mono } from "next/font/google";

import { SiteHeader } from "@/components/site-header";

import "./globals.css";

const chakra = Chakra_Petch({
  variable: "--font-chakra",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const techMono = Share_Tech_Mono({
  variable: "--font-tech",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const description =
  "EverGate delivers smart-hands support, IMAC, AI/software development, and data centre support for infrastructure teams.";

export const metadata: Metadata = {
  metadataBase: new URL("https://evergate.uk"),
  title: "EverGate — Infrastructure & Digital Services",
  description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "EverGate — Infrastructure & Digital Services",
    description,
    url: "/",
    siteName: "EverGate",
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "EverGate — Infrastructure & Digital Services",
    description,
  },
  icons: {
    icon: "/logo.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#1a4b9c",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${chakra.variable} ${techMono.variable}`}>
      <body className="min-h-svh bg-white font-sans text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-blue focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-[0.14em] focus:text-white"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
      </body>
    </html>
  );
}
