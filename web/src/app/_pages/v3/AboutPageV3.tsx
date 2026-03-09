"use client"

import { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function AboutPageV3() {
  const [mounted, setMounted] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="bg-[#FAF9F6] text-[#1a1a1a] min-h-screen pt-32 pb-40 font-sans selection:bg-[#1a1a1a] selection:text-[#FAF9F6]">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-20">
        
        {/* Massive Title */}
        <div className="mb-24 lg:mb-40">
           <motion.h1 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-cinzel text-5xl md:text-8xl lg:text-[9rem] leading-[0.9] tracking-tighter"
           >
             THE <br/>
             <span className="italic font-light">ARCHITECT</span>
           </motion.h1>
           <motion.div 
             initial={{ scaleX: 0 }}
             animate={{ scaleX: 1 }}
             transition={{ duration: 1.5, delay: 0.5, ease: [0.77, 0, 0.175, 1] }}
             className="w-full h-[1px] bg-[#1a1a1a] mt-12 lg:mt-24 origin-left"
           />
        </div>

        <div ref={sectionRef} className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          
          {/* Parallax Image Col */}
          <div className="lg:col-span-5 h-[60vh] lg:h-[90vh] relative overflow-hidden bg-[#e5e5e5]">
            <motion.img 
              style={{ y: imgY }}
              src="/dr-kathyayani.png" 
              alt="Dr. Kathyayani - Founder"
              className="absolute inset-x-0 -top-[20%] w-full h-[140%] object-cover filter grayscale contrast-125 brightness-90"
            />
            {/* Overlay Gradient for editorial feel */}
            <div className="absolute inset-0 bg-gradient-to-t from-[rgba(26,26,26,0.2)] to-transparent mix-blend-multiply" />
          </div>

          {/* Typography Content Col */}
          <div className="lg:col-span-7 flex flex-col justify-center pt-10 lg:pt-0">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1 }}
            >
              <h3 className="font-outfit text-xs uppercase tracking-[0.4em] text-[#1a1a1a]/50 mb-8 border-l border-[#1a1a1a]/30 pl-4 py-1">
                Dr. Kathyayani
              </h3>
              
              <h2 className="font-cinzel text-3xl md:text-5xl leading-[1.2] text-[#1a1a1a] mb-12">
                "We operate at the precise intersection of rigorous medical science and obsessive aesthetic curation."
              </h2>
              
              <div className="font-outfit text-sm lg:text-base text-[#1a1a1a]/70 font-light flex flex-col gap-6 max-w-xl leading-relaxed">
                <p>
                  With over 14 years of clinical excellence managing more than 10,000 unique dermatological cases, Dr. Kathyayani has established Visakhapatnam's most trusted sanctuary for skin and hair restoration.
                </p>
                <p>
                  A distinguished alumna of Andhra Medical College, her approach completely discards the industry standard of aggressive, temporary fixes. Instead, she favors a subtle, foundational methodology that rebuilds the skin’s integrity from the cellular level upwards.
                </p>
                <p>
                  The result is not a transformation, but a revelation—restoring the canvas to its most immaculate state.
                </p>
              </div>

              {/* Credentials Grid */}
              <div className="grid grid-cols-2 gap-8 mt-16 pt-12 border-t border-[#1a1a1a]/10">
                <div>
                  <span className="block font-cinzel text-4xl mb-2">14+</span>
                  <span className="font-outfit text-xs uppercase tracking-widest text-[#1a1a1a]/50">Years Practice</span>
                </div>
                <div>
                  <span className="block font-cinzel text-4xl mb-2">10k</span>
                  <span className="font-outfit text-xs uppercase tracking-widest text-[#1a1a1a]/50">Patients Treated</span>
                </div>
              </div>

            </motion.div>
          </div>
        </div>

      </div>
    </div>
  );
}
