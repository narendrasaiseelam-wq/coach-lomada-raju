import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Medal,
  ShieldCheck,
  Trophy,
  Users,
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
    }, 2800);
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
    <section id="home" className="relative bg-[#EFEFEF] border-b border-[#E2E2E6] scroll-mt-32">
      {/* Top Executive Hero Banner (#1C1C21 Deep Graphite + Warm Copper Ambient Glow) */}
      <div className="relative bg-[#1C1C21] text-white overflow-hidden pt-10 lg:pt-12 pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(180,83,9,0.22),transparent_55%)]"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Clean Visual Hierarchy */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="lg:col-span-6 flex flex-col"
            >
              {/* Eyebrow */}
              <div className="flex items-center gap-3 mb-3">
                <span className="h-[2px] w-8 bg-[#F59E0B]" />
                <p className="text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase text-[#F59E0B]">
                  International Coach | Olympic, Paralympic &amp; VIP Performance
                </p>
              </div>

              {/* Main Display Title */}
              <h1 className="font-editorial text-5xl sm:text-6xl font-black uppercase tracking-tight text-white leading-[0.92] mb-2.5">
                {coachProfile.fullName}
              </h1>

              {/* Bold Subheadline in Warm Burnt Copper */}
              <p className="text-lg sm:text-xl font-bold text-[#D97706] leading-snug mb-4">
                International Strength &amp; Conditioning Coach
              </p>

              {/* Concise 3-Line Summary */}
              <p className="text-slate-300 text-base leading-relaxed max-w-xl mb-6">
                15+ years of experience in elite sports performance&mdash;conditioning India&rsquo;s Olympic &amp; World Champions, guiding VIPs &amp; leaders at Dhwajam Centre, and bringing 13 years of international track discipline.
              </p>

              {/* 3 Horizontal Icon Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-3 border-y border-white/15 py-4 mb-7 gap-4 sm:gap-0 sm:divide-x sm:divide-white/15">
                <div className="flex items-center gap-3 sm:pr-4">
                  <span className="w-9 h-9 rounded-xl bg-[#B45309] text-white flex items-center justify-center shrink-0 shadow-xs">
                    <Trophy className="w-4 h-4" />
                  </span>
                  <span className="text-xs font-bold text-white leading-snug">
                    15+ Years Experience
                  </span>
                </div>

                <div className="flex items-center gap-3 sm:px-4">
                  <span className="w-9 h-9 rounded-xl bg-[#B45309] text-white flex items-center justify-center shrink-0 shadow-xs">
                    <Medal className="w-4 h-4" />
                  </span>
                  <span className="text-xs font-bold text-white leading-snug">
                    Olympic &amp; Paralympic Exposure
                  </span>
                </div>

                <div className="flex items-center gap-3 sm:pl-4">
                  <span className="w-9 h-9 rounded-xl bg-[#B45309] text-white flex items-center justify-center shrink-0 shadow-xs">
                    <Users className="w-4 h-4" />
                  </span>
                  <span className="text-xs font-bold text-white leading-snug">
                    Elite &amp; 1-on-1 Coaching
                  </span>
                </div>
              </div>

              {/* 2 Clean CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3.5">
                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => scrollToSection("about")}
                  className="inline-flex items-center gap-2 bg-[#B45309] hover:bg-[#92400E] text-white px-6 py-3.5 rounded-xl text-xs sm:text-sm font-bold tracking-wider uppercase shadow-md transition-all cursor-pointer"
                >
                  <span>Know My Journey</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => scrollToSection("archive")}
                  className="inline-flex items-center gap-2 border border-white/30 hover:bg-white/10 text-white px-6 py-3.5 rounded-xl text-xs sm:text-sm font-bold tracking-wider uppercase transition-all cursor-pointer"
                >
                  <span>My Achievements</span>
                </motion.button>
              </div>
            </motion.div>

            {/* Right Column: Smooth 2.8s Auto-Playing Slideshow With Ken Burns & Crossfade */}
            <motion.div
              ref={portraitWrapperRef}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
              style={{ y: portraitY }}
              className="lg:col-span-6 relative flex justify-center lg:justify-end"
            >
              <div
                className="w-full max-w-[540px] rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-[#141418]"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
              >
                <div className="relative h-[370px] sm:h-[420px] w-full overflow-hidden bg-[#141418] group">
                  {HERO_SLIDES.map((slide, idx) => {
                    const isActive = idx === activeSlide;
                    return (
                      <div
                        key={slide.src}
                        className={`absolute inset-0 overflow-hidden transition-opacity duration-700 ease-in-out ${
                          isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                        }`}
                      >
                        {/* Ambient Background Layer */}
                        <img
                          src={slide.src}
                          alt=""
                          aria-hidden="true"
                          className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-45 brightness-75"
                        />
                        {/* Main 100% Uncropped Photo Layer + Subtle Ken Burns */}
                        <img
                          src={slide.src}
                          alt={slide.alt}
                          className={`relative z-10 w-full h-full object-contain transition-transform duration-[2800ms] ease-out ${
                            isActive ? "scale-[1.03]" : "scale-100"
                          }`}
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
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-[#1C1C21]/80 hover:bg-[#B45309] text-white border border-white/15 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
                    aria-label="Next highlight photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-[#1C1C21]/80 hover:bg-[#B45309] text-white border border-white/15 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Compact Bottom Caption Bar */}
                <div className="bg-[#1C1C21] text-[#EFEFEF] px-4 py-3.5 sm:px-5 border-t border-white/10 space-y-2.5">
                  <div className="flex items-start gap-3 min-h-[48px]">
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

                  {/* Progress Dots + Slide Counter */}
                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/10">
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
                    <span className="text-[10px] font-bold tracking-[0.14em] uppercase text-white/60">
                      {activeSlide + 1} / {HERO_SLIDES.length}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Floating White 7-Affiliation Dock Overlapping Bottom Edge of Hero + Stat Strip Below */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pb-10">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="-mt-14 relative z-20 bg-white rounded-2xl shadow-xl border border-[#E2E2E6] p-4 md:p-5 mb-6"
        >
          <div className="flex flex-col xl:flex-row xl:items-center gap-4">
            <div className="xl:w-44 shrink-0 border-b xl:border-b-0 xl:border-r border-[#E2E2E6] pb-3 xl:pb-0 xl:pr-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#B45309] leading-snug">
                Affiliations &amp; Associations
              </p>
              <p className="text-[11px] text-[#4A4A52] mt-0.5">
                Click any crest to view full role
              </p>
            </div>

            <div className="flex-1 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
              {affiliationsData.map((org) => (
                <button
                  key={org.id}
                  type="button"
                  onClick={() => setActiveAffiliationId(org.id)}
                  className="group flex flex-col items-center text-center gap-1.5 bg-[#EFEFEF]/45 hover:bg-white rounded-xl border border-[#E2E2E6] px-2.5 py-2.5 cursor-pointer hover:border-[#B45309] hover:shadow-md transition-all"
                  title={`View Coach Lomada Raju's role with ${org.fullName}`}
                >
                  <div className="w-11 h-11 rounded-lg bg-white border border-[#E2E2E6] p-1 flex items-center justify-center shrink-0">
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
          </div>
        </motion.div>

        {/* 4-Column Stat Strip Below the Dock */}
        <div className="rounded-2xl border border-[#E2E2E6] bg-white shadow-xs overflow-hidden">
          <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E2E2E6]">
            {keyHighlights.map((item) => (
              <div key={item.label} className="p-4 sm:px-5 sm:py-4">
                <div className="font-editorial font-extrabold text-xl sm:text-2xl text-[#1C1C21] tracking-tight leading-none mb-1 tabular-nums whitespace-nowrap">
                  <AnimatedMetric value={item.metric} />
                </div>
                <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#B45309] mb-0.5">
                  {item.label}
                </div>
                <div className="text-xs text-[#4A4A52] leading-snug">
                  {item.detail}
                </div>
              </div>
            ))}
          </div>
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
