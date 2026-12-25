
import type { Metadata } from "next";
import {
  Inter,
  Space_Grotesk,
  JetBrains_Mono,
} from "next/font/google";

import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/FloatingWhatsApp";
import StructuredData from "@/components/StructuredData";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://thermo-expert.com"),

  title: {
    default: "Thermo Expert Construction Company Ltd | Nairobi, Kenya",
    template: "%s | Thermo Expert Construction",
  },

  description:
    "Thermo Expert Construction Company Ltd provides building construction, residential and commercial construction, renovation, and general construction services in Nairobi and across Kenya.",

  applicationName: "Thermo Expert Construction Company Ltd",

  keywords: [
    "Thermo Expert Construction",
    "construction company in Nairobi",
    "construction company Kenya",
    "building contractors Nairobi",
    "building construction Kenya",
    "residential construction Nairobi",
    "commercial construction Kenya",
    "renovation contractors Nairobi",
    "general construction works Kenya",
  ],

  authors: [
    {
      name: "Thermo Expert Construction Company Ltd",
    },
  ],

  creator: "Thermo Expert Construction Company Ltd",
  publisher: "Thermo Expert Construction Company Ltd",

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    title: "Thermo Expert Construction Company Ltd",
    description:
      "Professional building, residential, commercial and renovation services in Nairobi and across Kenya.",
    url: "/",
    siteName: "Thermo Expert Construction Company Ltd",
    locale: "en_KE",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Thermo Expert Construction Company Ltd",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Thermo Expert Construction Company Ltd",
    description:
      "Building construction, renovation and general construction services in Nairobi and across Kenya.",
    images: ["/og-image.jpg"],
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
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-navy text-white font-body antialiased selection:bg-cyan selection:text-navy">
        <StructuredData />
        <Header />
        {children}
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
