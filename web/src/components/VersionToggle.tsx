"use client"

import { useVersion, UiVersion } from "@/lib/VersionContext";
import { motion } from "framer-motion";

export function VersionToggle() {
  const { version, nextVersion, setVersion } = useVersion();

  const handlePillClick = (e: React.MouseEvent, selected: UiVersion) => {
    e.stopPropagation();
    setVersion(selected);
  };

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] flex justify-center pointer-events-none p-2">
      <div 
        className="pointer-events-auto bg-black/80 backdrop-blur-xl border border-white/20 text-white/90 text-[10px] uppercase tracking-widest p-1.5 rounded-full flex items-center shadow-2xl overflow-hidden"
      >
        <div className="flex relative items-center gap-1">
          
          <button 
            onClick={(e) => handlePillClick(e, 'v1')}
            className={`relative px-4 py-2 rounded-full transition-colors z-10 ${version === 'v1' ? 'text-black font-semibold' : 'text-white hover:text-white/70'}`}
          >
            Classic
          </button>

          <button 
            onClick={(e) => handlePillClick(e, 'v2')}
            className={`relative px-4 py-2 rounded-full transition-colors z-10 ${version === 'v2' ? 'text-black font-semibold' : 'text-white hover:text-white/70'}`}
          >
            Dark V2
          </button>

          <button 
            onClick={(e) => handlePillClick(e, 'v3')}
            className={`relative px-4 py-2 rounded-full transition-colors z-10 ${version === 'v3' ? 'text-black font-semibold' : 'text-[#D4A373] hover:text-[#D4A373]/70'}`}
          >
            Pinnacle
          </button>

          {/* Animated Background Pill */}
          <motion.div 
            layoutId="active-pill"
            className="absolute inset-y-0 rounded-full bg-white z-0"
            initial={false}
            animate={{
              left: version === 'v1' ? '0%' : version === 'v2' ? '33.33%' : '66.66%',
              width: '33.33%'
            }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
          />
        </div>
      </div>
    </div>
  );
}
