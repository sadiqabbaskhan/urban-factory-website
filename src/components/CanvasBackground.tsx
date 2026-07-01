"use client";

import { useEffect, useRef } from "react";

export default function CanvasBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let time = 0;

    const handleResize = () => {
      // Mobile Retina/High-DPI Display Fix
      const dpr = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;
      
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
    };

    handleResize(); // First load setup
    window.addEventListener("resize", handleResize);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      time += 0.003;
      
      const lines = 6;
      const isMobile = width < 768; // Mobile detect

      for (let i = 0; i < lines; i++) {
        ctx.beginPath();
        // Mobile par lines thodi moti dikhengi taaki gayab na hon
        ctx.lineWidth = isMobile ? 3.5 : 2; 
        
        const gradient = ctx.createLinearGradient(0, 0, width, 0);
        gradient.addColorStop(0, "rgba(59, 130, 246, 0)");
        gradient.addColorStop(0.5, `rgba(200, 230, 255, ${0.4 + (i * 0.15)})`);
        gradient.addColorStop(1, "rgba(255, 255, 255, 0)");
        
        ctx.strokeStyle = gradient;

        for (let x = 0; x < width; x += 5) {
          // Mobile ke liye curves thode adjust kiye hain taaki lambi screen par ache lagein
          const wave1 = isMobile ? 0.006 : 0.003;
          const waveHeight = isMobile ? 4 : 3;

          const y = 
            height / 2 + 
            Math.sin(x * wave1 + time + i) * (height / waveHeight) +
            Math.cos(x * 0.005 - time * 0.8 + i * 0.5) * (height / 5);
          
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      requestAnimationFrame(draw);
    };

    draw();

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 z-[-1] opacity-100 pointer-events-none"
      style={{ width: "100%", height: "100%" }} // Important for Retina scaling
    />
  );
}