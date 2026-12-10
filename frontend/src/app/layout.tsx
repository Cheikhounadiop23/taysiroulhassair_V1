// Layout racine appliqué à l’arbre des routes. Charge les familles typographiques et les styles globaux, déclare les métadonnées communes, puis compose les éléments présents autour de chaque page.

import type { Metadata } from "next";
import { connection } from "next/server";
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
  title: "Daara Taysiroul Hassir — École islamique à Touba",
  description: "Site de démonstration de Daara Taysiroul Hassir à Touba. Présentation des sections et démarches de préinscription.",
  icons: {
    icon: "/favicon.png",
  },
  openGraph: {
    title: "Daara Taysiroul Hassir — École islamique à Touba",
    description: "Site de démonstration. Présentation des sections et démarches de préinscription.",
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
    description: "Site de démonstration à Touba. Présentation des sections et démarches de préinscription.",
    images: ["https://daara-taysiroul-hassir.sn/Fichier 5.svg"],
  },
};

import DemoNotice from "@/components/DemoNotice";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // A per-request CSP nonce requires request-time rendering.
  await connection();

  return (
    <html lang="fr">
      <body className={`${jost.variable} ${cormorant.variable} ${amiri.variable} antialiased`}>
        <DemoNotice />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
