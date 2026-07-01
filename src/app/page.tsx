import ProductGrid from "../components/ProductGrid";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center w-full pb-20 overflow-hidden">
      
      {/* 🚀 THE SHOWSTOPPER HERO SECTION (Mobile Optimized) */}
      <section className="w-full min-h-[85vh] flex flex-col items-center justify-center px-4 md:px-6 text-center relative z-10 pt-16 md:pt-10">
        
        <h1 className="text-5xl sm:text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-600 tracking-tighter mb-4 md:mb-6 max-w-5xl animate-fade-in-up leading-[1.1]">
          PURE URBAN <br /> AESTHETICS.
        </h1>
        
        <p className="text-gray-400 text-sm sm:text-base md:text-lg max-w-2xl mb-10 leading-relaxed animate-fade-in-up animation-delay-200 px-2">
          Uncompromising quality for the modern retailer. Direct factory access to the most demanded styles of the season.
        </p>
        
        {/* Buttons - Mobile par 100% width, PC par normal */}
        <div className="flex flex-col sm:flex-row items-center w-full sm:w-auto gap-4 md:gap-6 animate-fade-in-up animation-delay-400 px-4 sm:px-0">
          <Link href="#collection" className="w-full sm:w-auto">
            <button className="w-full sm:w-auto px-10 py-4 bg-white text-black text-sm font-black rounded-full shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:bg-gray-200 transition-all duration-300 active:scale-95">
              DISCOVER NOW
            </button>
          </Link>
          <Link href="#join" className="w-full sm:w-auto">
            <button className="w-full sm:w-auto px-10 py-4 text-white text-sm font-bold rounded-full hover:text-blue-400 transition-all duration-300 active:scale-95">
              Create an Account →
            </button>
          </Link>
        </div>
      </section>

      {/* 💎 PRODUCT GRID SECTION */}
      <div id="collection" className="w-full relative z-10 pb-20 pt-10 md:pt-20 border-t border-white/5">
         <ProductGrid />
      </div>

      <style>{`
        @keyframes fadeInUp {
          0% { opacity: 0; transform: translateY(30px); filter: blur(5px); }
          100% { opacity: 1; transform: translateY(0); filter: blur(0px); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          opacity: 0;
        }
        .animation-delay-200 { animation-delay: 0.2s; }
        .animation-delay-400 { animation-delay: 0.4s; }
      `}</style>
      
    </div>
  );
}