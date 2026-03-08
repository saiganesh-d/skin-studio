import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { path: "/", label: "Home" },
  { path: "/about", label: "About" },
  { path: "/services", label: "Services" },
  { path: "/book", label: "Book Appointment" },
  { path: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav
      data-testid="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#FAF9F6]/95 backdrop-blur-md shadow-[0_1px_0_#E2E0D9]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" data-testid="navbar-logo" className="flex flex-col">
            <span className="font-accent text-2xl md:text-3xl text-[#2D4A3E] tracking-wide leading-tight">
              Skin Studio
            </span>
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#5C6B5F] font-sans">
              by Dr. Kathyayani
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                data-testid={`nav-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                className={`text-xs uppercase tracking-[0.2em] font-sans transition-colors duration-300 ${
                  location.pathname === link.path
                    ? "text-[#D4A373]"
                    : "text-[#2C3E30] hover:text-[#D4A373]"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="tel:+919999999999"
              data-testid="nav-phone"
              className="flex items-center gap-2 bg-[#2D4A3E] text-[#F5F5F0] px-6 py-3 text-xs uppercase tracking-widest font-sans hover:bg-[#1A2F26] transition-all duration-500"
            >
              <Phone className="w-3.5 h-3.5" />
              Call Now
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            data-testid="navbar-mobile-toggle"
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-[#2C3E30] p-2"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-[#FAF9F6] border-t border-[#E2E0D9]"
          >
            <div className="px-6 py-8 space-y-6">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  data-testid={`mobile-nav-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                  className={`block text-sm uppercase tracking-[0.2em] font-sans ${
                    location.pathname === link.path
                      ? "text-[#D4A373]"
                      : "text-[#2C3E30]"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href="tel:+919999999999"
                className="inline-flex items-center gap-2 bg-[#2D4A3E] text-[#F5F5F0] px-6 py-3 text-xs uppercase tracking-widest font-sans"
              >
                <Phone className="w-3.5 h-3.5" />
                Call Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
