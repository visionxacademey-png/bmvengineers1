import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingContactButton } from "@/components/FloatingContactButton";
import { SITE_CONFIG } from "@/data/site";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#009fe3",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default: "BMV Engineers | Mechanical, Civil QA/QC & Precision Manufacturing",
    template: "%s | BMV Engineers",
  },
  description: SITE_CONFIG.description,
  keywords: [
    "BMV Engineers",
    "mechanical engineering services",
    "civil QA QC",
    "CNC machining services",
    "safety engineering services",
    "MEP HVAC services",
    "3D printing engineering",
    "Kozhikode Kerala",
  ],
  authors: [{ name: SITE_CONFIG.name }],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    title: "BMV Engineers | Quality, Safety & Precision Engineering",
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.domain,
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: "/images/cnc-machining.jpg",
        width: 1280,
        height: 853,
        alt: "BMV Engineers CNC machining and industrial QA/QC",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BMV Engineers | Engineering Solutions",
    description: SITE_CONFIG.description,
    images: ["/images/cnc-machining.jpg"],
  },
  icons: {
    icon: "/images/bmv-logo.png",
    apple: "/images/bmv-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-white text-[#111214] antialiased selection:bg-[#009FE3]/20 selection:text-[#111214]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingContactButton />
      </body>
    </html>
  );
}
