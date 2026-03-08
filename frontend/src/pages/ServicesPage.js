import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Clock, Sparkles, Scissors, Heart } from "lucide-react";
import axios from "axios";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
};

const categoryIcons = {
  skin: Sparkles,
  hair: Scissors,
  cosmetology: Heart,
};

const categoryImages = {
  skin: "https://images.unsplash.com/photo-1599682944574-fb759bf5d9d3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjV8MHwxfHNlYXJjaHw0fHx3b21hbiUyMGZhY2UlMjBnbG93aW5nJTIwc2tpbiUyMGJlYXV0eSUyMGNsb3NlJTIwdXB8ZW58MHx8fHwxNzcyOTkyOTI5fDA&ixlib=rb-4.1.0&q=85",
  hair: "https://images.unsplash.com/photo-1551945329-249a18a5ea8a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjV8MHwxfHNlYXJjaHwzfHx3b21hbiUyMGZhY2UlMjBnbG93aW5nJTIwc2tpbiUyMGJlYXV0eSUyMGNsb3NlJTIwdXB8ZW58MHx8fHwxNzcyOTkyOTI5fDA&ixlib=rb-4.1.0&q=85",
  cosmetology: "https://images.unsplash.com/photo-1679581356089-e65ea18c7f61?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTF8MHwxfHNlYXJjaHwyfHxsdXh1cnklMjBkZXJtYXRvbG9neSUyMGNsaW5pYyUyMGZlbWFsZSUyMGRvY3RvciUyMGNvbnN1bHRhdGlvbnxlbnwwfHx8fDE3NzI5OTI5Mjh8MA&ixlib=rb-4.1.0&q=85",
};

export default function ServicesPage() {
  const [categories, setCategories] = useState([]);
  const [activeTab, setActiveTab] = useState("skin");

  useEffect(() => {
    axios.get(`${API}/services`).then((res) => {
      setCategories(res.data.categories);
    }).catch(console.error);
  }, []);

  const activeCategory = categories.find((c) => c.id === activeTab);

  return (
    <main data-testid="services-page">
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div {...fadeUp}>
            <span className="text-xs uppercase tracking-[0.3em] font-sans text-[#D4A373] block mb-4">What We Offer</span>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl tracking-tight text-[#2C3E30] leading-[1.05] mb-6">
              Our Services
            </h1>
            <p className="text-base md:text-lg text-[#5C6B5F] font-sans max-w-xl">
              Comprehensive dermatology, hair, and cosmetic treatments tailored to your unique needs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="pb-24 md:pb-32">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          {/* Tabs */}
          <motion.div {...fadeUp} className="flex flex-wrap gap-4 mb-16">
            {categories.map((cat) => {
              const Icon = categoryIcons[cat.id] || Sparkles;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  data-testid={`tab-${cat.id}`}
                  className={`flex items-center gap-3 px-8 py-4 text-xs uppercase tracking-widest font-sans transition-all duration-300 ${
                    activeTab === cat.id
                      ? "bg-[#2D4A3E] text-[#F5F5F0]"
                      : "border border-[#E2E0D9] text-[#2C3E30] hover:border-[#2D4A3E]/30"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {cat.name}
                </button>
              );
            })}
          </motion.div>

          {/* Active Category */}
          {activeCategory && (
            <div className="grid lg:grid-cols-5 gap-8">
              {/* Image */}
              <motion.div
                key={activeTab + "-image"}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="lg:col-span-2"
              >
                <img
                  src={categoryImages[activeTab]}
                  alt={activeCategory.name}
                  className="w-full h-[400px] lg:h-full object-cover"
                />
              </motion.div>

              {/* Treatments List */}
              <div className="lg:col-span-3">
                <motion.div
                  key={activeTab + "-content"}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <h2 className="text-3xl md:text-4xl tracking-tight text-[#2C3E30] mb-3">{activeCategory.name}</h2>
                  <p className="text-sm text-[#5C6B5F] font-sans mb-8">{activeCategory.description}</p>

                  <div className="space-y-0">
                    {activeCategory.treatments.map((t, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: i * 0.05 }}
                        className="border-b border-[#E2E0D9] py-6 group hover:bg-[#F0EFE9]/50 px-4 -mx-4 transition-colors"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <h4 className="text-base font-sans font-medium text-[#2C3E30] mb-1 group-hover:text-[#2D4A3E]">
                              {t.name}
                            </h4>
                            <p className="text-sm text-[#5C6B5F] font-sans">{t.description}</p>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-[#5C6B5F] font-sans shrink-0">
                            <Clock className="w-3.5 h-3.5" />
                            {t.duration}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  <div className="mt-10">
                    <Link
                      to="/book"
                      data-testid="services-book-btn"
                      className="inline-flex items-center gap-3 bg-[#2D4A3E] text-[#F5F5F0] px-8 py-4 font-sans uppercase tracking-widest text-xs hover:bg-[#1A2F26] transition-all duration-500"
                    >
                      Book This Treatment
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Consultation Fee */}
      <section className="py-20 bg-[#2D4A3E]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 text-center">
          <motion.div {...fadeUp}>
            <span className="text-xs uppercase tracking-[0.3em] font-sans text-[#D4A373] block mb-4">Consultation</span>
            <h2 className="text-4xl md:text-5xl tracking-tight text-[#F5F5F0] mb-4">
              Starting at <span className="font-accent italic text-[#D4A373]">&#8377;400</span>
            </h2>
            <p className="text-sm text-[#F5F5F0]/60 font-sans mb-8 max-w-md mx-auto">
              Comprehensive consultation with personalized treatment plan. No booking fee — pay only at the clinic.
            </p>
            <Link
              to="/book"
              data-testid="services-cta-book"
              className="inline-flex items-center gap-3 bg-[#D4A373] text-white px-10 py-5 font-sans uppercase tracking-widest text-xs hover:bg-[#C09363] transition-all duration-500"
            >
              Schedule Your Visit
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
