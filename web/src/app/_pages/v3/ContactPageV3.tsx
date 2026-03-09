"use client"

import { useEffect, useState, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

function MagneticButton({ children, className, onClick }: { children: React.ReactNode, className?: string, onClick?: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 150, mass: 0.1 };
  const xSpring = useSpring(x, springConfig);
  const ySpring = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current!.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    x.set(middleX * 0.2); // Adjust multiplier for magnetic strength
    y.set(middleY * 0.2);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      onClick={onClick}
      style={{ x: xSpring, y: ySpring }}
      className={`relative cursor-none flex items-center justify-center p-8 rounded-full border border-[#1a1a1a]/20 hover:bg-[#1a1a1a] hover:text-[#FAF9F6] transition-colors duration-500 overflow-hidden group ${className}`}
    >
      <span className="relative z-10 transform transition-transform duration-500 font-outfit text-xs uppercase tracking-widest group-hover:scale-110">
        {children}
      </span>
      {/* Expanding background circle for hover */}
      <div className="absolute inset-0 bg-[#1a1a1a] rounded-full scale-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-100 z-0 origin-center" />
    </motion.button>
  );
}

export default function ContactPageV3() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="bg-[#FAF9F6] text-[#1a1a1a] min-h-screen py-32 px-6 lg:px-20 selection:bg-[#1a1a1a] selection:text-[#FAF9F6]">
      <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
        
        {/* Left Column: Typography & Intent */}
        <div className="flex flex-col justify-center">
           <motion.span 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ duration: 1 }}
             className="font-outfit text-xs uppercase tracking-[0.4em] text-[#1a1a1a]/50 mb-12 block"
           >
             Direct Channel
           </motion.span>
           
           <div className="overflow-hidden mb-12">
             <motion.h1 
               initial={{ y: "100%" }}
               animate={{ y: "0%" }}
               transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
               className="font-cinzel text-5xl md:text-7xl lg:text-[6rem] leading-[0.9] tracking-tighter"
             >
               CONNECT
             </motion.h1>
           </div>
           
           <motion.div 
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 1, delay: 0.3 }}
             className="font-outfit font-light text-[#1a1a1a]/70 max-w-sm text-lg leading-relaxed flex flex-col gap-8"
           >
             <p>
               Whether seeking consultation or detailed operational inquiries, our concierge is prepared to assist you discreetly.
             </p>
             <div>
                <span className="block text-xs uppercase tracking-widest text-[#1a1a1a]/40 mb-2">Location</span>
                <p className="text-[#1a1a1a]">
                  MVP Colony, Sector 1<br/>
                  Visakhapatnam, AP, India
                </p>
             </div>
             <div>
                <span className="block text-xs uppercase tracking-widest text-[#1a1a1a]/40 mb-2">Communications</span>
                <a href="mailto:concierge@skinstudio.com" className="hover:opacity-70 transition-opacity text-[#1a1a1a] block cursor-none">
                  concierge@skinstudio.com
                </a>
                <a href="tel:+919876543210" className="hover:opacity-70 transition-opacity text-[#1a1a1a] block cursor-none">
                  +91 98765 43210
                </a>
             </div>
           </motion.div>
        </div>

        {/* Right Column: Interaction Nodes */}
        <div className="h-full flex flex-col items-center justify-center border-l lg:border-[#1a1a1a]/10 border-transparent relative">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
            <MagneticButton className="w-48 h-48 md:w-64 md:h-64">
              Write to us
            </MagneticButton>
            
            <MagneticButton className="w-48 h-48 md:w-64 md:h-64 mt-0 md:mt-32 border-transparent bg-[#1a1a1a] text-[#FAF9F6] group-hover:bg-[#FAF9F6] group-hover:text-[#1a1a1a]">
              Directions
            </MagneticButton>
          </div>

          <motion.div 
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 1.5, ease: [0.77, 0, 0.175, 1], delay: 0.5 }}
            className="hidden lg:block absolute bottom-0 left-0 w-[1px] h-32 bg-[#1a1a1a] origin-bottom"
          />
        </div>

      </div>
    </div>
  );
}
