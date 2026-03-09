"use client"

import { useVersion } from "@/lib/VersionContext";
import { motion, AnimatePresence } from "framer-motion";

export function VersionToggle() {
  const { version, toggleVersion } = useVersion();

  return (
    <div className="fixed top-0 left-0 w-full z-[100] flex justify-center pointer-events-none p-2">
      <div 
        onClick={toggleVersion}
        className="pointer-events-auto bg-black/80 backdrop-blur-md border border-white/20 text-white/90 text-[10px] uppercase tracking-widest px-4 py-1.5 rounded-full cursor-pointer hover:bg-black transition-colors flex items-center gap-3 group"
      >
        <span className="opacity-50">Viewing:</span>
        <div className="flex gap-2 relative">
          <span className={version === 'v1' ? 'text-white' : 'text-white/30'}>Classic (V1)</span>
          <span className={version === 'v2' ? 'text-[#D4A373]' : 'text-white/30'}>Premium (V2)</span>
          
          {/* Animated active pill */}
          <motion.div 
            layout
            className="absolute -inset-y-1 block bg-white/10 rounded border border-white/10"
            animate={{
              left: version === 'v1' ? '-4px' : '52%',
              right: version === 'v1' ? '52%' : '-4px'
            }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          />
        </div>
        <span className="opacity-0 group-hover:opacity-50 transition-opacity ml-1">Click to toggle</span>
      </div>
    </div>
  );
}
