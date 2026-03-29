"use client"

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import { useBookingStore } from '@/lib/booking-store';
import { format, addDays } from 'date-fns';

export default function BookingPageV3() {
  const store = useBookingStore();
  const [step, setStep] = useState(0);
  const [otpInput, setOtpInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    store.reset();
    store.fetchTaxonomy();
  }, []);

  useEffect(() => {
    if (inputRef.current) inputRef.current.focus();
  }, [step]);

  // Handle advancing through the steps
  const handleNext = async () => {
    if (step === 0 && store.name.length < 2) {
      toast.error("Please enter a valid name.");
      return;
    }
    if (step === 1 && store.phone.length < 10) {
      toast.error("Please enter a valid 10-digit phone number.");
      return;
    }
    if (step === 2 && !store.concernId) {
      toast.error("Please select a concern.");
      return;
    }
    
    // When moving past concern, fetch doctors
    if (step === 2 && store.concernId) {
      // Find speciality ID for the selected concern
      const spec = store.specialities.find(s => 
        s.concerns.some(c => c.id === store.concernId)
      );
      if (spec) await store.fetchDoctors(spec.id);
    }

    if (step === 3 && !store.doctorId) {
      // It's okay, "Any Doctor" is allowed.
    }

    // When moving past doctor, fetch slots
    if ((step === 2 || step === 3) && store.concernId && store.date) {
      await store.fetchSlots();
    }

    if (step === 4 && !store.timeSlot) {
      toast.error("Please select a time slot.");
      return;
    }

    // Step 5 is Auth. Let's send OTP before moving to step 5.
    if (step === 4) {
      const sent = await store.sendOtp();
      if (!sent) {
        toast.error(store.error || "Failed to send OTP.");
        return;
      }
    }

    setStep(s => s + 1);
  };

  const handleVerifyOtp = async () => {
    if (otpInput.length < 4) return;
    const verified = await store.verifyOtp(otpInput);
    if (!verified) {
      toast.error(store.error || "Invalid OTP");
      return;
    }
    
    // Book appointment!
    const success = await store.createAppointment();
    if (success) {
      setStep(s => s + 1); // Move to success step (6)
    } else {
      toast.error(store.error || "Booking failed.");
    }
  };

  const currentQuestions = [
    { id: 'name', label: "What is your name?", type: "text" },
    { id: 'phone', label: "How may we contact you?", type: "tel" },
    { id: 'concern', label: "What discipline do you seek?", type: "select" },
    { id: 'doctor', label: "Which specialist do you prefer?", type: "doctor" },
    { id: 'date', label: "When would you prefer to visit?", type: "datetime" },
    { id: 'otp', label: "Verify your identity", type: "otp" },
    { id: 'success', label: "", type: "success" }
  ];

  const currentStatus = currentQuestions[step];

  // Helper for date slots
  const renderDateSlots = () => {
    return (
      <div className="flex flex-col gap-6 w-full mt-4">
         <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
           {[0, 1, 2, 3, 4, 5, 6].map(offset => {
             const d = addDays(new Date(), offset);
             const dateStr = format(d, 'yyyy-MM-dd');
             const isSelected = store.date === dateStr;
             
             return (
               <button
                 key={dateStr}
                 onClick={() => {
                   store.setDate(dateStr);
                   store.fetchSlots();
                 }}
                 className={`flex-shrink-0 flex flex-col items-center justify-center w-20 h-24 border ${isSelected ? 'border-[#1a1a1a] bg-[#1a1a1a] text-[#FAF9F6]' : 'border-[#1a1a1a]/20 text-[#1a1a1a]/60 hover:border-[#1a1a1a]/60'} transition-all`}
               >
                 <span className="font-outfit text-xs uppercase tracking-widest">{format(d, 'EEE')}</span>
                 <span className="font-cinzel text-2xl mt-1">{format(d, 'dd')}</span>
               </button>
             );
           })}
         </div>

         <div className="relative min-h-[150px]">
           {store.loading ? (
             <p className="font-outfit text-[#1a1a1a]/40 animate-pulse">Consulting schedule...</p>
           ) : store.slots.length === 0 ? (
             <p className="font-outfit text-[#1a1a1a]/40 italic">No availability on this date. Please select another.</p>
           ) : (
             <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
               {store.slots.map(slot => (
                 <button
                   key={`${slot.doctor_id}-${slot.start_time}`}
                   onClick={() => store.setTimeSlot(slot.start_time, slot.doctor_id)}
                   className={`py-3 px-4 font-outfit text-sm border ${store.timeSlot === slot.start_time ? 'border-[#1a1a1a] bg-[#1a1a1a] text-[#FAF9F6]' : 'border-[#1a1a1a]/20 text-[#1a1a1a]/60 hover:border-[#1a1a1a]/40'} transition-all`}
                 >
                   {slot.start_time}
                 </button>
               ))}
             </div>
           )}
         </div>
      </div>
    );
  };

  return (
    <div className="bg-[#FAF9F6] text-[#1a1a1a] min-h-screen py-32 flex flex-col justify-center items-center px-6 selection:bg-[#1a1a1a] selection:text-[#FAF9F6]">
      <div className="w-full max-w-2xl relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-12"
          >
            {step < 6 && (
              <div className="flex gap-4 items-center">
                <span className="font-outfit text-xs uppercase tracking-widest text-[#1a1a1a]/40">
                  Step 0{step + 1}
                </span>
                <div className="flex-1 h-[1px] bg-[#1a1a1a]/10 relative">
                    <motion.div 
                      className="absolute left-0 top-0 h-full bg-[#1a1a1a]"
                      initial={{ width: `${(step / 6) * 100}%` }}
                      animate={{ width: `${((step + 1) / 6) * 100}%` }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    />
                </div>
              </div>
            )}

            <h2 className="font-cinzel text-3xl md:text-5xl lg:text-6xl text-[#1a1a1a] leading-tight">
              {currentStatus.label}
            </h2>

            <div className="relative">
              {/* Step 0: Name */}
              {currentStatus.id === 'name' && (
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="e.g., Alara Voss"
                  value={store.name}
                  onChange={(e) => store.setName(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleNext()}
                  className="w-full bg-transparent border-b-2 border-[#1a1a1a]/20 pb-4 font-outfit text-2xl md:text-4xl text-[#1a1a1a] focus:outline-none focus:border-[#1a1a1a] transition-colors placeholder:text-[#1a1a1a]/20"
                />
              )}

              {/* Step 1: Phone */}
              {currentStatus.id === 'phone' && (
                <input
                  ref={inputRef}
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={store.phone}
                  onChange={(e) => store.setPhone(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleNext()}
                  className="w-full bg-transparent border-b-2 border-[#1a1a1a]/20 pb-4 font-outfit text-2xl md:text-4xl text-[#1a1a1a] focus:outline-none focus:border-[#1a1a1a] transition-colors placeholder:text-[#1a1a1a]/20"
                />
              )}

              {/* Step 2: Concerns Hierarchy */}
              {currentStatus.id === 'concern' && (
                <div className="flex flex-col gap-8">
                  {store.loading ? (
                    <p className="font-outfit text-[#1a1a1a]/40 animate-pulse">Loading disciplines...</p>
                  ) : (
                    store.specialities.map(spec => (
                      <div key={spec.id} className="space-y-4">
                        <p className="font-cinzel text-xl text-[#1a1a1a]/40 uppercase tracking-widest">{spec.name}</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {spec.concerns.map(concern => (
                            <button
                              key={concern.id}
                              onClick={() => {
                                store.setConcern(concern.id);
                                setTimeout(handleNext, 300); // Automove
                              }}
                              className={`text-left p-4 pr-8 border font-outfit text-lg transition-all 
                                ${store.concernId === concern.id 
                                  ? 'border-[#1a1a1a] bg-[#1a1a1a] text-[#FAF9F6]' 
                                  : 'border-[#1a1a1a]/20 text-[#1a1a1a]/70 hover:border-[#1a1a1a]/60'}`}
                            >
                              {concern.name}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {/* Step 3: Doctors */}
              {currentStatus.id === 'doctor' && (
                <div className="flex flex-col gap-4">
                   <button
                      onClick={() => {
                        store.setDoctor(null);
                        handleNext();
                      }}
                      className={`text-left p-6 border font-outfit text-2xl transition-all ${store.doctorId === null ? 'border-[#1a1a1a] bg-[#1a1a1a] text-[#FAF9F6]' : 'border-[#1a1a1a]/20 text-[#1a1a1a]/70 hover:border-[#1a1a1a]/60'}`}
                    >
                      First Available Specialist
                      <p className={`text-sm mt-1 font-light ${store.doctorId === null ? 'text-white/60' : 'text-[#1a1a1a]/40'}`}>Recommended for fastest booking</p>
                    </button>
                  {store.doctors.map(doc => (
                    <button
                      key={doc.id}
                      onClick={() => {
                        store.setDoctor(doc.id);
                        setTimeout(handleNext, 300);
                      }}
                      className={`text-left p-6 border font-outfit text-2xl transition-all ${store.doctorId === doc.id ? 'border-[#1a1a1a] bg-[#1a1a1a] text-[#FAF9F6]' : 'border-[#1a1a1a]/20 text-[#1a1a1a]/70 hover:border-[#1a1a1a]/60'}`}
                    >
                      Dr. {doc.display_name}
                      {doc.qualifications && <p className={`text-sm mt-1 font-light ${store.doctorId === doc.id ? 'text-white/60' : 'text-[#1a1a1a]/40'}`}>{doc.qualifications}</p>}
                    </button>
                  ))}
                </div>
              )}

              {/* Step 4: DateTime */}
              {currentStatus.id === 'datetime' && renderDateSlots()}

              {/* Step 5: OTP */}
              {currentStatus.id === 'otp' && (
                <div className="space-y-6">
                  <p className="font-outfit text-[#1a1a1a]/60">We sent a security code to {store.phone}</p>
                  {store.otpDebug && (
                    <div className="font-mono text-xs p-3 border border-amber-200 bg-amber-50 text-amber-800">
                      Debug OTP: {store.otpDebug}
                    </div>
                  )}
                  <input
                    ref={inputRef}
                    type="text"
                    placeholder="Enter 6-digit code"
                    value={otpInput}
                    onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    onKeyDown={e => e.key === 'Enter' && handleVerifyOtp()}
                    className="w-full bg-transparent border-b-2 border-[#1a1a1a]/20 pb-4 font-outfit text-2xl md:text-4xl text-[#1a1a1a] focus:outline-none focus:border-[#1a1a1a] transition-colors tracking-widest"
                  />
                  <div className="flex justify-end mt-8">
                     <button 
                       onClick={handleVerifyOtp}
                       disabled={store.loading || otpInput.length < 4}
                       className="flex items-center gap-4 group cursor-none font-outfit text-sm uppercase tracking-widest text-[#1a1a1a] disabled:opacity-50"
                     >
                       {store.loading ? 'Verifying...' : 'Complete Booking'}
                       <div className="w-12 h-[1px] bg-[#1a1a1a] transform transition-transform duration-500 group-hover:scale-x-150 origin-left" />
                     </button>
                  </div>
                </div>
              )}
            </div>

            {/* Advance Button (for non-select steps) */}
            {['name', 'phone', 'datetime'].includes(currentStatus.id) && (
              <div className="flex justify-end mt-8">
                 <button 
                   onClick={handleNext}
                   disabled={store.loading}
                   className="flex items-center gap-4 group cursor-none font-outfit text-sm uppercase tracking-widest text-[#1a1a1a] disabled:opacity-50"
                 >
                   {store.loading ? 'Fetching...' : 'Continue'}
                   <div className="w-12 h-[1px] bg-[#1a1a1a] transform transition-transform duration-500 group-hover:scale-x-150 origin-left" />
                 </button>
              </div>
            )}
            
            {/* Success State */}
            {currentStatus.id === 'success' && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="text-center flex flex-col items-center gap-8 -mt-20"
              >
                <div className="w-20 h-20 rounded-full border border-[#1a1a1a]/20 flex items-center justify-center mb-4">
                  <div className="w-2 h-2 rounded-full bg-[#1a1a1a] animate-ping" />
                </div>
                <h2 className="font-cinzel text-4xl md:text-6xl text-[#1a1a1a]">Appointment Secured.</h2>
                <div className="font-outfit text-[#1a1a1a]/60 max-w-md font-light leading-relaxed space-y-2">
                  <p>Your appointment has been confirmed for:</p>
                  <p className="text-xl text-[#1a1a1a] font-normal">{format(new Date(store.date), 'MMMM do, yyyy')} at {store.timeSlot}</p>
                </div>
                <button 
                   onClick={() => window.location.href = '/'}
                   className="mt-8 flex items-center gap-4 group cursor-none font-outfit text-sm uppercase tracking-widest text-[#1a1a1a]"
                 >
                   Return Home
                   <div className="w-12 h-[1px] bg-[#1a1a1a] transform transition-transform duration-500 group-hover:scale-x-150 origin-left" />
                 </button>
              </motion.div>
            )}

          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
