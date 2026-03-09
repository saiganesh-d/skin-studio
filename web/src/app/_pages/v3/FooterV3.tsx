"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function FooterV3() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "0%"]);

  return (
    <footer 
      ref={containerRef}
      className="relative bg-[#1a1a1a] text-[#FAF9F6] pt-32 pb-12 px-6 lg:px-20 overflow-hidden"
    >
      <motion.div style={{ y }} className="max-w-[1600px] mx-auto flex flex-col h-full justify-between relative z-10">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-16 lg:gap-8 mb-32">
          
          <div className="lg:col-span-2">
            <h2 className="font-cinzel text-4xl lg:text-5xl leading-tight mb-8">
              A commitment to<br/>absolute refinement.
            </h2>
            <Link 
              href="/book"
              className="inline-flex items-center gap-4 group cursor-none font-outfit text-sm uppercase tracking-widest"
            >
              Initiate Consultation
              <div className="w-12 h-[1px] bg-[#FAF9F6] transform transition-transform duration-500 group-hover:scale-x-150 origin-left" />
            </Link>
          </div>

          <div>
             <span className="block font-outfit text-xs uppercase tracking-[0.3em] text-[#FAF9F6]/50 mb-6 border-l border-[#FAF9F6]/20 pl-4 py-1">Navigation</span>
             <ul className="flex flex-col gap-4 font-outfit text-sm font-light">
               <li><Link href="/" className="hover:opacity-60 transition-opacity cursor-none">The Architecture</Link></li>
               <li><Link href="/about" className="hover:opacity-60 transition-opacity cursor-none">The Architect</Link></li>
               <li><Link href="/services" className="hover:opacity-60 transition-opacity cursor-none">Modalities</Link></li>
               <li><Link href="/contact" className="hover:opacity-60 transition-opacity cursor-none">Concierge</Link></li>
             </ul>
          </div>

          <div>
             <span className="block font-outfit text-xs uppercase tracking-[0.3em] text-[#FAF9F6]/50 mb-6 border-l border-[#FAF9F6]/20 pl-4 py-1">Contact</span>
             <address className="not-italic flex flex-col gap-4 font-outfit text-sm font-light text-[#FAF9F6]/80">
               <p>MVP Colony, Sector 1<br/>Visakhapatnam, AP, India</p>
               <a href="mailto:concierge@skinstudio.com" className="hover:opacity-60 transition-opacity cursor-none text-[#FAF9F6]">concierge@skinstudio.com</a>
               <a href="tel:+919876543210" className="hover:opacity-60 transition-opacity cursor-none text-[#FAF9F6]">+91 98765 43210</a>
             </address>
          </div>

        </div>

        {/* Bottom Banner */}
        <div className="flex flex-col border-t border-[#FAF9F6]/10 pt-12">
          <h1 className="font-cinzel text-[15vw] leading-[0.75] tracking-tighter text-[#FAF9F6] opacity-90 text-center mb-12">
            SKIN STUDIO
          </h1>
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 font-outfit text-xs text-[#FAF9F6]/40 uppercase tracking-widest">
            <span>© {new Date().getFullYear()} Skin Studio. All rights reserved.</span>
            <div className="flex gap-6">
              <a href="#" className="hover:text-[#FAF9F6] transition-colors cursor-none">Privacy</a>
              <a href="#" className="hover:text-[#FAF9F6] transition-colors cursor-none">Terms</a>
            </div>
          </div>
        </div>

      </motion.div>

      {/* Background ambient gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-50 z-0 pointer-events-none" />
    </footer>
  );
}
