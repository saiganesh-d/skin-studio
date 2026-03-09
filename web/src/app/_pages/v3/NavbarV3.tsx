"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

export default function NavbarV3() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "The Architecture", path: "/" },
    { name: "The Architect", path: "/about" },
    { name: "Modalities", path: "/services" },
    { name: "Consult", path: "/book" },
    { name: "Concierge", path: "/contact" },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-[90] transition-colors duration-500 ${
          scrolled ? "bg-white/80 backdrop-blur-xl border-b border-[#1a1a1a]/10" : "bg-transparent"
        }`}
      >
        <div className="max-w-[1600px] mx-auto px-6 lg:px-20 h-24 flex items-center justify-between pointer-events-auto">
          
          <Link href="/" className="cursor-none group">
            <h1 className="font-cinzel text-2xl tracking-widest text-[#1a1a1a]">
              SKIN STUDIO
            </h1>
            <div className="w-0 h-[1px] bg-[#1a1a1a] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-full" />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-12">
            {navLinks.map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={link.name}
                  href={link.path}
                  className="relative group py-2 cursor-none"
                >
                  <span className={`font-outfit text-xs uppercase tracking-widest transition-colors duration-300 ${isActive ? 'text-[#1a1a1a]' : 'text-[#1a1a1a]/50 group-hover:text-[#1a1a1a]'}`}>
                    {link.name}
                  </span>
                  <div className={`absolute bottom-0 left-0 h-[1px] bg-[#1a1a1a] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`} />
                </Link>
              );
            })}
          </div>

          {/* Mobile Menu Trigger */}
          <button 
            className="lg:hidden text-[#1a1a1a] p-2 focus:outline-none cursor-none"
            onClick={() => setMenuOpen(true)}
          >
            <div className="flex flex-col gap-1.5 items-end">
               <div className="w-8 h-[1px] bg-[#1a1a1a]" />
               <div className="w-6 h-[1px] bg-[#1a1a1a]" />
            </div>
          </button>
        </div>
      </motion.nav>

      {/* Full Screen Mobile Menu Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" }}
            animate={{ opacity: 1, clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
            exit={{ opacity: 0, clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)" }}
            transition={{ duration: 0.8, ease: [0.77, 0, 0.175, 1] }}
            className="fixed inset-0 z-[100] bg-[#FAF9F6] flex flex-col justify-center px-12"
          >
            <button 
              className="absolute top-8 right-8 text-sm uppercase tracking-widest font-outfit text-[#1a1a1a]/50 hover:text-[#1a1a1a] transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              Close
            </button>
            <div className="flex flex-col gap-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + (i * 0.1) }}
                >
                  <Link
                    href={link.path}
                    onClick={() => setMenuOpen(false)}
                    className="font-cinzel text-5xl text-[#1a1a1a] hover:opacity-50 transition-opacity block"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
