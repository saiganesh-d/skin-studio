"use client"

import { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';

export default function HomePageV3() {
  const [mounted, setMounted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Pinning and parallax effects for the hero image and text
  const yImage = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const scaleImage = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const opacityHeader = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const yHeader = useTransform(scrollYProgress, [0, 0.2], [0, -100]);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  // Ultra-modern completely un-masking liquid animation
  const liquidReveal = {
    hidden: { clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)", opacity: 0 },
    visible: { 
      clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)", 
      opacity: 1,
      transition: { duration: 1.8, cubicBezier: [0.77, 0, 0.175, 1] } 
    }
  };

  const textUpReveal = {
    hidden: { y: "100%", opacity: 0 },
    visible: { 
      y: "0%", 
      opacity: 1,
      transition: { duration: 1.2, cubicBezier: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <div ref={containerRef} className="bg-[#FAF9F6] text-[#1a1a1a] min-h-[200vh] font-sans selection:bg-[#1a1a1a] selection:text-[#FAF9F6]">
      
      {/* Editorial Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden px-6 lg:px-20 pt-24">
        
        {/* Massive Background Typography */}
        <motion.div 
          style={{ opacity: opacityHeader, y: yHeader }}
          className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none mt-20"
        >
          <div className="overflow-hidden">
            <motion.h1 
              variants={textUpReveal}
              initial="hidden"
              animate="visible"
              className="font-cinzel text-[18vw] md:text-[12vw] leading-[0.85] text-center tracking-tighter text-[#1a1a1a]"
            >
              RADIANT
            </motion.h1>
          </div>
          <div className="overflow-hidden ml-[20vw]">
            <motion.h1 
              variants={textUpReveal}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.1 }}
              className="font-cinzel text-[18vw] md:text-[12vw] leading-[0.85] text-center tracking-tighter text-[#1a1a1a]"
            >
              SKIN
            </motion.h1>
          </div>
        </motion.div>

        {/* Liquid Masque Image Reveal */}
        <motion.div 
          variants={liquidReveal}
          initial="hidden"
          animate="visible"
          className="relative w-full max-w-[500px] h-[60vh] bg-[#e5e5e5] z-0 overflow-hidden mx-auto mt-20 md:mt-0"
        >
          <motion.img 
            style={{ y: yImage, scale: scaleImage }}
            src="/dr-kathyayani.png" 
            alt="Dr. Kathyayani"
            className="absolute inset-0 w-full h-full object-cover object-top md:object-center filter brightness-[0.95] contrast-[1.05]"
          />
        </motion.div>

        {/* Micro-Typography Details */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-12 left-6 lg:left-20 max-w-[200px]"
        >
          <p className="font-outfit text-[10px] uppercase tracking-[0.3em] font-medium text-[#1a1a1a]/60 leading-relaxed">
            Visakhapatnam's Apex 
            <br />Dermatology Studio
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.7, duration: 1 }}
          className="absolute bottom-12 right-6 lg:right-20 flex flex-col items-end"
        >
          <p className="font-outfit text-[10px] uppercase tracking-[0.3em] font-medium text-[#1a1a1a]/60 mb-2">
            Scroll to discover
          </p>
          <div className="w-[1px] h-12 bg-[#1a1a1a]/30 origin-top animate-pulse" />
        </motion.div>
      </section>

      {/* Editorial Content Section */}
      <section className="relative w-full py-40 px-6 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 bg-white z-20">
        <div className="lg:col-span-4 flex flex-col">
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="font-outfit text-[11px] uppercase tracking-[0.4em] text-[#1a1a1a]/50 mb-8 block"
          >
            Philosophy 01
          </motion.span>
        </div>

        <div className="lg:col-span-8">
          <div className="overflow-hidden">
            <motion.h2 
              initial={{ y: "100%" }}
              whileInView={{ y: "0%" }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="font-cinzel text-4xl lg:text-6xl leading-[1.15] text-[#1a1a1a] max-w-3xl"
            >
              We view dermatology not merely as medicine, but as an editorial preservation of your most vital signature.
            </motion.h2>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.3 }}
            className="mt-16 sm:mt-24 w-full h-[1px] bg-[#1a1a1a]/10"
          />

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-12 flex justify-between items-center"
          >
             <p className="font-outfit text-base lg:text-lg text-[#1a1a1a]/70 max-w-md leading-relaxed font-light">
               Dr. Kathyayani leads a clinical practice blending empirical science with an obsessive dedication to aesthetic subtlety.
             </p>

             <button className="hidden sm:flex items-center justify-center w-32 h-32 rounded-full border border-[#1a1a1a]/20 hover:bg-[#1a1a1a] hover:text-[#FAF9F6] transition-all duration-500 font-outfit text-[11px] uppercase tracking-widest cursor-pointer group">
                <span className="transform group-hover:scale-110 transition-transform duration-500">
                  Book Now
                </span>
             </button>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
