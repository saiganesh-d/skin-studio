"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronRight, Star } from "lucide-react";

export default function HomePageV2() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Advanced Parallax Scroll Setup
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  
  // Reveal animations
  const revealUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } }
  };

  const revealRight = {
    hidden: { opacity: 0, x: -40 },
    visible: { opacity: 1, x: 0, transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } }
  };

  return (
    <main ref={containerRef} className="bg-[#050505] min-h-screen text-white/90 font-outfit selection:bg-[#D4A373]/30 selection:text-white">
      
      {/* V2 Hero Section - Full Screen Parallax */}
      <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Parallax Background Image */}
        <motion.div 
          style={{ y: heroY, opacity: heroOpacity }}
          className="absolute inset-0 z-0 origin-center"
        >
          <div className="absolute inset-0 bg-black/60 z-10" /> {/* Dark Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent z-10 h-full w-full" />
          <img 
            src="https://images.unsplash.com/photo-1737978697863-5d65495b28ef?q=85&auto=format&fit=crop"
            alt="Premium Skin Care"
            className="w-full h-full object-cover object-center scale-105"
          />
        </motion.div>

        {/* Hero Content */}
        <div className="relative z-20 container mx-auto px-6 md:px-12 flex flex-col items-center text-center mt-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          >
            <span className="text-[10px] uppercase tracking-[0.4em] text-[#D4A373] mb-8 block font-light">
              Visakhapatnam's Premier Clinic
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="font-cinzel text-5xl md:text-7xl lg:text-8xl tracking-widest leading-[1.1] mb-8 text-white">
              MASTERING<br/>
              <span className="text-white/60 mx-4 font-light italic">the</span>
              ART<br/>
              <span className="text-[#D4A373]">OF SKIN</span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="w-px h-24 bg-gradient-to-b from-[#D4A373]/50 to-transparent mt-12"
          />
        </div>
      </section>

      {/* V2 Intro / Philosophy Section */}
      <section className="py-32 md:py-48 relative z-10 bg-[#050505]">
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h2 
              variants={revealUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="font-cinzel text-3xl md:text-5xl leading-relaxed text-white/90 mb-12"
            >
              "We believe that true beauty is meticulous, scientific, and profoundly personal."
            </motion.h2>
            
            <motion.div
              variants={revealUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex justify-center"
            >
              <Link href="/about" className="group flex items-center gap-4 border border-white/20 px-8 py-4 hover:border-[#D4A373] transition-colors duration-500 rounded-full">
                <span className="text-[10px] uppercase tracking-[0.3em] group-hover:text-[#D4A373] transition-colors">Meet Dr. Kathyayani</span>
                <div className="w-8 h-[1px] bg-white/20 group-hover:bg-[#D4A373] transition-colors relative">
                  <ChevronRight className="w-3 h-3 absolute -right-1 top-1/2 -translate-y-1/2 text-[#D4A373] opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0" />
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* V2 Horizontal Scroll Services Showcase (Simulated with staggered grid) */}
      <section className="py-24 bg-[#0A0A0A] border-y border-white/5">
        <div className="container mx-auto px-6 md:px-12">
          
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <motion.div variants={revealRight} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <span className="text-[10px] uppercase tracking-[0.4em] text-[#D4A373] mb-4 block">Expertise</span>
              <h2 className="font-cinzel text-4xl md:text-6xl text-white">SIGNATURE<br/><span className="text-white/40 italic">Treatments</span></h2>
            </motion.div>
            
            <motion.div variants={revealUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <Link href="/services" className="text-[10px] uppercase tracking-[0.3em] hover:text-[#D4A373] transition-colors border-b border-white/20 hover:border-[#D4A373] pb-2 flex items-center gap-2">
                View All Directory <ArrowRight className="w-3 h-3" />
              </Link>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "CLINICAL DERMATOLOGY",
                desc: "Advanced diagnosis and management of complex skin conditions utilizing evidence-based protocols.",
                img: "https://images.unsplash.com/photo-1599682944574-fb759bf5d9d3?q=80"
              },
              {
                title: "AESTHETIC REFINEMENT",
                desc: "Subtle, harmonious enhancements designed to elevate your natural architecture without looking artificial.",
                img: "https://images.unsplash.com/photo-1679581356089-e65ea18c7f61?q=80"
              },
              {
                title: "ADVANCED TRICHOLOGY",
                desc: "Comprehensive hair restoration integrating medical therapy, PRP, and surgical transplant options.",
                img: "https://images.unsplash.com/photo-1551945329-249a18a5ea8a?q=80"
              }
            ].map((service, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: i * 0.2 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[3/4] overflow-hidden mb-6 bg-white/5">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                  <img 
                    src={service.img} 
                    alt={service.title}
                    className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-1000 ease-out grayscale group-hover:grayscale-0"
                  />
                </div>
                <h3 className="font-cinzel tracking-widest text-lg mb-3 text-white group-hover:text-[#D4A373] transition-colors">{service.title}</h3>
                <p className="text-white/50 text-xs leading-relaxed font-light">{service.desc}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* V2 Doctor Section - Aesthetic Layout */}
      <section className="py-32 md:py-48 bg-[#050505]">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2 }}
              className="relative p-8 md:p-12"
            >
              {/* Decorative Frame */}
              <div className="absolute inset-0 border border-white/10 translate-x-4 -translate-y-4" />
              <div className="relative aspect-[4/5] overflow-hidden">
                <img 
                  src="/dr-kathyayani.png" 
                  alt="Dr. Kathyayani"
                  className="w-full h-full object-cover object-top filter contrast-125"
                />
              </div>
            </motion.div>

            <motion.div variants={revealUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <span className="text-[10px] uppercase tracking-[0.4em] text-[#D4A373] mb-6 block">Medical Director</span>
              <h2 className="font-cinzel text-4xl md:text-5xl lg:text-6xl text-white mb-8">DR. KATHYAYANI</h2>
              
              <div className="space-y-6 text-white/50 text-sm font-light leading-relaxed mb-10 max-w-md">
                <p>
                  With over 14 years of dedicated clinical excellence, Dr. Kathyayani has established herself as a leading authority in dermatology and aesthetic medicine.
                </p>
                <p>
                  Her approach is characterized by an uncompromising adherence to medical safety, paired with a highly refined artistic eye—ensuring outcomes that are both profoundly effective and exceptionally natural.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/10 mb-12">
                <div>
                  <h4 className="font-cinzel text-xl text-white mb-2">14+</h4>
                  <p className="text-[10px] uppercase tracking-widest text-white/40">Years Mastery</p>
                </div>
                <div>
                  <h4 className="font-cinzel text-xl text-white mb-2">MD</h4>
                  <p className="text-[10px] uppercase tracking-widest text-white/40">Dermatology</p>
                </div>
              </div>

              <Link href="/book" className="inline-block bg-white text-black px-10 py-4 text-[10px] uppercase tracking-[0.3em] font-medium hover:bg-[#D4A373] hover:text-white transition-colors duration-500">
                Request Consultation
              </Link>
            </motion.div>

          </div>
        </div>
      </section>

    </main>
  );
}
