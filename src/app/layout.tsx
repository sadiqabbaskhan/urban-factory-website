import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import CanvasBackground from "../components/CanvasBackground";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Urban Factory",
  description: "Premium B2B Wholesale",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col relative bg-[#0a1220]`}>
        
        {/* 1. Fluid Mesh Background (Mobile Optimized) */}
        <div className="fixed inset-0 z-[-3] overflow-hidden bg-[#0a1220]">
          <div className="absolute top-[-10%] left-[-10%] w-[70vw] h-[70vw] md:w-[25vw] md:h-[25vw] rounded-full bg-blue-600/50 blur-[100px] md:blur-[150px] mix-blend-screen blob-1"></div>
          <div className="absolute top-[20%] right-[-10%] w-[70vw] h-[70vw] md:w-[25vw] md:h-[25vw] rounded-full bg-slate-400/30 blur-[100px] md:blur-[150px] mix-blend-screen blob-2"></div>
          <div className="absolute bottom-[-10%] left-[20%] w-[70vw] h-[70vw] md:w-[25vw] md:h-[25vw] rounded-full bg-white/20 blur-[100px] md:blur-[150px] mix-blend-screen blob-3"></div>
        </div>
        
        {/* 2. Glass Overlay */}
        <div className="fixed inset-0 z-[-2] bg-[#0a1220]/40 backdrop-blur-[40px] pointer-events-none"></div>

        {/* 3. The New Screensaver Curvy Lines Overlay */}
        <CanvasBackground />
        
        {/* Liquid Mesh Animations */}
        <style>{`
          @keyframes blob1 {
            0% { transform: translate(0px, 0px) scale(1); }
            33% { transform: translate(30vw, 20vh) scale(1.2); }
            66% { transform: translate(-15vw, 25vh) scale(0.9); }
            100% { transform: translate(0px, 0px) scale(1); }
          }
          @keyframes blob2 {
            0% { transform: translate(0px, 0px) scale(1); }
            33% { transform: translate(-30vw, 25vh) scale(1.3); }
            66% { transform: translate(20vw, -15vh) scale(0.8); }
            100% { transform: translate(0px, 0px) scale(1); }
          }
          @keyframes blob3 {
            0% { transform: translate(0px, 0px) scale(1); }
            33% { transform: translate(20vw, -30vh) scale(0.9); }
            66% { transform: translate(-25vw, 10vh) scale(1.2); }
            100% { transform: translate(0px, 0px) scale(1); }
          }
          .blob-1 { animation: blob1 25s infinite alternate ease-in-out; }
          .blob-2 { animation: blob2 25s infinite alternate ease-in-out; }
          .blob-3 { animation: blob3 25s infinite alternate ease-in-out; }
        `}</style>
        
        <Navbar />
        
        <main className="pt-24 flex-grow relative z-10"> 
          {children}
        </main>
      </body>
    </html>
  );
}