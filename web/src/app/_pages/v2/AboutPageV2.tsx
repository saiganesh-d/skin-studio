"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronRight } from "lucide-react";

export default function AboutPageV2() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  const revealUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } }
  };

  return (
    <main ref={containerRef} className="bg-[#050505] min-h-screen text-white/90 font-outfit">
      
      {/* V2 Hero for About Page - Minimalist Typography focus */}
      <section className="pt-40 pb-20 md:pt-56 md:pb-32 px-6 md:px-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#D4A373]/10 rounded-full blur-[150px] pointer-events-none translate-x-1/2 -translate-y-1/2" />
        
        <div className="max-w-[1400px] mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <span className="text-[10px] uppercase tracking-[0.4em] text-[#D4A373] mb-8 block font-light">
              Medical Director
            </span>
            <h1 className="font-cinzel text-5xl md:text-7xl lg:text-8xl tracking-widest leading-[1.1] text-white">
              DR. KATHYAYANI
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Main Profile Story */}
      <section className="py-20 md:py-32 px-6 md:px-12 border-t border-white/5">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid lg:grid-cols-12 gap-16 lg:gap-24">
            
            {/* Left: Sticky Image Parallax */}
            <div className="lg:col-span-5 relative h-fit">
              <div className="sticky top-32">
                <div className="relative aspect-[3/4] overflow-hidden border border-white/10 p-2">
                  <motion.div style={{ y: imgY }} className="w-full h-[120%] -top-[10%] relative">
                    <img 
                      src="/dr-kathyayani.png" 
                      alt="Dr. Kathyayani A"
                      className="w-full h-full object-cover object-top grayscale hover:grayscale-0 transition-all duration-1000"
                    />
                  </motion.div>
                </div>
                
                {/* Credentials Badge */}
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, duration: 1 }}
                  className="absolute -bottom-8 -right-8 md:-right-12 bg-[#D4A373] text-[#050505] p-6 lg:p-8 flex flex-col items-center justify-center font-cinzel w-32 h-32 lg:w-40 lg:h-40 rounded-full"
                >
                  <span className="text-3xl lg:text-4xl mb-1">14</span>
                  <span className="text-[8px] lg:text-[10px] uppercase tracking-[0.2em] text-center leading-tight">Years<br/>Excellence</span>
                </motion.div>
              </div>
            </div>

            {/* Right: Content Narrative */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              
              <motion.div variants={revealUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <h2 className="font-cinzel text-2xl md:text-4xl leading-relaxed text-white mb-12 max-w-2xl">
                  "My philosophy is rooted in the preservation of individual identity. We do not alter; we restore, refine, and elevate."
                </h2>
              </motion.div>

              <div className="space-y-10 text-white/50 text-sm md:text-base font-light leading-loose max-w-2xl">
                <motion.p variants={revealUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                  Dr. Kathyayani A is an acclaimed dermatologist based in MVP Colony, Visakhapatnam, with over 14 years of profound clinical experience in dermatology, cosmetology, and trichology. She is the founder and Medical Director of <span className="text-white">Skin Studio</span> — an avant-garde clinic dedicated to delivering world-class aesthetic treatments.
                </motion.p>
                
                <motion.p variants={revealUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                  Holding an MD in Dermatology, Venereology & Leprosy from the prestigious Maharajah Institute of Medical Sciences, she brings rigorous medical oversight to every cosmetic procedure. Her patient-first methodology guarantees that every treatment plan is meticulously tailored to the unique physiological and anatomical needs of the individual.
                </motion.p>
              </div>

              {/* Distinctions Grid */}
              <motion.div 
                variants={revealUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 mt-20 pt-16 border-t border-white/10"
              >
                {[
                  { title: "BOARD CERTIFIED", desc: "MD Dermatology, Venereology & Leprosy" },
                  { title: "CLINICAL FOCUS", desc: "Advanced Aesthetics & Laser Therapeutics" },
                  { title: "REGISTRATION", desc: "APMC/FMR/82548" },
                  { title: "PATIENT TRUST", desc: "98% Recommendation Rate (689+ Patients)" },
                ].map((item, i) => (
                  <div key={i}>
                    <h4 className="font-cinzel text-sm text-white mb-2">{item.title}</h4>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#D4A373]">{item.desc}</p>
                  </div>
                ))}
              </motion.div>

              <motion.div variants={revealUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mt-20">
                <Link href="/book" className="group inline-flex items-center gap-4 text-[10px] uppercase tracking-[0.3em] text-white hover:text-[#D4A373] transition-colors">
                  <span>Schedule Consultation</span>
                  <div className="w-12 h-[1px] bg-white/30 group-hover:bg-[#D4A373] transition-colors relative">
                    <ChevronRight className="w-3 h-3 absolute -right-1 top-1/2 -translate-y-1/2 text-[#D4A373] opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0" />
                  </div>
                </Link>
              </motion.div>

            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
