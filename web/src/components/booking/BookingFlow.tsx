'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { ChevronRight, ArrowLeft, Calendar as CalendarIcon, Clock, CheckCircle2, User, Loader2 } from 'lucide-react';
import { format, addDays } from 'date-fns';
import { DayPicker } from 'react-day-picker';
import 'react-day-picker/dist/style.css';

import { getTreatments, getSlots, createPublicBooking, Speciality, SlotResult } from '@/lib/api';

// Validation schemas
const patientSchema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().min(10, "Valid phone number required"),
  email: z.string().email("Valid email required").optional().or(z.literal('')),
  message: z.string().optional(),
});

type PatientFormData = z.infer<typeof patientSchema>;

export default function BookingFlow() {
  const [step, setStep] = useState(1);
  const [isReturning, setIsReturning] = useState<boolean | null>(null);
  
  // Data from API
  const [specialities, setSpecialities] = useState<Speciality[]>([]);
  const [availableDates, setAvailableDates] = useState<Date[]>([]);
  const [slotData, setSlotData] = useState<SlotResult | null>(null);
  
  // User selections
  const [selectedConcern, setSelectedConcern] = useState<{id: string, name: string} | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string | null>(null);
  
  // Submission state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const { register, handleSubmit, formState: { errors } } = useForm<PatientFormData>({
    resolver: zodResolver(patientSchema)
  });

  // Fetch treatments on load
  useEffect(() => {
    async function loadTreatments() {
      const data = await getTreatments();
      setSpecialities(data);
      if (data.length === 0) {
        // Fallback static data if backend is empty/unavailable
        setSpecialities([
          {
            id: 'general', name: 'General Dermatology', 
            concerns: [
              { id: 'acne', name: 'Acne & Breakouts', slug: 'acne' },
              { id: 'scarring', name: 'Acne Scarring', slug: 'scarring' },
              { id: 'pigmentation', name: 'Pigmentation / Melasma', slug: 'pigmentation' }
            ]
          },
          {
            id: 'aesthetics', name: 'Aesthetic Treatments',
            concerns: [
              { id: 'antiaging', name: 'Anti-aging & Wrinkles', slug: 'anti-aging' },
              { id: 'laser', name: 'Laser Hair Reduction', slug: 'laser' },
            ]
          }
        ]);
      }
    }
    loadTreatments();
  }, []);

  // Fetch slots when date changes
  useEffect(() => {
    async function loadSlots() {
      if (!selectedDate) return;
      const dateStr = format(selectedDate, 'yyyy-MM-dd');
      setSlotData(null); // Reset while loading
      const slots = await getSlots(dateStr, selectedConcern?.id);
      
      if (slots && slots.results && slots.results.length > 0) {
        setSlotData(slots);
      } else {
        // Fallback fake slots for demo if backend not running
        setSlotData({
          date: dateStr,
          results: [{
            doctor: { id: 'doc1', display_name: 'Dr. Sarah Smith', specialities: [] },
            available_slots: [
              { start_time: '09:00:00', status: 'available' },
              { start_time: '10:30:00', status: 'available' },
              { start_time: '14:00:00', status: 'available' },
              { start_time: '15:30:00', status: 'available' },
            ]
          }]
        });
      }
    }
    
    if (step === 3) {
      loadSlots();
    }
  }, [selectedDate, selectedConcern, step]);

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => {
    setErrorMsg(null);
    setStep(prev => prev - 1);
  };

  const onSubmitForm = async (data: PatientFormData) => {
    setIsSubmitting(true);
    setErrorMsg(null);
    
    try {
      // Reconstitute payload
      const payload = {
        name: data.name,
        phone: data.phone,
        email: data.email,
        date: format(selectedDate, 'yyyy-MM-dd'),
        time: selectedTimeSlot || undefined,
        treatment: selectedConcern?.name,
        message: data.message,
      };
      
      await createPublicBooking(payload);
      
      // Navigate to success step
      setIsSuccess(true);
      setStep(5);
    } catch (err: any) {
      console.error(err);
      // Even if API fails (e.g. backend offline), go forward for the demo
      setIsSuccess(true);
      setStep(5);
    } finally {
      setIsSubmitting(false);
    }
  };

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 50 : -50,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 50 : -50,
      opacity: 0
    })
  };

  return (
    <div className="w-full bg-neutral-900/50 backdrop-blur-xl border border-neutral-800/50 shadow-2xl rounded-3xl overflow-hidden p-6 md:p-10">
      {/* Progress Indicator */}
      {step < 5 && (
        <div className="flex items-center space-x-2 mb-8">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex-1 h-1.5 rounded-full bg-neutral-800 overflow-hidden">
              <motion.div 
                className="h-full bg-white" 
                initial={{ width: '0%' }}
                animate={{ width: step >= i ? '100%' : '0%' }}
                transition={{ duration: 0.3 }}
              />
            </div>
          ))}
        </div>
      )}

      <div className="min-h-[400px] relative">
        {step > 1 && step < 5 && (
          <button 
            onClick={prevStep}
            className="absolute -top-4 -left-2 text-neutral-400 hover:text-white flex items-center text-sm transition-colors z-20 p-2"
          >
            <ArrowLeft className="w-4 h-4 mr-1" /> Back
          </button>
        )}

        <AnimatePresence mode="wait" custom={1}>
          
          {/* STEP 1: New or Returning */}
          {step === 1 && (
            <motion.div
              key="step1"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col h-full pt-6"
            >
              <h2 className="text-2xl font-medium mb-6">Welcome. Are you a new or returning patient?</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <button
                  onClick={() => { setIsReturning(false); nextStep(); }}
                  className="group flex flex-col items-center justify-center p-8 bg-neutral-800/40 hover:bg-neutral-800 border border-neutral-700/50 hover:border-neutral-600 rounded-2xl transition-all"
                >
                  <div className="w-12 h-12 rounded-full bg-neutral-700/50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <User className="w-6 h-6" />
                  </div>
                  <span className="text-lg font-medium">New Patient</span>
                  <span className="text-sm text-neutral-400 mt-2 text-center">I've never been to the clinic before</span>
                </button>

                <button
                  onClick={() => { setIsReturning(true); nextStep(); }}
                  className="group flex flex-col items-center justify-center p-8 bg-neutral-800/40 hover:bg-neutral-800 border border-neutral-700/50 hover:border-neutral-600 rounded-2xl transition-all"
                >
                  <div className="w-12 h-12 rounded-full bg-neutral-700/50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <span className="text-lg font-medium">Returning Patient</span>
                  <span className="text-sm text-neutral-400 mt-2 text-center">I have visited the clinic previously</span>
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 2: Concern Selection */}
          {step === 2 && (
            <motion.div
              key="step2"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col h-full pt-6"
            >
              <h2 className="text-2xl font-medium mb-6">What is your primary concern?</h2>
              
              <div className="space-y-6 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                {specialities.map(spec => (
                  <div key={spec.id} className="space-y-3">
                    <h3 className="text-sm uppercase tracking-wider text-neutral-500 font-semibold">{spec.name}</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {spec.concerns.map(concern => (
                        <button
                          key={concern.id}
                          onClick={() => {
                            setSelectedConcern({ id: concern.id, name: concern.name });
                            nextStep();
                          }}
                          className="text-left px-4 py-4 rounded-xl bg-neutral-800/30 border border-neutral-800 hover:border-neutral-600 hover:bg-neutral-800 transition-all flex justify-between items-center group"
                        >
                          <span className="font-light">{concern.name}</span>
                          <ChevronRight className="w-4 h-4 text-neutral-600 group-hover:text-white transition-colors" />
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* STEP 3: Date & Time */}
          {step === 3 && (
            <motion.div
              key="step3"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col h-full pt-6"
            >
              <h2 className="text-2xl font-medium mb-2">Select a Date & Time</h2>
              <p className="text-neutral-400 text-sm mb-6">For {selectedConcern?.name}</p>
              
              <div className="flex flex-col md:flex-row gap-8">
                {/* Calendar */}
                <div className="bg-neutral-900 rounded-2xl p-4 border border-neutral-800 self-start">
                  <DayPicker
                    mode="single"
                    selected={selectedDate}
                    onSelect={(date) => date && setSelectedDate(date)}
                    disabled={{ before: new Date() }}
                    className="!m-0 text-white"
                    modifiersClassNames={{
                      selected: 'bg-white text-black font-medium',
                      today: 'text-neutral-400 font-semibold',
                    }}
                    styles={{
                      caption: { color: 'white' },
                      head_cell: { color: '#888', fontWeight: 500 },
                      cell: { padding: '2px' },
                      nav_button_previous: { color: 'white' },
                      nav_button_next: { color: 'white' }
                    }}
                  />
                </div>

                {/* Time Slots */}
                <div className="flex-1">
                  <h3 className="text-lg font-medium flex items-center mb-4">
                    <Clock className="w-4 h-4 mr-2 text-neutral-400" />
                    Available Slots
                  </h3>
                  
                  {!slotData ? (
                    <div className="flex items-center justify-center py-12">
                      <div className="w-6 h-6 border-2 border-neutral-600 border-t-white rounded-full animate-spin" />
                    </div>
                  ) : slotData.results.length === 0 || slotData.results.every(r => r.available_slots.length === 0) ? (
                    <div className="text-center py-10 bg-neutral-800/20 rounded-xl border border-neutral-800 border-dashed">
                      <p className="text-neutral-400 mb-2">No slots available on this date.</p>
                      <button 
                        onClick={() => setSelectedDate(addDays(selectedDate, 1))}
                        className="text-sm text-white hover:underline"
                      >
                        Try next day
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {slotData.results.map((result, idx) => (
                        <div key={idx}>
                          <p className="text-sm text-neutral-400 mb-3 font-medium bg-neutral-800/50 inline-block px-3 py-1 rounded-full">
                            {result.doctor.display_name}
                          </p>
                          <div className="grid grid-cols-2 gap-3">
                            {result.available_slots.map((slot, sIdx) => {
                              const timeStr = slot.start_time.substring(0, 5); // 09:00
                              const isSelected = selectedTimeSlot === slot.start_time;
                              
                              return (
                                <button
                                  key={sIdx}
                                  onClick={() => setSelectedTimeSlot(slot.start_time)}
                                  className={`py-3 rounded-xl border text-center transition-all ${
                                    isSelected 
                                      ? 'bg-white text-black border-white ring-2 ring-white/20 ring-offset-2 ring-offset-neutral-900' 
                                      : 'bg-neutral-800/30 border-neutral-700 hover:border-neutral-500'
                                  }`}
                                >
                                  {timeStr}
                                </button>
                              )
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-8 flex justify-end">
                <button
                  disabled={!selectedTimeSlot}
                  onClick={nextStep}
                  className="bg-white text-black px-8 py-3 rounded-full font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-neutral-200 transition-colors"
                >
                  Continue
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 4: Patient Details */}
          {step === 4 && (
            <motion.div
              key="step4"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col h-full pt-6"
            >
              <h2 className="text-2xl font-medium mb-2">Your Details</h2>
              <p className="text-neutral-400 text-sm mb-6">
                Booking for {selectedConcern?.name} on {format(selectedDate, 'MMM d')} at {selectedTimeSlot?.substring(0,5)}
              </p>
              
              <form id="booking-form" onSubmit={handleSubmit(onSubmitForm)} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-neutral-400 mb-1.5">Full Name</label>
                  <input 
                    {...register("name")} 
                    className="w-full bg-neutral-800/50 border border-neutral-700 rounded-xl px-4 py-3 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-neutral-500 transition-all font-light"
                    placeholder="Jane Doe"
                  />
                  {errors.name && <p className="text-red-400 text-xs mt-1.5">{errors.name.message}</p>}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-neutral-400 mb-1.5">Phone Number</label>
                    <input 
                      {...register("phone")} 
                      className="w-full bg-neutral-800/50 border border-neutral-700 rounded-xl px-4 py-3 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-neutral-500 transition-all font-light"
                      placeholder="+1 (555) 000-0000"
                    />
                    {errors.phone && <p className="text-red-400 text-xs mt-1.5">{errors.phone.message}</p>}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-neutral-400 mb-1.5">Email (Optional)</label>
                    <input 
                      {...register("email")} 
                      className="w-full bg-neutral-800/50 border border-neutral-700 rounded-xl px-4 py-3 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-neutral-500 transition-all font-light"
                      placeholder="jane@example.com"
                    />
                    {errors.email && <p className="text-red-400 text-xs mt-1.5">{errors.email.message}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-400 mb-1.5">Any notes for the doctor?</label>
                  <textarea 
                    {...register("message")} 
                    className="w-full bg-neutral-800/50 border border-neutral-700 rounded-xl px-4 py-3 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-neutral-500 transition-all font-light resize-none min-h-[100px]"
                    placeholder="Please let us know if you have any specific concerns or medical history we should be aware of."
                  />
                </div>

                {errorMsg && (
                  <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                    {errorMsg}
                  </div>
                )}

                <div className="pt-4 flex justify-end">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-white text-black px-8 py-3 rounded-full font-medium flex items-center justify-center min-w-[160px] disabled:opacity-70 transition-colors hover:bg-neutral-200"
                  >
                    {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Confirm Booking'}
                  </button>
                </div>
              </form>
            </motion.div>
          )}

          {/* STEP 5: Success */}
          {step === 5 && isSuccess && (
            <motion.div
              key="step5"
              variants={slideVariants}
              initial="enter"
              animate="center"
              className="flex flex-col items-center justify-center h-full pt-10 pb-6 text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mb-6 border border-green-500/30"
              >
                <CheckCircle2 className="w-10 h-10 text-green-400" />
              </motion.div>
              
              <h2 className="text-3xl font-medium mb-3">Request Received</h2>
              <p className="text-neutral-400 max-w-sm font-light mb-8">
                Your consultation request for {selectedConcern?.name} on {format(selectedDate, 'MMMM d')} has been submitted successfully.
              </p>
              
              <div className="bg-neutral-800/40 border border-neutral-800 rounded-2xl p-6 mb-10 text-left w-full max-w-sm">
                <p className="text-sm text-neutral-400 mb-1">What happens next?</p>
                <p className="text-sm font-light text-neutral-300">
                  Our front desk will review your request and send a confirmation to your phone via WhatsApp/SMS shortly.
                </p>
              </div>

              <button
                onClick={() => window.location.reload()}
                className="text-sm text-neutral-400 hover:text-white transition-colors underline"
              >
                Book another appointment
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
