"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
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
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Contact", path: "/contact" },
  ];

  const isActive = (path) => pathname === path;

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? "bg-background/80 backdrop-blur-md border-b border-white/10 shadow-lg" : "bg-transparent py-2"
    }`}>
      <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 z-50">
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center -rotate-12 group hover:rotate-0 transition-transform duration-500">
            <span className="text-primary font-serif font-bold text-xl italic drop-shadow-[0_0_10px_rgba(212,175,55,0.5)]">S</span>
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-xl font-bold tracking-wider relative group uppercase">
              <span className="bg-gradient-to-r from-primary via-white to-primary/80 bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
                Skin Studio
              </span>
            </span>
            <span className="text-[10px] tracking-[0.2em] text-white/50 font-light -mt-1 uppercase">Aesthetic & Dermatology</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1 bg-white/5 border border-white/10 rounded-full px-2 py-1.5 backdrop-blur-md">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.path}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                isActive(link.path) 
                  ? "bg-primary text-secondary shadow-[0_0_15px_rgba(212,175,55,0.3)]" 
                  : "text-white/80 hover:text-white hover:bg-white/10"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center">
          <Link href="/book">
            <Button className="rounded-full bg-primary hover:bg-primary/90 text-secondary border-none group relative overflow-hidden transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.2)] hover:shadow-[0_0_25px_rgba(212,175,55,0.4)]">
              <span className="relative z-10 flex items-center gap-1 font-semibold tracking-wide">
                Book Consultation
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-white/20 translate-y-[100%] group-hover:translate-y-[0%] transition-transform duration-300 ease-out"></div>
            </Button>
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden relative z-50 p-2 text-white/80 hover:text-white transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      <div 
        className={`fixed inset-0 bg-background/95 backdrop-blur-lg z-40 transition-all duration-500 md:hidden flex flex-col items-center justify-center ${
          isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col items-center gap-8 w-full px-6 text-center">
          {navLinks.map((link, i) => (
            <div 
              key={link.name}
              className="w-full relative overflow-hidden group"
              style={{
                transitionDelay: `${i * 50}ms`,
                transform: isMobileMenuOpen ? "translateY(0)" : "translateY(20px)",
                opacity: isMobileMenuOpen ? 1 : 0,
                transition: "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)"
              }}
            >
              <Link
                href={link.path}
                className={`block text-3xl font-serif tracking-widest transition-all duration-300 py-2 ${
                  isActive(link.path) 
                    ? "text-primary" 
                    : "text-white/70 hover:text-white"
                }`}
              >
                {link.name}
              </Link>
            </div>
          ))}
          
          <div
            className="w-full pt-8 mt-4 border-t border-white/10"
            style={{
              transitionDelay: "250ms",
              transform: isMobileMenuOpen ? "translateY(0)" : "translateY(20px)",
              opacity: isMobileMenuOpen ? 1 : 0,
              transition: "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)"
            }}
          >
            <Link href="/book" className="w-full block">
              <Button className="w-full py-6 text-lg rounded-full bg-primary hover:bg-primary/90 text-secondary border-none group relative overflow-hidden shadow-[0_0_20px_rgba(212,175,55,0.2)]">
                <span className="relative z-10 flex items-center justify-center gap-2 font-semibold tracking-wide">
                  Book Consultation
                  <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-white/20 translate-y-[100%] group-hover:translate-y-[0%] transition-transform duration-300 ease-out"></div>
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
