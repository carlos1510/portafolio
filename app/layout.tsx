import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Carlos Dev | Backend Developer",
  description:
    "Portafolio de desarrollador Full Stack especializado en backend — Laravel, Node.js, NestJS, Python, PostgreSQL, Docker, arquitecturas DDD y hexagonal.",
  keywords: [
    "backend developer",
    "Laravel",
    "Node.js",
    "NestJS",
    "Python",
    "PostgreSQL",
    "Docker",
    "DDD",
    "hexagonal architecture",
  ],
  authors: [{ name: "Carlos" }],
  openGraph: {
    title: "Carlos Dev | Backend Developer",
    description: "Full Stack developer specializing in scalable backend systems",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
