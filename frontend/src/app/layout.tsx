import type { Metadata } from "next";
import { Jost, Amiri, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jost",
});

const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-amiri",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

export const metadata: Metadata = {
  title: "Daara Taysiroul Hassir — Ecole islamique a Dakar",
  description: "Daara Taysiroul Hassir — École islamique d'excellence à Dakar. Formation en sciences islamiques, informatique, IA et géomatique depuis 2004. 8 campus, 3 200 étudiants.",
  icons: {
    icon: "/favicon.png",
  },
  openGraph: {
    title: "Daara Taysiroul Hassir — Ecole islamique a Dakar",
    description: "Formation en sciences islamiques, informatique, IA et géomatique depuis 2004. 8 campus, 3 200 étudiants.",
    url: "https://daara-taysiroul-hassir.sn",
    siteName: "Daara Taysiroul Hassir",
    images: [
      {
        url: "https://daara-taysiroul-hassir.sn/Fichier 5.svg",
        width: 1200,
        height: 630,
        alt: "Daara Taysiroul Hassir Logo",
      },
    ],
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Daara Taysiroul Hassir",
    description: "Formation en sciences islamiques, informatique, IA et géomatique depuis 2004.",
    images: ["https://daara-taysiroul-hassir.sn/Fichier 5.svg"],
  },
};

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={`${jost.variable} ${cormorant.variable} ${amiri.variable} antialiased`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
