import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Star, Clock, Shield, Award, ChevronRight, Sparkles, Scissors, Heart } from "lucide-react";
import axios from "axios";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
};

const stagger = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

export default function HomePage() {
  const [testimonials, setTestimonials] = useState([]);
  const [stats, setStats] = useState({});

  useEffect(() => {
    axios.get(`${API}/testimonials`).then((res) => {
      setTestimonials(res.data.testimonials);
      setStats(res.data.stats);
    }).catch(console.error);
  }, []);

  return (
    <main data-testid="home-page">
      {/* Hero Section */}
      <section data-testid="hero-section" className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#E8E6E1] via-[#FAF9F6] to-[#FAF9F6]" />
        </div>

        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pt-28 pb-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            {/* Left - Content */}
            <div>
              <motion.div {...fadeUp}>
                <span className="inline-block text-xs uppercase tracking-[0.3em] font-sans text-[#D4A373] mb-6">
                  Visakhapatnam's Premier Skin Clinic
                </span>
              </motion.div>

              <motion.h1
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: 0.1 }}
                className="text-5xl sm:text-6xl lg:text-7xl tracking-tight leading-[1.05] text-[#2C3E30] mb-8"
              >
                Where Science
                <br />
                Meets <span className="font-accent italic text-[#D4A373]">Beauty</span>
              </motion.h1>

              <motion.p
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: 0.2 }}
                className="text-base md:text-lg text-[#5C6B5F] font-sans leading-relaxed max-w-lg mb-10"
              >
                Advanced dermatology, cosmetology & hair treatments by Dr. Kathyayani A — 
                MD Dermatology with 14 years of clinical excellence, trusted by 689+ patients.
              </motion.p>

              <motion.div
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: 0.3 }}
                className="flex flex-wrap gap-4"
              >
                <Link
                  to="/book"
                  data-testid="hero-book-btn"
                  className="inline-flex items-center gap-3 bg-[#2D4A3E] text-[#F5F5F0] px-8 py-4 font-sans uppercase tracking-widest text-xs hover:bg-[#1A2F26] transition-all duration-500"
                >
                  Book Consultation
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/services"
                  data-testid="hero-services-btn"
                  className="inline-flex items-center gap-3 bg-transparent border border-[#2C3E30] text-[#2C3E30] px-8 py-4 font-sans uppercase tracking-widest text-xs hover:bg-[#2C3E30] hover:text-[#F5F5F0] transition-all duration-500"
                >
                  Our Services
                </Link>
              </motion.div>

              {/* Mini Stats */}
              <motion.div
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: 0.4 }}
                className="flex gap-10 mt-14 pt-10 border-t border-[#E2E0D9]"
              >
                {[
                  { value: "14+", label: "Years Experience" },
                  { value: "689+", label: "Happy Patients" },
                  { value: "98%", label: "Recommend" },
                ].map((stat, i) => (
                  <div key={i}>
                    <div className="text-3xl font-accent text-[#2D4A3E]">{stat.value}</div>
                    <div className="text-xs uppercase tracking-[0.15em] text-[#5C6B5F] font-sans mt-1">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right - Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
              className="relative lg:justify-self-end"
            >
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1737978697863-5d65495b28ef?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjV8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGZhY2UlMjBnbG93aW5nJTIwc2tpbiUyMGJlYXV0eSUyMGNsb3NlJTIwdXB8ZW58MHx8fHwxNzcyOTkyOTI5fDA&ixlib=rb-4.1.0&q=85"
                  alt="Radiant skin"
                  className="w-full max-w-[520px] h-[600px] object-cover"
                />
                {/* Floating Card */}
                <div className="absolute -bottom-6 -left-6 bg-white/80 backdrop-blur-xl p-6 shadow-[0_20px_50px_rgb(0,0,0,0.1)]">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-[#D4A373] text-[#D4A373]" />
                      ))}
                    </div>
                    <span className="text-xs text-[#5C6B5F] font-sans">4.9/5 on Practo</span>
                  </div>
                  <p className="text-sm text-[#2C3E30] font-sans">
                    "Best dermatologist in Vizag"
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section data-testid="services-overview" className="py-24 md:py-32">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div {...fadeUp} className="mb-16">
            <span className="text-xs uppercase tracking-[0.3em] font-sans text-[#D4A373] block mb-4">Our Expertise</span>
            <h2 className="text-4xl md:text-5xl tracking-tight text-[#2C3E30]">
              Treatments Tailored<br />to <span className="italic">You</span>
            </h2>
          </motion.div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Skin - Large */}
            <motion.div
              {...stagger}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:row-span-2 group relative overflow-hidden"
            >
              <div className="relative h-full min-h-[500px]">
                <img
                  src="https://images.unsplash.com/photo-1599682944574-fb759bf5d9d3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjV8MHwxfHNlYXJjaHw0fHx3b21hbiUyMGZhY2UlMjBnbG93aW5nJTIwc2tpbiUyMGJlYXV0eSUyMGNsb3NlJTIwdXB8ZW58MHx8fHwxNzcyOTkyOTI5fDA&ixlib=rb-4.1.0&q=85"
                  alt="Skin Treatments"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2D4A3E]/90 via-[#2D4A3E]/20 to-transparent" />
                <div className="absolute bottom-0 left-0 p-8">
                  <Sparkles className="w-6 h-6 text-[#D4A373] mb-3" />
                  <h3 className="text-2xl md:text-3xl text-[#F5F5F0] mb-2">Skin Treatments</h3>
                  <p className="text-sm text-[#F5F5F0]/70 font-sans mb-4 max-w-[280px]">
                    Rejuvenation, acne solutions, anti-aging, laser therapy & more
                  </p>
                  <Link
                    to="/services"
                    data-testid="service-skin-link"
                    className="inline-flex items-center gap-2 text-[#D4A373] text-xs uppercase tracking-[0.2em] font-sans group-hover:gap-3 transition-all"
                  >
                    Explore <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* Hair */}
            <motion.div
              {...stagger}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="group relative overflow-hidden"
            >
              <div className="relative h-[280px]">
                <img
                  src="https://images.unsplash.com/photo-1551945329-249a18a5ea8a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjV8MHwxfHNlYXJjaHwzfHx3b21hbiUyMGZhY2UlMjBnbG93aW5nJTIwc2tpbiUyMGJlYXV0eSUyMGNsb3NlJTIwdXB8ZW58MHx8fHwxNzcyOTkyOTI5fDA&ixlib=rb-4.1.0&q=85"
                  alt="Hair Treatments"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2D4A3E]/90 via-[#2D4A3E]/20 to-transparent" />
                <div className="absolute bottom-0 left-0 p-8">
                  <Scissors className="w-5 h-5 text-[#D4A373] mb-2" />
                  <h3 className="text-xl text-[#F5F5F0] mb-1">Hair Treatments</h3>
                  <p className="text-xs text-[#F5F5F0]/60 font-sans">Transplant, PRP, Trichology</p>
                </div>
              </div>
            </motion.div>

            {/* Cosmetology */}
            <motion.div
              {...stagger}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="group relative overflow-hidden"
            >
              <div className="relative h-[280px]">
                <img
                  src="https://images.unsplash.com/photo-1679581356089-e65ea18c7f61?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTF8MHwxfHNlYXJjaHwyfHxsdXh1cnklMjBkZXJtYXRvbG9neSUyMGNsaW5pYyUyMGZlbWFsZSUyMGRvY3RvciUyMGNvbnN1bHRhdGlvbnxlbnwwfHx8fDE3NzI5OTI5Mjh8MA&ixlib=rb-4.1.0&q=85"
                  alt="Cosmetology"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2D4A3E]/90 via-[#2D4A3E]/20 to-transparent" />
                <div className="absolute bottom-0 left-0 p-8">
                  <Heart className="w-5 h-5 text-[#D4A373] mb-2" />
                  <h3 className="text-xl text-[#F5F5F0] mb-1">Cosmetology</h3>
                  <p className="text-xs text-[#F5F5F0]/60 font-sans">Dermabrasion, Mesotherapy, Peels</p>
                </div>
              </div>
            </motion.div>

            {/* CTA Card */}
            <motion.div
              {...stagger}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="lg:col-span-2 bg-[#2D4A3E] p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
            >
              <div>
                <h3 className="text-2xl text-[#F5F5F0] mb-2">50+ Advanced Treatments</h3>
                <p className="text-sm text-[#F5F5F0]/60 font-sans">
                  From laser therapies to hair transplants — experience world-class care
                </p>
              </div>
              <Link
                to="/services"
                data-testid="all-services-link"
                className="shrink-0 bg-[#D4A373] text-white px-8 py-4 font-sans uppercase tracking-widest text-xs hover:bg-[#C09363] transition-all duration-500"
              >
                View All Services
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Strip */}
      <section data-testid="about-strip" className="bg-[#2D4A3E] py-24 md:py-32">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div {...fadeUp}>
              <img
                src="https://images.unsplash.com/photo-1683348858689-f4e10994804d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTF8MHwxfHNlYXJjaHwzfHxsdXh1cnklMjBkZXJtYXRvbG9neSUyMGNsaW5pYyUyMGZlbWFsZSUyMGRvY3RvciUyMGNvbnN1bHRhdGlvbnxlbnwwfHx8fDE3NzI5OTI5Mjh8MA&ixlib=rb-4.1.0&q=85"
                alt="Dr. Kathyayani consultation"
                className="w-full h-[500px] object-cover"
              />
            </motion.div>

            <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.2 }}>
              <span className="text-xs uppercase tracking-[0.3em] font-sans text-[#D4A373] block mb-4">
                Meet Your Doctor
              </span>
              <h2 className="text-4xl md:text-5xl tracking-tight text-[#F5F5F0] mb-8">
                Dr. Kathyayani A
              </h2>
              <p className="text-base text-[#F5F5F0]/70 font-sans leading-relaxed mb-6">
                An acclaimed Dermatologist, Cosmetologist, and Trichologist with an MD in Dermatology from Maharajah Institute 
                of Medical Sciences. With 14 years of clinical experience and a 98% patient recommendation rate, 
                Dr. Kathyayani combines medical precision with aesthetic artistry.
              </p>

              <div className="grid grid-cols-2 gap-6 mb-8">
                {[
                  { icon: Award, label: "MD Dermatology, MBBS" },
                  { icon: Shield, label: "APMC Registered" },
                  { icon: Clock, label: "14 Years Experience" },
                  { icon: Star, label: "98% Recommended" },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <item.icon className="w-5 h-5 text-[#D4A373] mt-0.5 shrink-0" />
                    <span className="text-sm text-[#F5F5F0]/80 font-sans">{item.label}</span>
                  </div>
                ))}
              </div>

              <Link
                to="/about"
                data-testid="about-more-link"
                className="inline-flex items-center gap-3 bg-transparent border border-[#F5F5F0]/30 text-[#F5F5F0] px-8 py-4 font-sans uppercase tracking-widest text-xs hover:bg-[#F5F5F0] hover:text-[#2D4A3E] transition-all duration-500"
              >
                Learn More
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section data-testid="why-choose-us" className="py-24 md:py-32">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div {...fadeUp} className="mb-16">
            <span className="text-xs uppercase tracking-[0.3em] font-sans text-[#D4A373] block mb-4">Why Skin Studio</span>
            <h2 className="text-4xl md:text-5xl tracking-tight text-[#2C3E30]">
              Excellence in Every<br /><span className="italic">Detail</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Award, title: "Board Certified", desc: "MD Dermatology with advanced training in cosmetic procedures" },
              { icon: Shield, title: "Safe Procedures", desc: "FDA-approved equipment and internationally certified protocols" },
              { icon: Star, title: "Proven Results", desc: "689+ verified patient stories with 98% recommendation rate" },
              { icon: Clock, title: "Personalized Care", desc: "Thorough consultations with customized treatment plans" },
            ].map((item, i) => (
              <motion.div
                key={i}
                {...stagger}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="bg-white/50 backdrop-blur-sm border border-[#E2E0D9] p-8 hover:border-[#2D4A3E]/30 transition-colors duration-300 group"
              >
                <div className="w-12 h-12 bg-[#2D4A3E] flex items-center justify-center mb-6 group-hover:bg-[#D4A373] transition-colors duration-300">
                  <item.icon className="w-5 h-5 text-[#F5F5F0]" />
                </div>
                <h3 className="text-lg text-[#2C3E30] mb-3">{item.title}</h3>
                <p className="text-sm text-[#5C6B5F] font-sans leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section data-testid="testimonials-section" className="py-24 md:py-32 bg-[#F0EFE9]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div {...fadeUp} className="mb-16 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <span className="text-xs uppercase tracking-[0.3em] font-sans text-[#D4A373] block mb-4">Patient Stories</span>
              <h2 className="text-4xl md:text-5xl tracking-tight text-[#2C3E30]">
                Voices of <span className="italic">Trust</span>
              </h2>
            </div>
            <Link
              to="/book"
              data-testid="testimonials-book-btn"
              className="inline-flex items-center gap-3 bg-[#2D4A3E] text-[#F5F5F0] px-8 py-4 font-sans uppercase tracking-widest text-xs hover:bg-[#1A2F26] transition-all duration-500 self-start"
            >
              Book Your Visit
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.slice(0, 6).map((t, i) => (
              <motion.div
                key={i}
                {...stagger}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="bg-white/70 backdrop-blur-sm border border-[#E2E0D9] p-8 hover:border-[#2D4A3E]/30 transition-colors duration-300"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} className="w-3.5 h-3.5 fill-[#D4A373] text-[#D4A373]" />
                  ))}
                </div>
                <p className="text-sm text-[#2C3E30] font-sans leading-relaxed mb-6">"{t.text}"</p>
                <div className="flex items-center justify-between pt-4 border-t border-[#E2E0D9]">
                  <div>
                    <p className="text-xs font-sans font-medium text-[#2C3E30]">{t.name}</p>
                    <p className="text-xs text-[#5C6B5F] font-sans">{t.treatment}</p>
                  </div>
                  <span className="text-xs text-[#5C6B5F] font-sans">{t.date}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section data-testid="cta-section" className="py-24 md:py-32">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 text-center">
          <motion.div {...fadeUp}>
            <span className="text-xs uppercase tracking-[0.3em] font-sans text-[#D4A373] block mb-6">Ready to Begin?</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl tracking-tight text-[#2C3E30] mb-8 max-w-3xl mx-auto">
              Your Journey to<br />
              <span className="font-accent italic">Radiant Skin</span> Starts Here
            </h2>
            <p className="text-base text-[#5C6B5F] font-sans max-w-xl mx-auto mb-10">
              Book a consultation with Dr. Kathyayani and discover personalized treatments 
              designed for your unique needs. Walk-ins welcome.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/book"
                data-testid="cta-book-btn"
                className="inline-flex items-center gap-3 bg-[#2D4A3E] text-[#F5F5F0] px-10 py-5 font-sans uppercase tracking-widest text-xs hover:bg-[#1A2F26] transition-all duration-500"
              >
                Book Appointment
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                data-testid="cta-contact-btn"
                className="inline-flex items-center gap-3 bg-transparent border border-[#2C3E30] text-[#2C3E30] px-10 py-5 font-sans uppercase tracking-widest text-xs hover:bg-[#2C3E30] hover:text-[#F5F5F0] transition-all duration-500"
              >
                Get in Touch
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
