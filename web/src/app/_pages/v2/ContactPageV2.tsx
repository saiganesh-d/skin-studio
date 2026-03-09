"use client";

import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";
import axios from "axios";
import { MapPin, Phone, Mail, Clock, ChevronRight } from "lucide-react";

const API = `/api`;

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().min(10, "Valid phone number required"),
  email: z.string().email("Valid email required").or(z.literal("")),
  message: z.string().min(10, "Message is too short"),
});

export default function ContactPageV2() {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: any) => {
    try {
      await axios.post(`${API}/contact`, data);
      toast.success("Message transmitted successfully.");
      reset();
    } catch (error) {
      toast.error("Failed to transmit. Please call directly.");
    }
  };

  const revealUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } }
  };

  return (
    <main className="bg-[#050505] min-h-screen text-white/90 font-outfit relative">
      
      {/* V2 Header */}
      <section className="pt-40 pb-20 md:pt-48 md:pb-24 px-6 md:px-12 text-center relative z-10">
        <motion.div variants={revealUp} initial="hidden" animate="visible">
           <span className="text-[10px] uppercase tracking-[0.4em] text-[#D4A373] mb-6 block font-light">
             Concierge Services
           </span>
           <h1 className="font-cinzel text-5xl md:text-7xl tracking-widest leading-[1.1] text-white">
             CONNECT
           </h1>
        </motion.div>
      </section>

      {/* Grid Content */}
      <section className="pb-32 px-6 md:px-12 relative z-10">
        <div className="max-w-[1200px] mx-auto grid md:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Information */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 0.2 }}
            className="flex flex-col justify-between"
          >
            <div>
              <h3 className="font-cinzel text-2xl text-white mb-8 border-b border-white/10 pb-4">The Clinic</h3>
              
              <div className="space-y-8">
                <div className="flex gap-4">
                  <MapPin className="w-5 h-5 text-[#D4A373]" />
                  <div>
                    <h4 className="text-[10px] uppercase tracking-widest text-white/50 mb-1">Address</h4>
                    <p className="text-sm font-light leading-relaxed">Girijan Bhavan, MVP Double Rd,<br/>MVP Colony, Visakhapatnam, AP 530017</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Clock className="w-5 h-5 text-[#D4A373]" />
                  <div>
                    <h4 className="text-[10px] uppercase tracking-widest text-white/50 mb-1">Operating Hours</h4>
                    <p className="text-sm font-light">Monday – Sunday: 9:30 AM – 9:00 PM</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Phone className="w-5 h-5 text-[#D4A373]" />
                  <div>
                    <h4 className="text-[10px] uppercase tracking-widest text-white/50 mb-1">Direct Line</h4>
                    <a href="tel:+919999999999" className="text-sm font-light hover:text-[#D4A373] transition-colors">+91 99999 99999</a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Mail className="w-5 h-5 text-[#D4A373]" />
                  <div>
                    <h4 className="text-[10px] uppercase tracking-widest text-white/50 mb-1">Electronic Mail</h4>
                    <a href="mailto:info@skinstudio.in" className="text-sm font-light hover:text-[#D4A373] transition-colors">info@skinstudio.in</a>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-12 md:mt-0 p-8 border border-white/5 bg-white/[0.02]">
              <p className="font-cinzel text-lg text-white mb-2">Emergency Care</p>
              <p className="text-xs text-white/50 font-light">For acute dermatological emergencies, please contact our direct line immediately.</p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 0.4 }}
          >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-white/40 mb-2">Full Name</label>
                <input 
                  {...register("name")}
                  className="w-full bg-transparent border-b border-white/20 pb-3 text-white placeholder-white/20 focus:outline-none focus:border-[#D4A373] transition-colors font-light"
                />
              </div>

              <div className="grid grid-cols-2 gap-8">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-white/40 mb-2">Phone</label>
                  <input 
                    {...register("phone")}
                    className="w-full bg-transparent border-b border-white/20 pb-3 text-white placeholder-white/20 focus:outline-none focus:border-[#D4A373] transition-colors font-light"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-white/40 mb-2">Email (Optional)</label>
                  <input 
                    {...register("email")}
                    className="w-full bg-transparent border-b border-white/20 pb-3 text-white placeholder-white/20 focus:outline-none focus:border-[#D4A373] transition-colors font-light"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-white/40 mb-2">Inquiry / Message</label>
                <textarea 
                  {...register("message")}
                  rows={4}
                  className="w-full bg-transparent border-b border-white/20 pb-3 text-white placeholder-white/20 focus:outline-none focus:border-[#D4A373] transition-colors font-light resize-none"
                />
              </div>

              <button 
                type="submit"
                disabled={isSubmitting}
                className="group flex items-center gap-4 bg-transparent border border-[#D4A373] text-[#D4A373] px-8 py-4 hover:bg-[#D4A373] hover:text-black transition-colors duration-500 disabled:opacity-50"
              >
                <span className="text-[10px] uppercase tracking-[0.3em] font-medium">
                  {isSubmitting ? "Transmitting..." : "Send Message"}
                </span>
                {!isSubmitting && <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />}
              </button>
            </form>
          </motion.div>

        </div>
      </section>
    </main>
  );
}
