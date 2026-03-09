"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Calendar, Clock, User, Phone, CheckCircle2, ChevronRight } from "lucide-react";
import { toast } from "sonner";
import axios from "axios";

const API = `/api`;

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().min(10, "Valid phone number required"),
  date: z.string().min(1, "Date is required"),
  time: z.string().min(1, "Time is required"),
  treatment: z.string().min(1, "Treatment is required"),
});

export default function BookingPageV2() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: any) => {
    setIsSubmitting(true);
    try {
      await axios.post(`${API}/appointments`, data);
      setIsSuccess(true);
      toast.success("Consultation requested successfully!");
      reset();
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (error) {
      toast.error("Failed to request consultation. Please try again or call us.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const revealUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } }
  };

  return (
    <main className="bg-[#050505] min-h-screen text-white/90 font-outfit relative">
      
      {/* Abstract Background Elements */}
      <div className="absolute top-0 right-0 w-[40vw] h-[40vw] bg-[#D4A373]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[30vw] h-[30vw] bg-white/5 rounded-full blur-[100px] pointer-events-none" />

      <section className="pt-40 pb-20 md:pt-48 md:pb-32 px-6 md:px-12 relative z-10">
        <div className="max-w-[1200px] mx-auto grid lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Conceptual Header & Info */}
          <motion.div variants={revealUp} initial="hidden" animate="visible" className="flex flex-col justify-center">
            <span className="text-[10px] uppercase tracking-[0.4em] text-[#D4A373] mb-6 block font-light">
              Private Consultation
            </span>
            <h1 className="font-cinzel text-4xl md:text-6xl tracking-widest leading-[1.1] text-white mb-8">
              RESERVE YOUR<br/>
              <span className="italic text-white/50 lowercase text-3xl md:text-5xl">time</span>
            </h1>
            
            <p className="text-white/50 text-sm font-light leading-relaxed mb-12 max-w-md">
              Step into a space where clinical precision meets bespoke artistry. Schedule a consultation with Dr. Kathyayani to curate a treatment plan specifically adapted to your unique anatomical canvas.
            </p>

            <div className="space-y-6">
              <div className="flex gap-4 items-start pb-6 border-b border-white/10">
                <span className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center shrink-0">
                  <span className="font-cinzel text-[#D4A373]">01</span>
                </span>
                <div>
                  <h4 className="font-cinzel text-sm text-white mb-1 uppercase tracking-widest">Initial Assessment</h4>
                  <p className="text-xs text-white/40 font-light">Comprehensive analysis of your skin health.</p>
                </div>
              </div>
              
              <div className="flex gap-4 items-start pb-6 border-b border-white/10">
                <span className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center shrink-0">
                  <span className="font-cinzel text-[#D4A373]">02</span>
                </span>
                <div>
                  <h4 className="font-cinzel text-sm text-white mb-1 uppercase tracking-widest">Custom Architecture</h4>
                  <p className="text-xs text-white/40 font-light">Designing a scientifically tailored roadmap.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Minimalist Form */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-white/[0.02] border border-white/10 backdrop-blur-md rounded-2xl" />
            
            <div className="relative p-8 md:p-12">
              <AnimatePresence mode="wait">
                {isSuccess ? (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
                    className="h-full min-h-[400px] flex flex-col items-center justify-center text-center"
                  >
                    <div className="w-20 h-20 rounded-full bg-[#D4A373]/10 flex items-center justify-center mb-6">
                      <CheckCircle2 className="w-10 h-10 text-[#D4A373]" />
                    </div>
                    <h3 className="font-cinzel text-2xl text-white mb-4">Request Confirmed</h3>
                    <p className="text-white/50 text-sm font-light max-w-xs">
                      Our concierge coordinator will contact you shortly to finalize your appointment details.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form 
                    key="form"
                    onSubmit={handleSubmit(onSubmit)}
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="space-y-6"
                  >
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.2em] text-white/40 mb-2">Full Name</label>
                      <input 
                        {...register("name")}
                        className="w-full bg-transparent border-b border-white/20 pb-2 text-white placeholder-white/20 focus:outline-none focus:border-[#D4A373] transition-colors"
                        placeholder="e.g. Eleanor Vance"
                      />
                      {errors.name && <span className="text-red-500/80 text-[10px] uppercase tracking-wider mt-1 block">{errors.name.message as string}</span>}
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="block text-[10px] uppercase tracking-[0.2em] text-white/40 mb-2">Phone</label>
                        <input 
                          {...register("phone")}
                          className="w-full bg-transparent border-b border-white/20 pb-2 text-white placeholder-white/20 focus:outline-none focus:border-[#D4A373] transition-colors"
                          placeholder="+91..."
                        />
                        {errors.phone && <span className="text-red-500/80 text-[10px] uppercase tracking-wider mt-1 block">{errors.phone.message as string}</span>}
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase tracking-[0.2em] text-white/40 mb-2">Treatment Interest</label>
                        <select 
                          {...register("treatment")}
                          className="w-full bg-transparent border-b border-white/20 pb-2 text-white/80 focus:outline-none focus:border-[#D4A373] transition-colors appearance-none"
                        >
                          <option value="Consultation" className="bg-[#050505]">General Consultation</option>
                          <option value="Skin Rejuvenation" className="bg-[#050505]">Skin Rejuvenation</option>
                          <option value="Hair Transplant" className="bg-[#050505]">Hair Transplant</option>
                          <option value="Anti-Aging" className="bg-[#050505]">Anti-Aging Solutions</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="block text-[10px] uppercase tracking-[0.2em] text-white/40 mb-2">Preferred Date</label>
                        <input 
                          type="date"
                          {...register("date")}
                          className="w-full bg-transparent border-b border-white/20 pb-2 text-white/80 focus:outline-none focus:border-[#D4A373] transition-colors [color-scheme:dark]"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase tracking-[0.2em] text-white/40 mb-2">Preferred Time</label>
                        <select 
                          {...register("time")}
                          className="w-full bg-transparent border-b border-white/20 pb-2 text-white/80 focus:outline-none focus:border-[#D4A373] transition-colors appearance-none"
                        >
                          <option value="Morning (10AM - 1PM)" className="bg-[#050505]">Morning (10AM - 1PM)</option>
                          <option value="Afternoon (2PM - 5PM)" className="bg-[#050505]">Afternoon (2PM - 5PM)</option>
                          <option value="Evening (6PM - 8PM)" className="bg-[#050505]">Evening (6PM - 8PM)</option>
                        </select>
                      </div>
                    </div>

                    <button 
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full mt-8 group flex items-center justify-center gap-4 bg-white text-black py-4 hover:bg-[#D4A373] hover:text-white transition-colors duration-500 disabled:opacity-50"
                    >
                      <span className="text-[10px] uppercase tracking-[0.3em] font-medium">
                        {isSubmitting ? "Processing..." : "Submit Request"}
                      </span>
                      {!isSubmitting && <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

        </div>
      </section>

    </main>
  );
}
