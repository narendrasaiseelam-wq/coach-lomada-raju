import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useScroll, useTransform } from "framer-motion";
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Medal,
  ShieldCheck,
} from "lucide-react";
import { affiliationsData, coachProfile, keyHighlights } from "../data/portfolioData";
import AffiliationModal from "./AffiliationModal";

const HERO_SLIDES = [
  {
    src: "/images/hero-portrait-blazer.jpg",
    objectPos: "object-[50%_15%]",
    tag: "OLYMPIC & NATIONAL CREDENTIAL",
    line: "Indian National & Olympic Badminton S&C Coach • BAI, SAI & NIS Certified",
    alt: "Coach Lomada Raju in Team India blazer on the badminton court",
  },
  {
    src: "/images/hero-slides/02-pv-sindhu-gym.jpg",
    objectPos: "object-[50%_20%]",
    tag: "OLYMPIC CONDITIONING",
    line: "1-on-1 Olympic Strength & Conditioning with Two-Time Medallist P.V. Sindhu",
    alt: "Coach Lomada Raju with two-time Olympic medallist P.V. Sindhu in the gym",
  },
  {
    src: "/images/hero-slides/03-srikanth-sag-gold.jpg",
    objectPos: "object-[50%_15%]",
    tag: "13TH SOUTH ASIAN GAMES • GOLD",
    line: "Gold Medal Podium with Former World No. 1 Kidambi Srikanth",
    alt: "Coach Lomada Raju and Kidambi Srikanth on the South Asian Games Gold Medal podium",
  },
  {
    src: "/images/governor-raj-bhavan-felicitation.jpg",
    objectPos: "object-center",
    tag: "RAJ BHAVAN FELICITATION",
    line: "Honoured by the Hon'ble Governor of Telangana for Conditioning World Champions P.V. Sindhu & Manasi Joshi",
    alt: "Coach Lomada Raju honoured with a ceremonial shawl by the Hon'ble Governor of Telangana at Raj Bhavan alongside P.V. Sindhu and Manasi Joshi",
  },
  {
    src: "/images/hero-slides/04-wuhan-2017.jpg",
    objectPos: "object-center",
    tag: "BADMINTON ASIA CHAMPIONSHIPS",
    line: "Team India S&C Coach at the 2017 Asian Championships in Wuhan, China",
    alt: "Coach Lomada Raju as Team India S&C Coach at the 2017 Badminton Asia Championships in Wuhan",
  },
  {
    src: "/images/hero-slides/05-gopichand-camp.jpg",
    objectPos: "object-[50%_20%]",
    tag: "NATIONAL ELITE CAMP",
    line: "Conditioning Session with Chief Coach Pullela Gopichand & National Squad",
    alt: "Coach Lomada Raju with Chief Coach Pullela Gopichand and the Indian National Squad",
  },
  {
    src: "/images/hero-slides/06-satwik-chirag.jpg",
    objectPos: "object-[50%_15%]",
    tag: "WORLD DOUBLES CHAMPIONS",
    line: "Court-Side Training with Asian Games Champions Satwik & Chirag",
    alt: "Coach Lomada Raju with Asian Games champions Satwiksairaj Rankireddy and Chirag Shetty",
  },
  {
    src: "/images/hero-slides/07-indian-team-blue.jpg",
    objectPos: "object-[50%_20%]",
    tag: "THOMAS & UBER CUP COACH",
    line: "Indian National Badminton Squad — International Tour S&C Coach",
    alt: "Coach Lomada Raju with the Indian National Badminton Squad as International Tour S&C Coach",
  },
  {
    src: "/images/hero-slides/08-ccl-karnataka-dycm.jpg",
    objectPos: "object-[50%_25%]",
    tag: "CELEBRITY CRICKET LEAGUE",
    line: "Telugu Warriors Squad Reception with Hon'ble Karnataka DyCM D.K. Shivakumar",
    alt: "Coach Lomada Raju and Telugu Warriors squad with Karnataka DyCM D.K. Shivakumar",
  },
  {
    src: "/images/hero-slides/09-ccl-nagarjuna.jpg",
    objectPos: "object-[50%_15%]",
    tag: "TELUGU WARRIORS • HEAD S&C",
    line: "Match-Day Readiness with Telugu Warriors Mentor Akkineni Nagarjuna",
    alt: "Coach Lomada Raju with Telugu Warriors mentor Akkineni Nagarjuna",
  },
];

