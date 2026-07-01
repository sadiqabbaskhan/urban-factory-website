"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Jab mobile menu khule, toh peeche ka page scroll na ho
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isMobileMenuOpen]);

  return (
    <>
      <div className={`fixed left-0 right-0 mx-auto z-[100] flex items-center justify-center transition-all duration-700 ease-in-out ${
        isScrolled ? "top-3 w-[90%] md:w-[85%] max-w-4xl" : "top-4 md:top-5 w-[95%] max-w-5xl"
      }`}>
        
        {/* Animation Style for Drawing Circle */}
        <style>{`
          .draw-circle {
            stroke-dasharray: 100;
            stroke-dashoffset: 101;
            opacity: 0;
            transition: stroke-dashoffset 0.6s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.2s ease-in-out;
          }
          .group-logo:hover .draw-circle {
            stroke-dashoffset: 0;
            opacity: 1;
          }
        `}</style>

        {/* 1. External Logo Circle - SCROLL HONE PAR GAYAB (Foldable ke liye thoda aur chota kiya narrow screen pe) */}
        <Link href="/" className={`group-logo relative z-10 flex-shrink-0 flex items-center justify-center cursor-pointer transition-all duration-700 ease-in-out ${
          isScrolled ? "w-0 h-0 mr-0 opacity-0 scale-0 overflow-hidden" : "w-8 h-8 mr-2 sm:w-10 sm:h-10 sm:mr-3 md:w-14 md:h-14 md:mr-6 opacity-100 scale-100"
        }`}>
          
          <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[calc(100%+6px)] h-[calc(100%+6px)] -rotate-90 pointer-events-none" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="49" fill="none" stroke="rgba(255, 255, 255, 0.8)" strokeWidth="1.5" pathLength="100" className="draw-circle" />
          </svg>

          <div className="relative bg-white rounded-full flex items-center justify-center shadow-lg w-full h-full transition-all duration-700">
            <div className="relative transition-all duration-700 flex items-center justify-center translate-x-[1px] md:translate-x-[2px] w-5 h-5 sm:w-6 sm:h-6 md:w-12 md:h-12">
              <Image src="/logo.png" alt="Urban Factory Logo" fill className="object-contain" priority />
            </div>
          </div>
        </Link>

        {/* 2. Glass Navbar Box (Foldable ke liye padding adjust ki hai) */}
        <nav className={`flex-1 flex items-center justify-between rounded-full 
                        bg-white/[0.02] backdrop-blur-2xl border border-white/10 
                        shadow-[0_4px_30px_rgba(0,0,0,0.1)] 
                        transition-all duration-700 ease-in-out 
                        hover:bg-white/[0.05] hover:border-white/20 ${
                          isScrolled ? "h-11 px-3 sm:px-4 md:px-6" : "h-12 md:h-14 px-3 sm:px-5 md:px-8"
                        }`}>
          
          {/* Left Side: Brand Text (Foldable pe overlap na ho isliye whitespace-nowrap and flex-shrink-0) */}
          <Link href="/" className="flex items-center overflow-hidden transition-all duration-700 ease-in-out">
            <h1 className={`font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 whitespace-nowrap flex-shrink-0 transition-all duration-300 hover:from-white hover:to-white ${
              isScrolled ? "text-[10px] sm:text-xs md:text-base" : "text-[11px] sm:text-sm md:text-lg"
            }`}>
              URBAN FACTORY
            </h1>
          </Link>

          {/* Center Links (Sirk Desktop Par Dikhenge - same as your code) */}
          <div className={`hidden md:flex items-center transition-all duration-700 ease-in-out ${
            isScrolled ? "gap-6 text-xs text-gray-500" : "gap-8 text-sm font-medium text-gray-400"
          }`}>
            {['Products', 'Collections', 'About Us'].map((item) => (
              <Link key={item} href="#" className="relative hover:text-white transition-all duration-300 hover:-translate-y-0.5 group">
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </div>

          {/* Right Side Actions (Foldable ke hisaab se gap kam kiya) */}
          <div className={`flex items-center flex-shrink-0 transition-all duration-700 ease-in-out ${
            isScrolled ? "gap-2 sm:gap-3 md:gap-4" : "gap-3 sm:gap-4 md:gap-6"
          }`}>
            
            {/* Cart - Mobile/Foldable par nowrap rahega taaki toote na */}
            <Link href="#" className={`font-medium text-gray-400 hover:text-white transition-colors duration-300 whitespace-nowrap flex-shrink-0 ${
              isScrolled ? "text-[10px] md:text-xs" : "text-[11px] sm:text-xs md:text-sm"
            }`}>
              Cart (0)
            </Link>
            
            {/* Login & Signup Buttons (Sirf Desktop Par - same as your code) */}
            <div className="hidden md:flex items-center gap-6">
              <Link href="#" className={`font-medium text-gray-400 hover:text-white transition-colors duration-300 ${
                isScrolled ? "text-xs" : "text-sm"
              }`}>
                Log in
              </Link>
              <Link href="#">
                <button className={`font-bold text-white bg-blue-600 rounded-full 
                                   hover:bg-blue-500 hover:shadow-[0_0_20px_rgba(59,130,246,0.6)] 
                                   transition-all duration-300 transform hover:scale-105 active:scale-95 ${
                                     isScrolled ? "px-4 py-1.5 text-xs" : "px-6 py-2 text-sm"
                                   }`}>
                  Sign up
                </button>
              </Link>
            </div>

            {/* Mobile Hamburger Menu Icon (Sirf Mobile Par - same as your code) */}
            <button 
              className="md:hidden flex flex-col justify-between w-[18px] h-[14px] cursor-pointer z-[110]"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <span className={`w-full h-[2px] bg-white rounded-full transition-all duration-300 origin-left ${isMobileMenuOpen ? "rotate-45 translate-x-[2px] -translate-y-[1px]" : ""}`}></span>
              <span className={`w-full h-[2px] bg-white rounded-full transition-all duration-300 ${isMobileMenuOpen ? "opacity-0" : ""}`}></span>
              <span className={`w-full h-[2px] bg-white rounded-full transition-all duration-300 origin-left ${isMobileMenuOpen ? "-rotate-45 translate-x-[2px] translate-y-[1px]" : ""}`}></span>
            </button>

          </div>
        </nav>
      </div>

      {/* 📱 Full-Screen Mobile Menu Overlay (Same as your code) */}
      <div className={`fixed inset-0 z-[90] bg-[#0a1220]/95 backdrop-blur-2xl flex flex-col items-center justify-center transition-all duration-500 md:hidden ${
        isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}>
        <div className={`flex flex-col items-center gap-8 text-2xl font-black tracking-widest text-white transition-all duration-500 delay-100 ${
          isMobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
        }`}>
          {['PRODUCTS', 'COLLECTIONS', 'ABOUT US'].map((item) => (
            <Link key={item} href="#" className="hover:text-blue-400 transition-colors" onClick={() => setIsMobileMenuOpen(false)}>
              {item}
            </Link>
          ))}
          
          <div className="w-12 h-px bg-white/20 my-2"></div>
          
          <Link href="#" className="text-lg font-medium text-gray-400 hover:text-white transition-colors" onClick={() => setIsMobileMenuOpen(false)}>
            Log in to Portal
          </Link>
          <Link href="#" onClick={() => setIsMobileMenuOpen(false)}>
            <button className="px-10 py-4 font-bold text-white text-sm tracking-widest bg-blue-600 rounded-full shadow-[0_0_30px_rgba(59,130,246,0.4)] active:scale-95 transition-transform">
              CREATE ACCOUNT
            </button>
          </Link>
        </div>
      </div>
    </>
  );
}