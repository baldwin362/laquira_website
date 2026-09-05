import type { Metadata } from "next";
import { EB_Garamond, Geist } from "next/font/google";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import "./globals.css";

const geist = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const ebGaramond = EB_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Laquira | Web & Marketing Agency",
  description: "Modernize your website and get more leads with Laquira.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        suppressHydrationWarning
        className={`${geist.variable} ${ebGaramond.variable} font-sans antialiased flex flex-col min-h-screen relative`}
      >
        {/* One fixed brand halo behind the entire document — never one per
            section. Live knobs: --brand-halo-opacity / -blur / -size. */}
        <div className="brand-halo" aria-hidden="true" />
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
