"use client"

import { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function ServicesPageV3() {
  const [mounted, setMounted] = useState(false);
  const targetRef = useRef<HTMLDivElement>(null);

  // Scroll Hijacking Logic
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  // Increased scroll distance to ensure the final gallery slide fully enters the viewport
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-85%"]);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const services = [
    {
      title: "Clarity & Tone",
      desc: "Advanced melasma correction and severe pigmentation reversal using precision Q-Switched layers and tailored chemical cocktails.",
      num: "01",
      img: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=2070&auto=format&fit=crop"
    },
    {
      title: "Cellular Renewal",
      desc: "Acne scar resurfacing and textural refinement utilizing micro-needling RF explicitly focused on deep collagen genesis.",
      num: "02",
      img: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=2070&auto=format&fit=crop"
    },
    {
      title: " Follicular Restoration",
      desc: "Autologous active growth factor therapy targeting severe alopecia and thinning. We preserve and multiply your natural density.",
      num: "03",
      img: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?q=80&w=2069&auto=format&fit=crop"
    },
    {
      title: "Laser Precision",
      desc: "Permanent follicular reduction using triple-wavelength sweeping technology for absolute comfort and pristine outcomes.",
      num: "04",
      img: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=2070&auto=format&fit=crop"
    }
  ];

  return (
    <div className="bg-[#FAF9F6] text-[#1a1a1a] selection:bg-[#1a1a1a] selection:text-[#FAF9F6]">
      
      {/* Intro Header */}
      <section className="h-[70vh] flex flex-col justify-end px-6 lg:px-20 pb-20">
        <motion.span 
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ duration: 1 }}
           className="font-outfit text-[10px] uppercase tracking-[0.4em] text-[#1a1a1a]/50 mb-8 block"
        >
          Curated Treatments
        </motion.span>
        <div className="overflow-hidden">
          <motion.h1 
            initial={{ y: "100%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-cinzel text-5xl md:text-7xl lg:text-[7rem] leading-[0.9] tracking-tighter max-w-5xl"
          >
            THE ART OF <br/> REFINEMENT
          </motion.h1>
        </div>
      </section>

      {/* Horizontal Scroll Section */}
      <section ref={targetRef} className="relative h-[300vh] bg-[#1a1a1a]">
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          <motion.div style={{ x }} className="flex gap-10 md:gap-20 px-10 md:px-20 lg:px-40 py-20 w-max">
            
            {/* Introductory Sticky Slide */}
            <div className="w-[85vw] md:w-[40vw] min-w-[300px] max-w-[500px] flex flex-col justify-center text-[#FAF9F6] shrink-0">
               <h2 className="font-cinzel text-4xl mb-8">Our Modalities</h2>
               <p className="font-outfit font-light text-white/50 leading-relaxed text-sm">
                 We do not offer menus. We offer architectural blueprints for your skin. Each patient receives a completely bespoke protocol drawn from our four pillars of clinical intervention. Scroll to examine the gallery.
               </p>
            </div>

            {/* Gallery Slides */}
            {services.map((item, idx) => (
              <div key={idx} className="group relative w-[85vw] md:w-[60vw] min-w-[320px] md:min-w-[400px] max-w-[800px] h-[60vh] md:h-[70vh] shrink-0 cursor-none flex flex-col overflow-hidden">
                <div className="flex justify-between items-end mb-6 z-10 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-4">
                  <h3 className="font-cinzel text-3xl md:text-5xl text-[#FAF9F6]">{item.title}</h3>
                  <span className="font-outfit text-sm text-[#FAF9F6]/30">{item.num}</span>
                </div>
                
                <div className="relative w-full flex-grow overflow-hidden bg-[#2a2a2a]">
                  <img 
                    src={item.img} 
                    alt={item.title}
                    className="absolute inset-0 w-full h-full object-cover filter grayscale contrast-[1.2] transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#1a1a1a]/20 group-hover:bg-transparent transition-colors duration-700" />
                </div>

                <div className="mt-6 overflow-hidden z-10">
                  <p className="font-outfit text-sm max-w-sm text-[#FAF9F6]/60 leading-relaxed transform translate-y-[20px] opacity-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100 delay-100">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
            
          </motion.div>
        </div>
      </section>

      {/* Outro Spacer */}
      <section className="h-[50vh] flex items-center justify-center bg-[#FAF9F6]">
         <div className="w-[1px] h-32 bg-[#1a1a1a]/20" />
      </section>
    </div>
  );
}
