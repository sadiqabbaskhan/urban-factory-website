"use client";

import { useState, useRef, useEffect } from "react";

// Real lagne wale products + Sizes & Colors
const products = [
  { id: 1, name: "Urban Tech Jacket", price: "2,499", minOrder: "20 Pcs", tag: "NEW", sizes: ["M", "L", "XL"], colors: ["bg-zinc-800", "bg-blue-900"] },
  { id: 2, name: "Oversized Cargo Pants", price: "1,899", minOrder: "30 Pcs", sizes: ["S", "M", "L"], colors: ["bg-zinc-900", "bg-stone-700", "bg-green-900"] },
  { id: 3, name: "Premium Heavyweight Tee", price: "899", minOrder: "50 Pcs", tag: "BESTSELLER", sizes: ["S", "M", "L", "XL"], colors: ["bg-white", "bg-black"] },
  { id: 4, name: "Tactical Vest 2.0", price: "1,599", minOrder: "15 Pcs", sizes: ["M", "L"], colors: ["bg-zinc-800"] },
  { id: 5, name: "Cyberpunk Windbreaker", price: "3,199", minOrder: "10 Pcs", tag: "LIMITED", sizes: ["L", "XL"], colors: ["bg-blue-600", "bg-purple-900"] },
  { id: 6, name: "Minimalist Zip Hoodie", price: "1,299", minOrder: "40 Pcs", sizes: ["S", "M", "L"], colors: ["bg-stone-300", "bg-zinc-800"] },
];

function ProductCard({ product }: { product: any }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);

  // Screen size check karne ke liye (taaki mobile pe 3D disable ho jaye)
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // 3D Tilt aur Spotlight track karne ka logic (Sirf Desktop ke liye)
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || isMobile) return; // Mobile par hover math ignore karega
    
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Spotlight CSS variables set karna
    cardRef.current.style.setProperty("--mouse-x", `${x}px`);
    cardRef.current.style.setProperty("--mouse-y", `${y}px`);

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -12;
    const rotateY = ((x - centerX) / centerX) * 12;
    
    setTilt({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    if (isMobile) return;
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div className="w-full group" style={{ perspective: "1000px" }}>
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative overflow-hidden rounded-[2rem] bg-[#0a1220]/50 backdrop-blur-xl border border-white/5 p-4 transition-all duration-300 ease-out md:hover:border-white/20 md:hover:shadow-[0_20px_40px_rgba(0,0,0,0.6)]"
        style={{
          transform: isMobile ? "none" : `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transformStyle: isMobile ? "flat" : "preserve-3d",
        }}
      >
        
        {/* 🌟 The Spotlight Effect (Sirf Desktop Par Dikhega) */}
        {!isMobile && (
          <div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
               style={{
                 background: `radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(255,255,255,0.06), transparent 40%)`
               }}
          />
        )}

        {/* Top Tag (Jaise 'NEW' ya 'BESTSELLER') */}
        {product.tag && (
          <div 
            className="absolute top-6 left-6 z-20 px-3 md:px-4 py-1.5 bg-white/90 text-black text-[10px] font-black tracking-widest rounded-full shadow-xl"
            style={{ transform: isMobile ? "none" : "translateZ(30px)" }} 
          >
            {product.tag}
          </div>
        )}

        {/* Image Placeholder */}
        <div 
          className="relative h-60 md:h-72 w-full rounded-2xl mb-5 md:mb-6 overflow-hidden flex items-center justify-center border border-white/5"
          style={{ transform: isMobile ? "none" : "translateZ(20px)" }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-transparent to-white/5 animate-pulse duration-[3000ms]"></div>
          
          <span className="text-white/20 font-black tracking-[0.3em] md:group-hover:scale-110 md:group-hover:text-white/40 transition-all duration-500">
            {product.name.split(' ')[0].toUpperCase()}
          </span>

          {/* Sizes & Colors Panel: Mobile pe hamesha visible, PC pe hover par aayega */}
          <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4 translate-y-0 opacity-100 md:translate-y-full md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 transition-all duration-300 bg-gradient-to-t from-[#0a1220] via-[#0a1220]/90 to-transparent flex flex-col gap-2 md:gap-3">
            
            {/* Size Badges */}
            <div className="flex justify-center gap-1.5 md:gap-2">
              {product.sizes.map((size: string) => (
                <span key={size} className="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center text-[10px] md:text-xs font-bold text-white bg-white/10 rounded-full border border-white/20 hover:bg-white hover:text-black cursor-pointer transition-colors">
                  {size}
                </span>
              ))}
            </div>

            {/* Color Dots */}
            <div className="flex justify-center gap-1.5 md:gap-2 pb-1">
              {product.colors.map((color: string, i: number) => (
                <span key={i} className={`w-2.5 h-2.5 md:w-3 md:h-3 rounded-full border border-white/30 shadow-lg ${color}`}></span>
              ))}
            </div>
            
          </div>
        </div>
        
        {/* Product Details */}
        <div style={{ transform: isMobile ? "none" : "translateZ(40px)" }} className="relative z-10 px-1 md:px-2 pb-1 md:pb-2">
          <h3 className="text-white text-base md:text-lg font-bold mb-1 line-clamp-1">{product.name}</h3>
          
          <div className="flex items-center gap-2 md:gap-3 mb-4 md:mb-5">
            <span className="px-2 py-1 bg-blue-500/10 text-blue-400 text-[9px] md:text-[10px] font-bold tracking-widest rounded-md border border-blue-500/20">
              MIN: {product.minOrder}
            </span>
          </div>
          
          <div className="flex justify-between items-center mt-2">
            <div className="flex flex-col">
              <span className="text-gray-500 text-[9px] md:text-[10px] font-bold tracking-wider">WHSLE PRICE</span>
              <span className="text-white font-black text-xl md:text-2xl flex items-start gap-1">
                <span className="text-blue-500 text-xs md:text-sm mt-1">₹</span>{product.price}
              </span>
            </div>
            
            <button className="px-5 py-2.5 md:px-6 md:py-3 bg-white text-black text-[10px] md:text-xs font-black tracking-widest rounded-full md:hover:bg-blue-500 md:hover:text-white hover:shadow-[0_0_30px_rgba(59,130,246,0.6)] transition-all duration-300 active:scale-95">
              ADD +
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProductGrid() {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 md:mb-12 border-b border-white/10 pb-4 md:pb-6 gap-4">
        <div>
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tighter mb-1 md:mb-2">FACTORY DIRECT.</h2>
          <p className="text-gray-400 text-xs md:text-base font-medium">Premium wholesale clothing engineered for maximum margins.</p>
        </div>
        
        <button className="text-[10px] md:text-xs font-bold tracking-widest text-white/60 hover:text-white border-b border-white/30 hover:border-white transition-colors pb-1 mt-2 md:mt-0">
          VIEW ALL PRODUCTS &rarr;
        </button>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}