import Link from "next/link";
import { Instagram, MapPin, Clock, Phone, Mail, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer data-testid="footer" className="bg-[#2D4A3E] text-[#F5F5F0]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Main Footer */}
        <div className="py-20 md:py-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <h3 className="font-accent text-3xl tracking-wide mb-4">Skin Studio</h3>
            <p className="text-sm text-[#F5F5F0]/60 leading-relaxed font-sans mb-6">
              Best Skin, Hair & Cosmetology Centre in Visakhapatnam. Where science meets beauty.
            </p>
            <a
              href="https://www.instagram.com/skinstudio.india/"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="footer-instagram"
              className="inline-flex items-center gap-2 text-[#D4A373] text-xs uppercase tracking-[0.2em] font-sans hover:text-[#F5F5F0] transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-4 h-4" />
              Follow on Instagram
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-sans text-[#D4A373] mb-6">Quick Links</h4>
            <div className="space-y-3">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Dr. Kathyayani" },
                { href: "/services", label: "Our Services" },
                { href: "/book", label: "Book Appointment" },
                { href: "/contact", label: "Contact Us" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block text-sm text-[#F5F5F0]/70 hover:text-[#F5F5F0] transition-colors font-sans"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-sans text-[#D4A373] mb-6">Services</h4>
            <div className="space-y-3">
              {["Skin Rejuvenation", "Hair Transplant", "Acne Treatment", "Chemical Peels", "PRP Therapy", "Anti-Aging"].map((s) => (
                <Link
                  key={s}
                  href="/services"
                  className="block text-sm text-[#F5F5F0]/70 hover:text-[#F5F5F0] transition-colors font-sans"
                >
                  {s}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-sans text-[#D4A373] mb-6">Visit Us</h4>
            <div className="space-y-4">
              <div className="flex gap-3">
                <MapPin className="w-4 h-4 text-[#D4A373] mt-1 shrink-0" />
                <p className="text-sm text-[#F5F5F0]/70 font-sans leading-relaxed">
                  Girijan Bhavan, MVP Double Rd, MVP Colony, Visakhapatnam, AP 530017
                </p>
              </div>
              <div className="flex gap-3 items-center">
                <Clock className="w-4 h-4 text-[#D4A373] shrink-0" />
                <p className="text-sm text-[#F5F5F0]/70 font-sans">
                  Mon–Sun: 9:30 AM – 9:00 PM
                </p>
              </div>
              <div className="flex gap-3 items-center">
                <Phone className="w-4 h-4 text-[#D4A373] shrink-0" />
                <a href="tel:+919999999999" className="text-sm text-[#F5F5F0]/70 hover:text-[#F5F5F0] font-sans">
                  +91 99999 99999
                </a>
              </div>
              <div className="flex gap-3 items-center">
                <Mail className="w-4 h-4 text-[#D4A373] shrink-0" />
                <a href="mailto:info@skinstudio.in" className="text-sm text-[#F5F5F0]/70 hover:text-[#F5F5F0] font-sans">
                  info@skinstudio.in
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#F5F5F0]/10 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-[#F5F5F0]/40 font-sans">
            &copy; {new Date().getFullYear()} Skin Studio by Dr. Kathyayani. All rights reserved.
          </p>
          <p className="text-xs text-[#F5F5F0]/40 font-sans">
            APMC/FMR/82548 — Andhra Pradesh Medical Council
          </p>
        </div>
      </div>
    </footer>
  );
}
