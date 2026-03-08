import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Calendar as CalendarIcon, Clock, ArrowRight, CheckCircle } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { format } from "date-fns";
import { toast } from "sonner";
import axios from "axios";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
};

const timeSlots = [
  "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "12:00 PM", "12:30 PM", "01:00 PM",
  "06:00 PM", "06:30 PM", "07:00 PM", "07:30 PM", "08:00 PM", "08:30 PM",
];

const allServices = [
  "Skin Rejuvenation", "Acne & Scar Treatment", "Skin Tag Removal",
  "Vitiligo Treatment", "Wrinkle Treatment", "Chemical Peels",
  "Hair Transplant", "PRP Therapy", "Trichology Consultation",
  "Hair Fall Treatment", "Mesotherapy for Hair",
  "Dermabrasion", "Mesotherapy", "Ear Lobe Correction",
  "Skin Peeling", "Anti-Aging Treatments", "General Consultation",
];

export default function BookingPage() {
  const [date, setDate] = useState(null);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    time_slot: "",
    service: "",
    message: "",
  });

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!date || !form.time_slot || !form.service || !form.name || !form.email || !form.phone) {
      toast.error("Please fill in all required fields");
      return;
    }

    setLoading(true);
    try {
      await axios.post(`${API}/appointments`, {
        ...form,
        date: format(date, "yyyy-MM-dd"),
      });
      setSubmitted(true);
      toast.success("Appointment booked successfully!");
    } catch (err) {
      toast.error("Failed to book appointment. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <main data-testid="booking-page">
        <section className="min-h-screen flex items-center justify-center pt-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center max-w-md px-6"
          >
            <div className="w-16 h-16 bg-[#2D4A3E] flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8 text-[#D4A373]" />
            </div>
            <h2 className="text-3xl md:text-4xl tracking-tight text-[#2C3E30] mb-4">
              Appointment <span className="italic">Confirmed</span>
            </h2>
            <p className="text-sm text-[#5C6B5F] font-sans mb-2">
              Thank you, <strong>{form.name}</strong>!
            </p>
            <p className="text-sm text-[#5C6B5F] font-sans mb-8">
              Your appointment for <strong>{form.service}</strong> on{" "}
              <strong>{format(date, "MMMM d, yyyy")}</strong> at <strong>{form.time_slot}</strong> has been booked.
              We will send a confirmation to {form.email}.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                setForm({ name: "", email: "", phone: "", time_slot: "", service: "", message: "" });
                setDate(null);
              }}
              data-testid="book-another-btn"
              className="bg-[#2D4A3E] text-[#F5F5F0] px-8 py-4 font-sans uppercase tracking-widest text-xs hover:bg-[#1A2F26] transition-all duration-500"
            >
              Book Another Appointment
            </button>
          </motion.div>
        </section>
      </main>
    );
  }

  return (
    <main data-testid="booking-page">
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div {...fadeUp}>
            <span className="text-xs uppercase tracking-[0.3em] font-sans text-[#D4A373] block mb-4">Appointments</span>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl tracking-tight text-[#2C3E30] leading-[1.05] mb-6">
              Book Your Visit
            </h1>
            <p className="text-base md:text-lg text-[#5C6B5F] font-sans max-w-xl">
              Schedule a consultation with Dr. Kathyayani. Choose your preferred date, time, and treatment.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="pb-24 md:pb-32">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Form - 3 cols */}
            <motion.div {...fadeUp} className="lg:col-span-3">
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Name & Email */}
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <label className="text-xs uppercase tracking-[0.2em] font-sans text-[#5C6B5F] block mb-3">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      data-testid="booking-name"
                      value={form.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      placeholder="Your full name"
                      required
                      className="w-full bg-transparent border-b border-[#2C3E30]/20 rounded-none px-0 py-4 focus:border-[#2D4A3E] focus:outline-none placeholder:text-[#2C3E30]/40 font-sans text-base text-[#2C3E30]"
                    />
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-[0.2em] font-sans text-[#5C6B5F] block mb-3">
                      Email *
                    </label>
                    <input
                      type="email"
                      data-testid="booking-email"
                      value={form.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      placeholder="your@email.com"
                      required
                      className="w-full bg-transparent border-b border-[#2C3E30]/20 rounded-none px-0 py-4 focus:border-[#2D4A3E] focus:outline-none placeholder:text-[#2C3E30]/40 font-sans text-base text-[#2C3E30]"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label className="text-xs uppercase tracking-[0.2em] font-sans text-[#5C6B5F] block mb-3">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    data-testid="booking-phone"
                    value={form.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    placeholder="+91 XXXXX XXXXX"
                    required
                    className="w-full bg-transparent border-b border-[#2C3E30]/20 rounded-none px-0 py-4 focus:border-[#2D4A3E] focus:outline-none placeholder:text-[#2C3E30]/40 font-sans text-base text-[#2C3E30]"
                  />
                </div>

                {/* Date & Time */}
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <label className="text-xs uppercase tracking-[0.2em] font-sans text-[#5C6B5F] block mb-3">
                      Preferred Date *
                    </label>
                    <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
                      <PopoverTrigger asChild>
                        <button
                          type="button"
                          data-testid="booking-date-trigger"
                          className="w-full flex items-center justify-between bg-transparent border-b border-[#2C3E30]/20 px-0 py-4 font-sans text-base text-left"
                        >
                          <span className={date ? "text-[#2C3E30]" : "text-[#2C3E30]/40"}>
                            {date ? format(date, "MMMM d, yyyy") : "Select a date"}
                          </span>
                          <CalendarIcon className="w-4 h-4 text-[#5C6B5F]" />
                        </button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0 bg-[#FAF9F6] border-[#E2E0D9]" align="start">
                        <Calendar
                          mode="single"
                          selected={date}
                          onSelect={(d) => {
                            setDate(d);
                            setCalendarOpen(false);
                          }}
                          disabled={(d) => d < new Date()}
                          className="font-sans"
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-[0.2em] font-sans text-[#5C6B5F] block mb-3">
                      Time Slot *
                    </label>
                    <Select value={form.time_slot} onValueChange={(v) => handleChange("time_slot", v)}>
                      <SelectTrigger
                        data-testid="booking-time-trigger"
                        className="w-full bg-transparent border-0 border-b border-[#2C3E30]/20 rounded-none px-0 py-4 font-sans text-base h-auto focus:ring-0 shadow-none"
                      >
                        <div className="flex items-center gap-2">
                          <SelectValue placeholder="Select a time" />
                        </div>
                      </SelectTrigger>
                      <SelectContent className="bg-[#FAF9F6] border-[#E2E0D9]">
                        <div className="px-3 py-2 text-xs uppercase tracking-widest text-[#D4A373] font-sans">Morning</div>
                        {timeSlots.slice(0, 8).map((slot) => (
                          <SelectItem key={slot} value={slot} className="font-sans">
                            <span className="flex items-center gap-2">
                              <Clock className="w-3 h-3" /> {slot}
                            </span>
                          </SelectItem>
                        ))}
                        <div className="px-3 py-2 text-xs uppercase tracking-widest text-[#D4A373] font-sans">Evening</div>
                        {timeSlots.slice(8).map((slot) => (
                          <SelectItem key={slot} value={slot} className="font-sans">
                            <span className="flex items-center gap-2">
                              <Clock className="w-3 h-3" /> {slot}
                            </span>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Service */}
                <div>
                  <label className="text-xs uppercase tracking-[0.2em] font-sans text-[#5C6B5F] block mb-3">
                    Treatment *
                  </label>
                  <Select value={form.service} onValueChange={(v) => handleChange("service", v)}>
                    <SelectTrigger
                      data-testid="booking-service-trigger"
                      className="w-full bg-transparent border-0 border-b border-[#2C3E30]/20 rounded-none px-0 py-4 font-sans text-base h-auto focus:ring-0 shadow-none"
                    >
                      <SelectValue placeholder="Choose a treatment" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#FAF9F6] border-[#E2E0D9] max-h-[300px]">
                      {allServices.map((s) => (
                        <SelectItem key={s} value={s} className="font-sans">
                          {s}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Message */}
                <div>
                  <label className="text-xs uppercase tracking-[0.2em] font-sans text-[#5C6B5F] block mb-3">
                    Additional Notes
                  </label>
                  <textarea
                    data-testid="booking-message"
                    value={form.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    placeholder="Any specific concerns or requirements..."
                    rows={3}
                    className="w-full bg-transparent border-b border-[#2C3E30]/20 rounded-none px-0 py-4 focus:border-[#2D4A3E] focus:outline-none placeholder:text-[#2C3E30]/40 font-sans text-base text-[#2C3E30] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  data-testid="booking-submit-btn"
                  className="inline-flex items-center gap-3 bg-[#2D4A3E] text-[#F5F5F0] px-10 py-5 font-sans uppercase tracking-widest text-xs hover:bg-[#1A2F26] transition-all duration-500 disabled:opacity-50"
                >
                  {loading ? "Booking..." : "Confirm Appointment"}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </motion.div>

            {/* Info Sidebar - 2 cols */}
            <motion.div
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.2 }}
              className="lg:col-span-2 space-y-8"
            >
              {/* Info Card */}
              <div className="bg-[#F0EFE9] p-8">
                <h3 className="text-xl text-[#2C3E30] mb-6">Clinic Hours</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-3 border-b border-[#E2E0D9]">
                    <span className="text-sm font-sans text-[#5C6B5F]">Morning Session</span>
                    <span className="text-sm font-sans text-[#2C3E30] font-medium">9:30 AM – 1:30 PM</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-[#E2E0D9]">
                    <span className="text-sm font-sans text-[#5C6B5F]">Evening Session</span>
                    <span className="text-sm font-sans text-[#2C3E30] font-medium">6:00 PM – 9:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-sans text-[#5C6B5F]">Days Open</span>
                    <span className="text-sm font-sans text-[#2C3E30] font-medium">Monday – Sunday</span>
                  </div>
                </div>
              </div>

              {/* Fee Info */}
              <div className="bg-[#2D4A3E] p-8">
                <h3 className="text-xl text-[#F5F5F0] mb-3">Consultation Fee</h3>
                <p className="text-3xl font-accent text-[#D4A373] mb-3">&#8377;400</p>
                <p className="text-xs text-[#F5F5F0]/60 font-sans leading-relaxed">
                  Fee is payable at the clinic. No charges for booking an appointment online.
                  Treatment costs vary by procedure.
                </p>
              </div>

              {/* Location */}
              <div className="bg-[#F0EFE9] p-8">
                <h3 className="text-xl text-[#2C3E30] mb-3">Location</h3>
                <p className="text-sm text-[#5C6B5F] font-sans leading-relaxed">
                  Skin Studio, Girijan Bhavan, MVP Double Rd, MVP Colony,
                  Visakhapatnam, Andhra Pradesh 530017
                </p>
                <p className="text-xs text-[#5C6B5F]/70 font-sans mt-2">
                  Landmark: Near Tirumala Vijaya Hospital
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
