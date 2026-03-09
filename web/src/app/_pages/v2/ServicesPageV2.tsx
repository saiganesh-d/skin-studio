"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronRight, ArrowRight, ArrowDown } from "lucide-react";

const API = `/api`;

export default function ServicesPageV2() {
  const [services, setServices] = useState<any[]>([]);
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    fetch(`${API}/services`)
      .then(res => res.json())
      .then(data => setServices(data.services))
      .catch(console.error);
  }, []);

  const categories = ["All", ...Array.from(new Set(services.map(s => s.category)))];
  const filteredServices = activeCategory === "All" ? services : services.filter(s => s.category === activeCategory);

  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <main ref={containerRef} className="bg-[#050505] min-h-screen text-white/90 font-outfit">
      
      {/* V2 Hero */}
      <section className="relative pt-40 pb-20 md:pt-56 md:pb-32 px-6 md:px-12 overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 z-0">
          <motion.div style={{ y: yBg }} className="w-full h-[130%] -top-[15%] relative opacity-30">
            <img 
              src="https://images.unsplash.com/photo-1599682944574-fb759bf5d9d3?q=85&auto=format&fit=crop"
              alt="Treatments Background"
              className="w-full h-full object-cover object-center grayscale"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#050505]/80 to-[#050505]" />
        </div>

        <div className="max-w-[1400px] mx-auto relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
            <span className="text-[10px] uppercase tracking-[0.4em] text-[#D4A373] mb-8 block font-light">
              Directory of Excellence
            </span>
            <h1 className="font-cinzel text-5xl md:text-7xl lg:text-8xl tracking-widest leading-[1.1] text-white">
              TREATMENTS
            </h1>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 1 }} className="hidden md:block pb-4">
             <ArrowDown className="w-6 h-6 text-white/30 animate-bounce" />
          </motion.div>
        </div>
      </section>

      {/* Directory Content */}
      <section className="py-20 md:py-32 px-6 md:px-12 relative z-10">
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-16">
          
          {/* Sticky Sidebar Nav */}
          <div className="lg:col-span-3">
            <div className="sticky top-32 space-y-8 pr-8 border-r border-white/5">
              <h3 className="font-cinzel text-lg tracking-widest text-white/50 uppercase">Categories</h3>
              <ul className="space-y-4">
                {categories.map((cat, i) => (
                  <motion.li 
                    key={cat}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <button
                      onClick={() => setActiveCategory(cat)}
                      className={`text-[11px] uppercase tracking-[0.2em] transition-all duration-300 w-full text-left ${
                        activeCategory === cat ? "text-[#D4A373] translate-x-2" : "text-white/40 hover:text-white"
                      }`}
                    >
                      {cat}
                    </button>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>

          {/* Service Listings */}
          <div className="lg:col-span-9">
             <div className="space-y-12">
               {filteredServices.map((service, idx) => (
                 <motion.div 
                   key={idx}
                   initial={{ opacity: 0, y: 30 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   viewport={{ once: true, margin: "-50px" }}
                   transition={{ duration: 0.6 }}
                   className="group block border-b border-white/10 pb-12 hover:border-[#D4A373]/50 transition-colors duration-500"
                 >
                   <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-4 gap-4">
                     <h2 className="font-cinzel text-2xl md:text-3xl text-white group-hover:text-[#D4A373] transition-colors duration-500">
                       {service.title}
                     </h2>
                     <span className="text-[10px] uppercase tracking-[0.2em] text-[#D4A373] shrink-0">
                       {service.time}
                     </span>
                   </div>
                   
                   <p className="text-white/50 font-light text-sm leading-relaxed max-w-3xl mb-8">
                     {service.desc}
                   </p>
                   
                   <div className="flex items-center gap-8">
                      <Link href="/book" className="group/btn inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-white hover:text-[#D4A373] transition-colors">
                        <span>Book Now</span>
                        <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                      </Link>
                   </div>
                 </motion.div>
               ))}
               
               {filteredServices.length === 0 && (
                 <div className="py-20 text-white/30 text-center font-cinzel tracking-widest">
                   Loading directory...
                 </div>
               )}
             </div>
          </div>

        </div>
      </section>

    </main>
  );
}
