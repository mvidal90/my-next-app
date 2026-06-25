import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";

import MenuProvider from "./context/menuprovider";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Estelar Resto",
  description: "Un restaurante de comida gourmet con un toque estelar. Disfruta de nuestras deliciosos platos en un ambiente único y acogedor. ¡Ven y vive una experiencia culinaria fuera de este mundo!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <MenuProvider>
        <body className="min-h-full flex flex-col">
          <header className="bg-zinc-900 text-white p-4 w-full flex justify-between">
            <h1 className="text-2xl font-bold">Estelar Resto</h1>
            <nav className="space-x-4">
              <Link href="/">Inicio</Link>
              <Link href="/menu/starter">Menu</Link>
              <Link href="/contact">Contacto</Link>
            </nav>
          </header>
            {children}
        </body>
      </MenuProvider>
    </html>
  );
}
