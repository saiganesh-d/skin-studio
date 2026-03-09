"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function NavbarV2() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "The Doctor", path: "/about" },
    { name: "Treatments", path: "/services" },
    { name: "Consultation", path: "/contact" },
  ];

  const isActive = (path: string) => pathname === path;

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 font-sans ${
      isScrolled ? "bg-black/80 backdrop-blur-xl border-b border-white/5 py-4" : "bg-transparent py-6"
    }`}>
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        
        {/* V2 Logo - Minimalist Luxury */}
        <Link href="/" className="flex items-center gap-4 z-50 group">
          <div className="w-8 h-8 flex items-center justify-center border border-[#D4A373]/30 rounded-full group-hover:border-[#D4A373] transition-colors duration-500">
            <span className="text-[#D4A373] font-cinzel text-xl">S</span>
          </div>
          <div className="flex flex-col">
            <span className="font-cinzel text-lg tracking-[0.2em] text-white uppercase group-hover:text-[#D4A373] transition-colors duration-500">
              Skin Studio
            </span>
          </div>
        </Link>

        {/* Desktop Nav - Extra spaced out, smaller font, very elegant */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.path}
              className="relative group"
            >
              <span className={`text-[11px] uppercase tracking-[0.25em] transition-colors duration-500 ${
                isActive(link.path) ? "text-[#D4A373]" : "text-white/60 hover:text-white"
              }`}>
                {link.name}
              </span>
              {isActive(link.path) && (
                <motion.div 
                  layoutId="navbar-indicator"
                  className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#D4A373] rounded-full"
                />
              )}
            </Link>
          ))}
        </div>

        {/* Desktop Book CTA - Subtle underline animation instead of heavy pill button */}
        <div className="hidden md:block">
          <Link href="/book" className="group flex items-center gap-3">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#D4A373] relative overflow-hidden pb-1">
              Book Appointment
              <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#D4A373] -translate-x-[101%] group-hover:translate-x-0 transition-transform duration-500 ease-out" />
            </span>
            <ChevronRight className="w-3 h-3 text-[#D4A373] group-hover:translate-x-1 transition-transform duration-500" />
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden relative z-50 text-white p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="h-6 w-6 font-light" /> : <Menu className="h-6 w-6 font-light" />}
        </button>
      </div>

      {/* Mobile Nav Overlay - Deep space black */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 bg-[#0A0A0A] z-40 flex flex-col items-center justify-center p-6"
          >
            <div className="flex flex-col items-center gap-10 w-full text-center">
              {navLinks.map((link, i) => (
                <motion.div 
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 + 0.1, duration: 0.5 }}
                >
                  <Link
                    href={link.path}
                    className={`block font-cinzel text-3xl tracking-widest ${
                      isActive(link.path) ? "text-[#D4A373]" : "text-white/70"
                    }`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="w-full max-w-xs pt-12 border-t border-white/5 mt-4"
              >
                <Link href="/book" className="w-full flex items-center justify-center gap-3 py-4 border border-[#D4A373]/30 rounded-full text-[#D4A373] uppercase tracking-[0.2em] text-xs">
                  Book Appointment
                  <ChevronRight className="w-3 h-3" />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