function AnimatedMetric({ value }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!isInView) return;

    if (value === "15+") {
      const controls = animate(0, 15, {
        duration: 1.2,
        ease: "easeOut",
        onUpdate: (latest) => setDisplay(`${Math.round(latest)}+`),
      });
      return () => controls.stop();
    }

    if (value === "98") {
      const controls = animate(0, 98, {
        duration: 1.3,
        ease: "easeOut",
        onUpdate: (latest) => setDisplay(`${Math.round(latest)}`),
      });
      return () => controls.stop();
    }

    if (value === "3:16.43") {
      const controls = animate(0, 196.43, {
        duration: 1.4,
        ease: "easeOut",
        onUpdate: (latest) => {
          const mins = Math.floor(latest / 60);
          const secs = (latest % 60).toFixed(2).padStart(5, "0");
          setDisplay(`${mins}:${secs}`);
        },
      });
      return () => controls.stop();
    }
  }, [isInView, value]);

  return <span ref={ref}>{display}</span>;
}

export default function Hero() {
  const [activeAffiliationId, setActiveAffiliationId] = useState(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const portraitWrapperRef = useRef(null);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 2500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const currentSlide = HERO_SLIDES[activeSlide];
  const { scrollYProgress } = useScroll({
    target: portraitWrapperRef,
    offset: ["start end", "end start"],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [-10, 14]);

  const scrollToSection = (id, yOffset = -84) => {
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative bg-[#EFEFEF] border-b border-[#E2E2E6] overflow-hidden scroll-mt-32"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-4 lg:pt-5 pb-10">
        {/* Top Bar: Interactive National & League Affiliations (7 Official Logos) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="pb-4 mb-5 border-b border-[#E2E2E6]"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#4A4A52] mb-2.5">
            National &amp; League Affiliations &bull; Click any crest to view full experience
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
            {affiliationsData.map((org) => (
              <button
                key={org.id}
                type="button"
                onClick={() => setActiveAffiliationId(org.id)}
                className="group flex flex-col items-center text-center gap-1.5 bg-white rounded-2xl border border-[#E2E2E6] px-2.5 py-2.5 shadow-xs cursor-pointer hover:border-[#B45309] hover:shadow-md transition-all"
                title={`View Coach Lomada Raju's role with ${org.fullName}`}
              >
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-white border border-[#E2E2E6] p-1 flex items-center justify-center shrink-0">
                  <img
                    src={org.logo}
                    alt={`Coach Lomada Raju — ${org.fullName} official affiliation emblem`}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="space-y-0.5">
                  <span className="block text-[11px] font-bold text-[#1C1C21] leading-tight">
                    {org.shortName}
                  </span>
                  <span className="inline-flex items-center gap-0.5 text-[9px] font-bold uppercase tracking-[0.12em] text-[#B45309] group-hover:text-[#92400E] transition-colors">
                    <span>View Role</span>
                    <ArrowUpRight className="w-2.5 h-2.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Visual-First Hierarchy, Callouts, Audience Pills & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="lg:col-span-6 flex flex-col"
          >
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-2.5">
              <span className="h-[2px] w-8 bg-[#B45309]" />
              <p className="text-xs sm:text-[13px] font-bold tracking-[0.2em] uppercase text-[#B45309]">
                International Strength &amp; Conditioning Coach
              </p>
            </div>

            {/* Massive Condensed Display Headline */}
            <h1 className="font-editorial font-extrabold uppercase text-[#1C1C21] text-[3.5rem] sm:text-[4.75rem] xl:text-[5.5rem] leading-[0.88] tracking-[-0.02em] mb-3">
              {coachProfile.fullName}
            </h1>

            {/* Signature Angled Brand Ribbon */}
            <div className="mb-4">
              <span className="inline-block -skew-x-6 bg-[#B45309] text-white px-4 py-1.5 rounded-md shadow-xs">
                <span className="inline-block skew-x-6 text-xs sm:text-sm font-bold italic tracking-wide">
                  15+ Years of Excellence in Elite Sports Performance
                </span>
              </span>
            </div>

            {/* 2 Visual Icon Callout Rows */}
            <div className="space-y-2.5 mb-4">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-[#1C1C21] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <Medal className="w-4 h-4 text-[#F59E0B]" />
                </span>
                <p className="text-xs sm:text-sm font-semibold text-[#1C1C21] leading-snug">
                  International Olympic &amp; Paralympic Badminton Strength &amp; Conditioning Coach
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-[#1C1C21] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <Activity className="w-4 h-4 text-[#F59E0B]" />
                </span>
                <p className="text-xs sm:text-sm font-semibold text-[#1C1C21] leading-snug">
                  One-on-One Athletic Conditioning &amp; Pain-Free Performance at Dhwajam Centre, Hyderabad
                </p>
              </div>
            </div>

            {/* Concise 2-Line First-Person Intro */}
            <p className="text-xs sm:text-sm text-[#4A4A52] leading-relaxed max-w-2xl mb-4">
              I am Lomada Raju, an M.Sc. in Yoga postgraduate and International S&amp;C Coach&mdash;bridging 13 years on the track with elite sports science for Olympians, leaders, and everyday individuals.
            </p>

            {/* 3 Audience Quick-Path Pills */}
            <div className="flex flex-wrap gap-2 mb-5">
              <button
                type="button"
                onClick={() => scrollToSection("champions")}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E2E6] bg-white hover:bg-[#1C1C21] hover:text-[#EFEFEF] hover:border-[#1C1C21] text-[#1C1C21] px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer shadow-2xs"
              >
                <span aria-hidden="true">🏅</span>
                <span>Athletes &amp; Olympians</span>
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("personal-coaching")}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E2E6] bg-white hover:bg-[#1C1C21] hover:text-[#EFEFEF] hover:border-[#1C1C21] text-[#1C1C21] px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer shadow-2xs"
              >
                <span aria-hidden="true">🛡️</span>
                <span>Ministers, IAS/IPS &amp; Celebrities</span>
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("personal-coaching")}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E2E6] bg-white hover:bg-[#1C1C21] hover:text-[#EFEFEF] hover:border-[#1C1C21] text-[#1C1C21] px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer shadow-2xs"
              >
                <span aria-hidden="true">🌱</span>
                <span>Parents, Students &amp; Pain Recovery</span>
              </button>
            </div>

            {/* Exact Required CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 mb-6">
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => scrollToSection("coaching")}
                className="inline-flex items-center gap-2 bg-[#B45309] hover:bg-[#92400E] text-[#EFEFEF] px-5 py-3 rounded-xl text-xs sm:text-sm font-bold tracking-wider uppercase shadow-sm hover:shadow-md transition-all cursor-pointer"
              >
                <span>Explore coaching</span>
                <ArrowDownRight className="w-4 h-4" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => scrollToSection("contact")}
                className="inline-flex items-center gap-2 bg-[#1C1C21] hover:bg-[#2A2A32] text-[#EFEFEF] px-5 py-3 rounded-xl text-xs sm:text-sm font-bold tracking-wider uppercase shadow-sm hover:shadow-md transition-all cursor-pointer"
              >
                <span>Contact coach</span>
                <ArrowUpRight className="w-4 h-4 text-[#F59E0B]" />
              </motion.button>
            </div>

            {/* Bottom 4-Column Metric Bar */}
            <div className="rounded-2xl border border-[#E2E2E6] bg-white shadow-xs overflow-hidden">
              <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E2E2E6]">
                {keyHighlights.map((item) => (
                  <div key={item.label} className="p-3 sm:px-3.5 sm:py-3.5">
                    <div className="font-editorial font-extrabold text-lg sm:text-xl text-[#1C1C21] tracking-tight leading-none mb-1 tabular-nums whitespace-nowrap">
                      <AnimatedMetric value={item.metric} />
                    </div>
                    <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#B45309] mb-0.5">
                      {item.label}
                    </div>
                    <div className="text-[11px] text-[#4A4A52] leading-snug">
                      {item.detail}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Edge-to-Edge Seamless Portrait Card */}
          <motion.div
            ref={portraitWrapperRef}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
            style={{ y: portraitY }}
            className="lg:col-span-6 relative flex justify-center lg:justify-end"
          >
            <div
              className="w-full max-w-[540px] rounded-2xl overflow-hidden border border-stone-200 shadow-xl bg-[#1C1C21]"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <div className="relative h-[440px] sm:h-[490px] w-full overflow-hidden bg-[#1C1C21] group">
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeSlide;
                  return (
                    <div
                      key={slide.src}
                      className={`absolute inset-0 overflow-hidden transition-all duration-700 ease-in-out ${
                        isActive
                          ? "opacity-100 scale-100 z-10"
                          : "opacity-0 scale-105 z-0 pointer-events-none"
                      }`}
                    >
                      {/* Ambient Background Layer */}
                      <img
                        src={slide.src}
                        alt=""
                        aria-hidden="true"
                        className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-45 brightness-75"
                      />
                      {/* Main 100% Uncropped Photo Layer */}
                      <img
                        src={slide.src}
                        alt={slide.alt}
                        className="relative z-10 w-full h-full object-contain transition-transform duration-700 ease-out"
                      />
                    </div>
                  );
                })}

                {/* Prev / Next Controls */}
                <button
                  type="button"
                  onClick={() =>
                    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                  }
                  aria-label="Previous highlight photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-[#1C1C21]/70 hover:bg-[#B45309] text-[#EFEFEF] border border-white/15 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
                  aria-label="Next highlight photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-[#1C1C21]/70 hover:bg-[#B45309] text-[#EFEFEF] border border-white/15 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Seamless Integrated Footer Bar */}
              <div className="bg-[#1C1C21] text-[#EFEFEF] p-4 sm:px-5 sm:py-4 border-t border-[#A67C52]/30 space-y-3">
                <div className="flex items-start gap-3 min-h-[54px]">
                  <ShieldCheck className="w-5 h-5 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#F59E0B] mb-0.5 truncate">
                      {currentSlide.tag}
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-[#EFEFEF] leading-snug line-clamp-2">
                      {currentSlide.line}
                    </p>
                  </div>
                </div>

                {/* Clickable Mini Progress Dots (1-9) */}
                <div className="flex items-center justify-between gap-2 pt-1 border-t border-white/10">
                  <div className="flex items-center gap-1.5">
                    {HERO_SLIDES.map((slide, idx) => {
                      const isActive = idx === activeSlide;
                      return (
                        <button
                          key={slide.src}
                          type="button"
                          onClick={() => setActiveSlide(idx)}
                          aria-label={`View slide ${idx + 1}: ${slide.tag}`}
                          className={`h-1.5 rounded-full transition-all cursor-pointer ${
                            isActive
                              ? "w-5 bg-[#F59E0B]"
                              : "w-1.5 bg-white/25 hover:bg-white/55"
                          }`}
                        />
                      );
                    })}
                  </div>
                  <span className="text-[10px] font-bold tracking-[0.14em] uppercase text-white/55">
                    {activeSlide + 1} / {HERO_SLIDES.length}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <AffiliationModal
        activeId={activeAffiliationId}
        onSelectOrg={setActiveAffiliationId}
        onClose={() => setActiveAffiliationId(null)}
      />
    </section>
  );
}
