import type { Metadata } from "next";
import { Anton, Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/src/components/Navbar";
import Footer from "@/src/components/Footer";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Obsidian & Crimson | Professional Photography & Film",
  description: "Cinematic portfolio of premium photography and filmmaking. Specialized in weddings, commercial, and editorial work.",
  openGraph: {
    title: "Obsidian & Crimson | Professional Photography & Film",
    description: "Cinematic portfolio of premium photography and filmmaking.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${anton.variable} ${spaceGrotesk.variable} ${inter.variable} antialiased bg-[#050505] text-white selection:bg-red-700 selection:text-white`}
      >
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
          <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
          
          {/* Accent Block */}
          <div className="absolute top-1/2 left-0 w-10 h-48 bg-red-700 -translate-y-1/2 opacity-80" />
          
          {/* Border Box Decoration */}
          <div className="absolute border border-red-700 w-16 h-16 bottom-[30%] right-[35%] opacity-40 hidden lg:block" />

          {/* Decorative grid lines: 12 Columns, 8 Rows */}
          <div className="absolute inset-0 grid grid-cols-12 gap-0 opacity-10">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="border-r border-white/20 h-full" />
            ))}
          </div>
          <div className="absolute inset-0 grid grid-rows-8 gap-0 opacity-10">
             {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="border-b border-white/20 w-full" />
            ))}
          </div>
        </div>
        
        <Navbar />
        <main className="relative z-10 min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
