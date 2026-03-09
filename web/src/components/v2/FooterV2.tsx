"use client";

import Link from "next/link";
import { Instagram, MapPin, Clock, Phone, Mail, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

export default function FooterV2() {
  return (
    <footer className="bg-[#050505] text-white/80 border-t border-white/5 font-outfit relative overflow-hidden">
      
      {/* Absolute faint background texture/gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[#D4A373]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
        <div className="py-24 md:py-32 grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-8">
          
          {/* Brand - 4 Cols */}
          <div className="md:col-span-4 lg:col-span-5">
            <h3 className="font-cinzel text-3xl tracking-widest uppercase text-white mb-6">Skin Studio</h3>
            <p className="text-sm text-white/50 leading-loose max-w-sm mb-10 font-light">
              Visakhapatnam's definitive destination for advanced skin, hair, and aesthetic artistry. Uncompromising standards, exceptionally tailored for you.
            </p>
            <a
              href="https://www.instagram.com/skinstudio.india/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 text-[#D4A373] text-[10px] uppercase tracking-[0.3em]"
            >
              <span>Follow Journey</span>
              <span className="w-8 h-[1px] bg-[#D4A373]/30 group-hover:bg-[#D4A373] group-hover:w-12 transition-all duration-500" />
              <Instagram className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Nav Links - 2 Cols */}
          <div className="md:col-span-3 lg:col-span-2">
            <h4 className="font-cinzel text-sm uppercase tracking-[0.3em] text-white mb-8">Navigation</h4>
            <div className="space-y-4">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "The Doctor" },
                { href: "/services", label: "Treatments" },
                { href: "/book", label: "Consultation" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block text-sm text-white/50 hover:text-white transition-colors duration-300 w-fit"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Connect - 5 Cols */}
          <div className="md:col-span-5 lg:col-span-5 flex flex-col md:items-end md:text-right">
             <h4 className="font-cinzel text-sm uppercase tracking-[0.3em] text-white mb-8">Connect With Us</h4>
             
             <div className="space-y-6 flex flex-col md:items-end">
               <div className="max-w-xs">
                 <p className="text-sm text-white/50 leading-relaxed">
                   Girijan Bhavan, MVP Double Rd,<br/>
                   MVP Colony, Visakhapatnam,<br/> AP 530017
                 </p>
               </div>
               
               <div className="pt-2">
                 <a href="tel:+919999999999" className="block text-2xl font-cinzel text-white hover:text-[#D4A373] transition-colors duration-300">
                    +91 99999 99999
                 </a>
                 <a href="mailto:info@skinstudio.in" className="block text-sm text-white/50 hover:text-white mt-2 transition-colors duration-300">
                    info@skinstudio.in
                 </a>
               </div>
             </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 py-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] uppercase tracking-[0.2em] text-white/30">
            &copy; {new Date().getFullYear()} Skin Studio.
          </p>
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4A373]/50">
            APMC Reg • Board Certified
          </p>
        </div>
      </div>
    </footer>
  );
}
