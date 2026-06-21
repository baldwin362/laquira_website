import type { Metadata } from "next";
import { EB_Garamond, Geist } from "next/font/google";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import Orb from "@/components/Orb";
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
        <div className="fixed top-[-200px] left-1/2 -translate-x-1/2 z-[-10] w-full max-w-[100vw] flex justify-center opacity-80 pointer-events-none mix-blend-multiply">
          <div style={{ width: '1080px', height: '1080px', position: 'relative' }}>
            <Orb
              hue={210}
              hoverIntensity={1.4}
              rotateOnHover
              forceHoverState={false}
            />
          </div>
        </div>
        <Navbar />
        <main className="pt-[72px] flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
