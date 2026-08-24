import type { Metadata } from "next";
import { Chakra_Petch, Share_Tech_Mono } from "next/font/google";

import { SiteHeader } from "@/components/site-header";

import "./globals.css";

const chakra = Chakra_Petch({
  variable: "--font-chakra",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const techMono = Share_Tech_Mono({
  variable: "--font-tech",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "EverGate — Infrastructure & Digital Services",
  description:
    "Smart-hands support, IMAC, AI/software development, and data centre support from EverGate.",
  icons: {
    icon: "/logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${chakra.variable} ${techMono.variable}`}>
      <body className="min-h-svh bg-white font-sans text-ink antialiased">
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
