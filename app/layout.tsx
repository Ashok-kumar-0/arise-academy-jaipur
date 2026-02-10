import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import AOSProvider from "@/components/shared/AOSProvider";
import TopSlider from "@/components/shared/TopSalider";
import ScrollToTop from "@/components/shared/ScrollToTop";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Arise Medical Academy Jaipur",
    template: "%s | Arise Medical Academy Jaipur",
  },
  description: "Arise Medical Academy Jaipur",
  
  metadataBase: new URL("http://localhost:3000/"),

};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AOSProvider>
          <TopSlider />
          <Navbar />
          {children}

          <ScrollToTop />
          <Footer />
        </AOSProvider>
      </body>
    </html>
  );
}
