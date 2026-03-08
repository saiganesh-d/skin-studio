import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Award, GraduationCap, Shield, Clock, Star, Users, ArrowRight, BadgeCheck } from "lucide-react";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
};

export default function AboutPage() {
  return (
    <main data-testid="about-page">
      {/* Hero */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div {...fadeUp}>
            <span className="text-xs uppercase tracking-[0.3em] font-sans text-[#D4A373] block mb-4">About</span>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl tracking-tight text-[#2C3E30] leading-[1.05]">
              Dr. Kathyayani A
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Profile Section */}
      <section className="pb-24 md:pb-32">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Image - 2 cols */}
            <motion.div {...fadeUp} className="lg:col-span-2">
              <img
                src="https://images.unsplash.com/photo-1683348858689-f4e10994804d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTF8MHwxfHNlYXJjaHwzfHxsdXh1cnklMjBkZXJtYXRvbG9neSUyMGNsaW5pYyUyMGZlbWFsZSUyMGRvY3RvciUyMGNvbnN1bHRhdGlvbnxlbnwwfHx8fDE3NzI5OTI5Mjh8MA&ixlib=rb-4.1.0&q=85"
                alt="Dr. Kathyayani A"
                className="w-full h-[600px] object-cover"
              />
            </motion.div>

            {/* Content - 3 cols */}
            <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.15 }} className="lg:col-span-3">
              <div className="flex flex-wrap gap-3 mb-8">
                {["Dermatologist", "Cosmetologist", "Trichologist", "Aesthetic Dermatologist", "Hair Transplant Surgeon", "Dermatosurgeon"].map((spec) => (
                  <span
                    key={spec}
                    className="text-xs uppercase tracking-[0.15em] font-sans text-[#2D4A3E] border border-[#2D4A3E]/20 px-4 py-2"
                  >
                    {spec}
                  </span>
                ))}
              </div>

              <p className="text-base md:text-lg text-[#5C6B5F] font-sans leading-relaxed mb-6">
                Dr. Kathyayani A is an acclaimed dermatologist based in MVP Colony, Visakhapatnam, with over 14 years 
                of clinical experience in dermatology, cosmetology, and trichology. She is the founder of 
                <strong className="text-[#2C3E30]"> Skin Studio</strong> — a premier clinic dedicated to delivering world-class 
                skin, hair, and aesthetic treatments.
              </p>

              <p className="text-base md:text-lg text-[#5C6B5F] font-sans leading-relaxed mb-8">
                With an MD in Dermatology, Venereology & Leprosy from Maharajah Institute of Medical Sciences, 
                Dr. Kathyayani combines deep medical knowledge with the latest cosmetic techniques. Her patient-first 
                approach and attention to detail have earned her a remarkable 98% recommendation rate from 689+ patients.
              </p>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10 py-8 border-y border-[#E2E0D9]">
                {[
                  { icon: Clock, value: "14+", label: "Years" },
                  { icon: Users, value: "689+", label: "Patients" },
                  { icon: Star, value: "98%", label: "Rating" },
                  { icon: Award, value: "50+", label: "Treatments" },
                ].map((stat, i) => (
                  <div key={i} className="text-center">
                    <stat.icon className="w-5 h-5 text-[#D4A373] mx-auto mb-2" />
                    <div className="text-2xl font-accent text-[#2D4A3E]">{stat.value}</div>
                    <div className="text-xs uppercase tracking-[0.15em] text-[#5C6B5F] font-sans mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>

              <Link
                to="/book"
                data-testid="about-book-btn"
                className="inline-flex items-center gap-3 bg-[#2D4A3E] text-[#F5F5F0] px-8 py-4 font-sans uppercase tracking-widest text-xs hover:bg-[#1A2F26] transition-all duration-500"
              >
                Book Consultation
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Education & Credentials */}
      <section className="py-24 md:py-32 bg-[#2D4A3E]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div {...fadeUp} className="mb-16">
            <span className="text-xs uppercase tracking-[0.3em] font-sans text-[#D4A373] block mb-4">Credentials</span>
            <h2 className="text-4xl md:text-5xl tracking-tight text-[#F5F5F0]">
              Education & <span className="italic">Registrations</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: GraduationCap,
                title: "MD — Dermatology, Venereology & Leprosy",
                subtitle: "Maharajah Institute of Medical Sciences, Vizianagaram",
                year: "2018",
              },
              {
                icon: GraduationCap,
                title: "MBBS",
                subtitle: "Dr. NTR University of Health Sciences, Andhra Pradesh",
                year: "2012",
              },
              {
                icon: BadgeCheck,
                title: "Medical Registration",
                subtitle: "APMC/FMR/82548 — Andhra Pradesh Medical Council",
                year: "2018",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="border border-[#F5F5F0]/10 p-8 hover:border-[#D4A373]/30 transition-colors duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <item.icon className="w-6 h-6 text-[#D4A373]" />
                  <span className="text-xs font-sans text-[#F5F5F0]/40">{item.year}</span>
                </div>
                <h3 className="text-lg text-[#F5F5F0] mb-2">{item.title}</h3>
                <p className="text-sm text-[#F5F5F0]/60 font-sans">{item.subtitle}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Clinic Gallery */}
      <section className="py-24 md:py-32">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div {...fadeUp} className="mb-16">
            <span className="text-xs uppercase tracking-[0.3em] font-sans text-[#D4A373] block mb-4">Our Space</span>
            <h2 className="text-4xl md:text-5xl tracking-tight text-[#2C3E30]">
              The <span className="italic">Clinic</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            <motion.img
              {...fadeUp}
              src="https://images.unsplash.com/photo-1629909613638-0e4a1fad8f81?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTF8MHwxfHNlYXJjaHw0fHxsdXh1cnklMjBkZXJtYXRvbG9neSUyMGNsaW5pYyUyMGZlbWFsZSUyMGRvY3RvciUyMGNvbnN1bHRhdGlvbnxlbnwwfHx8fDE3NzI5OTI5Mjh8MA&ixlib=rb-4.1.0&q=85"
              alt="Skin Studio Interior"
              className="w-full h-[400px] object-cover"
            />
            <motion.div
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.15 }}
              className="bg-[#F0EFE9] p-10 flex flex-col justify-center"
            >
              <h3 className="text-2xl text-[#2C3E30] mb-4">Skin Studio</h3>
              <p className="text-sm text-[#5C6B5F] font-sans leading-relaxed mb-4">
                Located near Tirumala Vijaya Hospital in MVP Colony, our clinic features state-of-the-art 
                equipment, a hygienic environment, and a welcoming atmosphere designed for your comfort.
              </p>
              <div className="space-y-2 mb-6">
                <p className="text-sm text-[#2C3E30] font-sans flex items-center gap-2">
                  <Shield className="w-4 h-4 text-[#D4A373]" /> FDA-approved equipment
                </p>
                <p className="text-sm text-[#2C3E30] font-sans flex items-center gap-2">
                  <Star className="w-4 h-4 text-[#D4A373]" /> 5.0 rated on Practo
                </p>
                <p className="text-sm text-[#2C3E30] font-sans flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#D4A373]" /> Open 7 days a week
                </p>
              </div>
              <Link
                to="/contact"
                data-testid="about-contact-link"
                className="inline-flex items-center gap-2 text-[#D4A373] text-xs uppercase tracking-[0.2em] font-sans hover:text-[#2D4A3E] transition-colors"
              >
                Get Directions <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
