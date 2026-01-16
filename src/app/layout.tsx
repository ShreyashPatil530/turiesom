import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/app/components/layout/Navbar";
import { Footer } from "@/app/components/layout/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Turiesom - Explore the World",
  description: "Book your next dream vacation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {/* Ensure body has no overflow: hidden */}
      <body className={inter.className}>
        <Navbar />
        {children} {/* This is where your Destinations and Gallery scroll */}
        <Footer />
      </body>
    </html>
  );
}