import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, ArrowRight, Instagram, CheckCircle } from "lucide-react";
import { toast } from "sonner";
import axios from "axios";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
};

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.subject || !form.message) {
      toast.error("Please fill in all fields");
      return;
    }

    setLoading(true);
    try {
      await axios.post(`${API}/contact`, form);
      setSubmitted(true);
      toast.success("Your message has been sent!");
    } catch (err) {
      toast.error("Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main data-testid="contact-page">
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div {...fadeUp}>
            <span className="text-xs uppercase tracking-[0.3em] font-sans text-[#D4A373] block mb-4">Get in Touch</span>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl tracking-tight text-[#2C3E30] leading-[1.05] mb-6">
              Contact Us
            </h1>
            <p className="text-base md:text-lg text-[#5C6B5F] font-sans max-w-xl">
              Have questions? We're here to help. Reach out and we'll get back to you promptly.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="pb-24 md:pb-32">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Form - 3 cols */}
            <motion.div {...fadeUp} className="lg:col-span-3">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-20"
                >
                  <div className="w-16 h-16 bg-[#2D4A3E] flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-8 h-8 text-[#D4A373]" />
                  </div>
                  <h2 className="text-3xl tracking-tight text-[#2C3E30] mb-3">
                    Message <span className="italic">Sent</span>
                  </h2>
                  <p className="text-sm text-[#5C6B5F] font-sans mb-6">
                    Thank you for reaching out. We'll respond within 24 hours.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
                    }}
                    data-testid="send-another-btn"
                    className="text-xs uppercase tracking-[0.2em] text-[#D4A373] font-sans hover:text-[#2D4A3E] transition-colors"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <label className="text-xs uppercase tracking-[0.2em] font-sans text-[#5C6B5F] block mb-3">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        data-testid="contact-name"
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
                        data-testid="contact-email"
                        value={form.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        placeholder="your@email.com"
                        required
                        className="w-full bg-transparent border-b border-[#2C3E30]/20 rounded-none px-0 py-4 focus:border-[#2D4A3E] focus:outline-none placeholder:text-[#2C3E30]/40 font-sans text-base text-[#2C3E30]"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <label className="text-xs uppercase tracking-[0.2em] font-sans text-[#5C6B5F] block mb-3">
                        Phone *
                      </label>
                      <input
                        type="tel"
                        data-testid="contact-phone"
                        value={form.phone}
                        onChange={(e) => handleChange("phone", e.target.value)}
                        placeholder="+91 XXXXX XXXXX"
                        required
                        className="w-full bg-transparent border-b border-[#2C3E30]/20 rounded-none px-0 py-4 focus:border-[#2D4A3E] focus:outline-none placeholder:text-[#2C3E30]/40 font-sans text-base text-[#2C3E30]"
                      />
                    </div>
                    <div>
                      <label className="text-xs uppercase tracking-[0.2em] font-sans text-[#5C6B5F] block mb-3">
                        Subject *
                      </label>
                      <input
                        type="text"
                        data-testid="contact-subject"
                        value={form.subject}
                        onChange={(e) => handleChange("subject", e.target.value)}
                        placeholder="What's this regarding?"
                        required
                        className="w-full bg-transparent border-b border-[#2C3E30]/20 rounded-none px-0 py-4 focus:border-[#2D4A3E] focus:outline-none placeholder:text-[#2C3E30]/40 font-sans text-base text-[#2C3E30]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-[0.2em] font-sans text-[#5C6B5F] block mb-3">
                      Message *
                    </label>
                    <textarea
                      data-testid="contact-message"
                      value={form.message}
                      onChange={(e) => handleChange("message", e.target.value)}
                      placeholder="Tell us how we can help..."
                      rows={4}
                      required
                      className="w-full bg-transparent border-b border-[#2C3E30]/20 rounded-none px-0 py-4 focus:border-[#2D4A3E] focus:outline-none placeholder:text-[#2C3E30]/40 font-sans text-base text-[#2C3E30] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    data-testid="contact-submit-btn"
                    className="inline-flex items-center gap-3 bg-[#2D4A3E] text-[#F5F5F0] px-10 py-5 font-sans uppercase tracking-widest text-xs hover:bg-[#1A2F26] transition-all duration-500 disabled:opacity-50"
                  >
                    {loading ? "Sending..." : "Send Message"}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </motion.div>

            {/* Sidebar - 2 cols */}
            <motion.div
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.2 }}
              className="lg:col-span-2 space-y-8"
            >
              {/* Contact Info */}
              <div className="bg-[#2D4A3E] p-8 space-y-6">
                <h3 className="text-xl text-[#F5F5F0] mb-2">Skin Studio</h3>
                <p className="text-xs uppercase tracking-[0.15em] text-[#D4A373] font-sans">
                  by Dr. Kathyayani
                </p>

                <div className="space-y-5 pt-4">
                  <div className="flex gap-4">
                    <MapPin className="w-5 h-5 text-[#D4A373] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-[#F5F5F0]/90 font-sans leading-relaxed">
                        Girijan Bhavan, MVP Double Rd,<br />
                        MVP Sector 7, Sector 5, MVP Colony,<br />
                        Visakhapatnam, AP 530017
                      </p>
                      <p className="text-xs text-[#F5F5F0]/50 font-sans mt-1">Near Tirumala Vijaya Hospital</p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-center">
                    <Phone className="w-5 h-5 text-[#D4A373] shrink-0" />
                    <a href="tel:+919999999999" className="text-sm text-[#F5F5F0]/90 font-sans hover:text-[#F5F5F0]">
                      +91 99999 99999
                    </a>
                  </div>

                  <div className="flex gap-4 items-center">
                    <Mail className="w-5 h-5 text-[#D4A373] shrink-0" />
                    <a href="mailto:info@skinstudio.in" className="text-sm text-[#F5F5F0]/90 font-sans hover:text-[#F5F5F0]">
                      info@skinstudio.in
                    </a>
                  </div>

                  <div className="flex gap-4">
                    <Clock className="w-5 h-5 text-[#D4A373] shrink-0 mt-0.5" />
                    <div className="text-sm text-[#F5F5F0]/90 font-sans">
                      <p>Mon – Sun</p>
                      <p>9:30 AM – 1:30 PM</p>
                      <p>6:00 PM – 9:00 PM</p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-center">
                    <Instagram className="w-5 h-5 text-[#D4A373] shrink-0" />
                    <a
                      href="https://www.instagram.com/skinstudio.india/"
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="contact-instagram"
                      className="text-sm text-[#F5F5F0]/90 font-sans hover:text-[#F5F5F0]"
                    >
                      @skinstudio.india
                    </a>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="aspect-square w-full">
                <iframe
                  data-testid="google-map"
                  title="Skin Studio Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3800.1!2d83.3304392!3d17.741399!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a39431389e6973f%3A0xc92b5be0aba8cd2!2sMVP%20Colony%2C%20Visakhapatnam%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
