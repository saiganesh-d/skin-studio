"use client"

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';

const bookingSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  phone: z.string().min(10, 'Valid phone required'),
  service: z.string().min(1, 'Please select a discipline'),
  date: z.string().min(1, 'Please specify your timing'),
});

type BookingForm = z.infer<typeof bookingSchema>;

export default function BookingPageV3() {
  const [step, setStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const { register, handleSubmit, formState: { errors }, watch, setValue } = useForm<BookingForm>({
    resolver: zodResolver(bookingSchema)
  });

  const questions = [
    { id: 'name', label: "What is your name?", type: "text", placeholder: "e.g., Alara Voss" },
    { id: 'phone', label: "How may we contact you?", type: "tel", placeholder: "Phone number" },
    { id: 'service', label: "What discipline do you seek?", type: "select", options: ["Skin Biology", "Follicular Restoration", "Aesthetic Refinement", "General Consultation"] },
    { id: 'date', label: "When would you prefer to visit?", type: "text", placeholder: "e.g., Next Tuesday Afternoon" }
  ];

  useEffect(() => {
    // Auto focus the input when step changes
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, [step]);

  const handleNext = () => {
    const currentId = questions[step].id as keyof BookingForm;
    const val = watch(currentId);
    
    if (!val || val.length === 0) {
      toast.error(errors[currentId]?.message || "This field is required.");
      return;
    }

    if (step < questions.length - 1) {
      setStep(s => s + 1);
    } else {
      submitForm();
    }
  };

  const submitForm = async () => {
    setIsSubmitting(true);
    // Simulate network delay
    await new Promise(r => setTimeout(r, 2000));
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  return (
    <div className="bg-[#FAF9F6] text-[#1a1a1a] min-h-screen py-32 flex flex-col justify-center items-center px-6 selection:bg-[#1a1a1a] selection:text-[#FAF9F6]">
      
      {!isSuccess ? (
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
                
                {/* Step Counter Indicator */}
                <div className="flex gap-4 items-center">
                  <span className="font-outfit text-xs uppercase tracking-widest text-[#1a1a1a]/40">
                    Step 0{step + 1}
                  </span>
                  <div className="flex-1 h-[1px] bg-[#1a1a1a]/10 relative">
                     <motion.div 
                       className="absolute left-0 top-0 h-full bg-[#1a1a1a]"
                       initial={{ width: `${(step / questions.length) * 100}%` }}
                       animate={{ width: `${((step + 1) / questions.length) * 100}%` }}
                       transition={{ duration: 0.8, ease: "easeOut" }}
                     />
                  </div>
                </div>

                {/* Question Label */}
                <h2 className="font-cinzel text-3xl md:text-5xl lg:text-6xl text-[#1a1a1a] leading-tight">
                  {questions[step].label}
                </h2>

                {/* Intelligent Input Field */}
                <div className="relative">
                  {questions[step].type === 'select' ? (
                    <div className="flex flex-col gap-4">
                      {questions[step].options?.map((opt) => (
                        <button
                          key={opt}
                          onClick={() => {
                            setValue('service', opt);
                            handleNext();
                          }}
                          className={`text-left font-outfit text-xl md:text-2xl pb-4 border-b transition-colors duration-500 ${watch('service') === opt ? 'border-[#1a1a1a] text-[#1a1a1a]' : 'border-[#1a1a1a]/20 text-[#1a1a1a]/40 hover:text-[#1a1a1a]/70 hover:border-[#1a1a1a]/40'}`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <input
                      {...register(questions[step].id as keyof BookingForm)}
                      ref={inputRef}
                      type={questions[step].type}
                      placeholder={questions[step].placeholder}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleNext();
                        }
                      }}
                      className="w-full bg-transparent border-b-2 border-[#1a1a1a]/20 pb-4 font-outfit text-2xl md:text-4xl text-[#1a1a1a] focus:outline-none focus:border-[#1a1a1a] transition-colors placeholder:text-[#1a1a1a]/20"
                    />
                  )}
                </div>

                {/* Advance Button */}
                {questions[step].type !== 'select' && (
                  <div className="flex justify-end mt-8">
                     <button 
                       onClick={handleNext}
                       disabled={isSubmitting}
                       className="flex items-center gap-4 group cursor-none font-outfit text-sm uppercase tracking-widest text-[#1a1a1a]"
                     >
                       {isSubmitting ? 'Processing...' : (step === questions.length - 1 ? 'Finalize' : 'Continue')}
                       <div className="w-12 h-[1px] bg-[#1a1a1a] transform transition-transform duration-500 group-hover:scale-x-150 origin-left" />
                     </button>
                  </div>
                )}
                
              </motion.div>
            </AnimatePresence>
         </div>
      ) : (
        /* Success State */
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-center flex flex-col items-center gap-8"
        >
          <div className="w-20 h-20 rounded-full border border-[#1a1a1a]/20 flex items-center justify-center mb-4">
             <div className="w-2 h-2 rounded-full bg-[#1a1a1a] animate-ping" />
          </div>
          <h2 className="font-cinzel text-4xl md:text-6xl text-[#1a1a1a]">Dossier Submitted.</h2>
          <p className="font-outfit text-[#1a1a1a]/60 max-w-md font-light leading-relaxed">
            Your appointment request has been securely dispatched to our concierge. We shall be in touch momentarily to confirm your exact timing.
          </p>
        </motion.div>
      )}

    </div>
  );
}
