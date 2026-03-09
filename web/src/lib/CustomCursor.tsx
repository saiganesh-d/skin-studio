"use client"

import { useEffect, useState, useRef } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';
import { useVersion } from './VersionContext';

export function CustomCursorProvider({ children }: { children: React.ReactNode }) {
  const { version } = useVersion();
  const [isHovered, setIsHovered] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);
  
  // High-performance Framer Motion values
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  // Spring configurations for smooth, modern physics
  const springConfig = { damping: 40, stiffness: 600, mass: 0.1 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Only apply the custom cursor on V3 Pinnacle. V1 and V2 maintain normal pointers.
    if (version !== 'v3') return;

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 12);
      cursorY.set(e.clientY - 12);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Check if hovering over clickable elements or specific cursor-expand triggers
      if (
        window.getComputedStyle(target).cursor === 'pointer' ||
        target.tagName.toLowerCase() === 'a' ||
        target.tagName.toLowerCase() === 'button'
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);

    // Hide default cursor in CSS globally when V3 is active
    document.body.style.cursor = 'none';

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
      document.body.style.cursor = 'auto';
    };
  }, [version, cursorX, cursorY]);

  if (version !== 'v3') {
    return <>{children}</>;
  }

  return (
    <>
      <motion.div
        ref={cursorRef}
        className="fixed top-0 left-0 w-6 h-6 bg-white rounded-full pointer-events-none z-[9999] mix-blend-difference hidden md:block"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
        }}
        animate={{
          scale: isHovered ? 2.5 : 1,
          opacity: 1
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      />
      
      {/* 
        We use a wrapper div to ensure the child elements still receive pointer events 
        while avoiding any interference from the custom cursor. 
      */}
      <div className="cursor-none">
        {children}
      </div>
    </>
  );
}
