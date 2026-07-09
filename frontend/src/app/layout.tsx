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
};

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${jost.variable} ${amiri.variable} ${cormorant.variable}`}>
      <head>
        <link rel="stylesheet" href="/common.css" />
      </head>
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
