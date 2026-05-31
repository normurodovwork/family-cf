/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence, useScroll, useSpring, useTransform, useInView, useMotionValue, animate } from "motion/react";
import {
  Calendar,
  MapPin,
  Phone,
  Instagram,
  ChevronRight,
  Clock,
  Zap,
  Trophy,
  Menu,
  X,
  Dumbbell,
  Target,
  CheckCircle2,
  Quote,
  ArrowRight,
  Facebook,
  Send
} from "lucide-react";
import { useState, useEffect, useRef, FormEvent } from "react";
import { translations } from "./translations";
import {
  fetchPrograms, fetchCoaches, fetchPricing, fetchGallery, submitApplication,
  transformPrograms, transformCoaches, transformPricing,
  type RawProgram, type RawCoach, type RawSubscriptionTier,
  type ProgramData, type CoachData, type PricingData,
} from "./api";

// --- Components ---

import logoSrc from "./assets/logo.png";

// Fixed scroll-progress bar — precise, industrial, pure motion
const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-accent-blue origin-left z-[60]"
    />
  );
};

// Brutalist running ticker
const Marquee = ({ items }: { items: string[] }) => {
  const row = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-white/5 bg-bg-secondary/30 py-6 select-none">
      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 24, ease: "linear", repeat: Infinity }}
      >
        {row.map((item, i) => (
          <span key={i} className="flex items-center">
            <span className="mx-8 text-3xl md:text-5xl font-display font-black uppercase tracking-tighter text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.25)' }}>
              {item}
            </span>
            <span className="h-2 w-2 bg-accent-blue rotate-45 shrink-0" />
          </span>
        ))}
      </motion.div>
    </div>
  );
};

// Count-up number that fires when scrolled into view
const AnimatedNumber = ({ value }: { value: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const motionVal = useMotionValue(0);

  // Split "500+" -> { num: 500, suffix: "+" }; non-numeric (e.g. "∞") render as-is
  const match = value.match(/^(\d+)(.*)$/);

  useEffect(() => {
    if (inView && match) {
      const controls = animate(motionVal, parseInt(match[1], 10), { duration: 1.4, ease: "easeOut" });
      const unsub = motionVal.on("change", (v) => {
        if (ref.current) ref.current.firstChild!.textContent = String(Math.round(v));
      });
      return () => { controls.stop(); unsub(); };
    }
  }, [inView, match, motionVal]);

  if (!match) return <span>{value}</span>;

  return (
    <span ref={ref}>
      <span>0</span>{match[2]}
    </span>
  );
};

const Navbar = ({ onOpenModal, lang, setLang }: { onOpenModal: () => void; lang: 'ru' | 'en' | 'uz'; setLang: (l: 'ru' | 'en' | 'uz') => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = translations[lang].nav;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "bg-bg-primary/95 backdrop-blur-md border-b border-white/10 py-3" : "bg-transparent py-8"}`}>
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex items-center justify-between">
          <a href="#home" aria-label="Family CF — на главную" className="flex items-center gap-4 group">
            <img src={logoSrc} alt="Family CF Logo" className="h-12 w-auto object-contain" />
            <span className="text-[22px] font-display font-black text-white tracking-tighter uppercase group-hover:text-accent-blue transition-colors">
              FAMILY<span className="text-accent-blue">_CF</span>
            </span>
          </a>
          
          <div className="hidden lg:flex items-center space-x-12">
            {[
              { name: t.about, id: "about" },
              { name: t.programs, id: "programs" },
              { name: t.schedule, id: "schedule" },
              { name: t.coaches, id: "coaches" },
              { name: t.pricing, id: "pricing" }
            ].map((item) => (
              <a 
                key={item.id} 
                href={`#${item.id}`} 
                className="text-[11px] font-bold uppercase tracking-[0.3em] hover:text-accent-blue transition-colors relative group"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent-blue transition-all group-hover:w-full" />
              </a>
            ))}
            
            <div className="flex items-center bg-white/5 p-1 border border-white/10">
              {(['ru', 'en', 'uz'] as const).map((l) => (
                <button 
                  key={l}
                  onClick={() => setLang(l)}
                  className={`px-3 py-1 text-[10px] font-black uppercase tracking-widest transition-all ${lang === l ? "bg-accent-blue text-white" : "text-zinc-500 hover:text-white"}`}
                >
                  {l}
                </button>
              ))}
            </div>

            <button 
              onClick={onOpenModal}
              className="bg-accent-blue hover:bg-white hover:text-accent-blue text-white px-8 py-3 font-black text-xs uppercase tracking-[0.2em] transition-all duration-300 border border-accent-blue"
            >
              {t.join}
            </button>
          </div>

          <div className="md:hidden flex items-center gap-4">
            <div className="flex items-center bg-white/5 rounded-full p-1 border border-white/10">
              <button 
                onClick={() => setLang('ru')}
                className={`px-2 py-1 rounded-full text-[10px] font-black transition-all ${lang === 'ru' ? "bg-accent-blue text-white" : "text-zinc-500"}`}
              >
                RU
              </button>
              <button 
                onClick={() => setLang('en')}
                className={`px-2 py-1 rounded-full text-[10px] font-black transition-all ${lang === 'en' ? "bg-accent-blue text-white" : "text-zinc-500"}`}
              >
                EN
              </button>
              <button 
                onClick={() => setLang('uz')}
                className={`px-2 py-1 rounded-full text-[10px] font-black transition-all ${lang === 'uz' ? "bg-accent-blue text-white" : "text-zinc-500"}`}
              >
                UZ
              </button>
            </div>
            <button onClick={() => setIsOpen(!isOpen)} className="text-white p-2">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="md:hidden bg-bg-primary border-b border-white/10 px-4 py-8 space-y-6 overflow-hidden"
        >
          {[
            { name: t.about, id: "about" },
            { name: t.programs, id: "programs" },
            { name: t.schedule, id: "schedule" },
            { name: t.coaches, id: "coaches" },
            { name: t.pricing, id: "pricing" },
            { name: t.contact, id: "contact" }
          ].map((item) => (
            <a 
              key={item.id} 
              href={`#${item.id}`} 
              onClick={() => setIsOpen(false)} 
              className="block text-xl font-black uppercase tracking-tighter hover:text-accent-blue"
            >
              {item.name}
            </a>
          ))}
        </motion.div>
      )}
    </nav>
  );
};

const Hero = ({ onOpenModal, lang }: { onOpenModal: () => void; lang: 'ru' | 'en' | 'uz' }) => {
  const t = translations[lang].hero;

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32 pb-40 lg:pt-24 lg:pb-32">
      <ParallaxBackground />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 w-full">
        <div className="text-left">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="flex items-center gap-4 mb-8">
                <span className="h-px w-12 bg-accent-blue" />
                <span className="text-[10px] font-black uppercase tracking-[0.5em] text-accent-blue">EST. 2026 / ELITE CROSSFIT</span>
              </div>

              <h1 className="text-7xl lg:text-[130px] font-black mb-8 leading-[0.8] tracking-tighter text-white">
                {t.title}<br />
                <span className="text-transparent stroke-white stroke-2" style={{ WebkitTextStroke: '2px white' }}>{t.subtitle}</span>
              </h1>

              <p className="text-lg md:text-xl text-zinc-400 mb-12 max-w-2xl font-medium tracking-tight leading-relaxed">
                {t.tagline}
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-6">
                <button
                  onClick={onOpenModal}
                  className="group w-full sm:w-auto bg-accent-blue hover:bg-white hover:text-accent-blue text-white px-12 py-6 font-black text-sm uppercase tracking-[0.3em] transition-all duration-300 flex items-center justify-center gap-4 border border-accent-blue"
                >
                  {t.joinBtn} <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                </button>
                <a href="#programs" className="w-full sm:w-auto bg-white/5 hover:bg-white/10 border border-white/10 text-white px-12 py-6 font-black text-sm uppercase tracking-[0.3em] transition-all text-center">
                  {t.viewPrograms}
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Running ticker pinned to the bottom of the hero viewport */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <Marquee items={["WOD", "STRENGTH", "ENDURANCE", "COMMUNITY", "DISCIPLINE", "POWER"]} />
      </div>
    </section>
  );
};

const ParallaxBackground = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);

  return (
    <div ref={ref} className="absolute inset-0 z-0 overflow-hidden">
      <motion.div
        className="absolute inset-0 will-change-transform"
        style={{ y }}
      >
        <img
          src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069&auto=format&fit=crop"
          alt="Elite CrossFit Training"
          className="w-full h-[120%] object-cover opacity-50 grayscale contrast-125"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-bg-primary/20 via-bg-primary/60 to-bg-primary" />
      </motion.div>
    </div>
  );
};

const About = ({ lang }: { lang: 'ru' | 'en' | 'uz' }) => {
  const t = translations[lang].about;

  const quoteImages = [
    "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1599058917212-d750089bc07e?q=80&w=1000&auto=format&fit=crop",
  ];

  return (
    <section id="about" className="py-20 relative overflow-hidden border-y border-white/5">
      <div className="max-w-[1400px] mx-auto px-6">
        {/* Section header */}
        <div className="flex items-center gap-4 mb-16">
          <span className="text-[10px] font-black uppercase tracking-[0.5em] text-accent-blue">01 / {t.badge}</span>
        </div>

        {/* Quote block */}
        <div className="relative mb-20">
          <div className="absolute -left-8 top-0 bottom-0 w-1 bg-accent-blue rounded-full" />
          <blockquote className="pl-12">
            <Quote size={32} className="text-accent-blue mb-6 opacity-50" />
            <p className="text-2xl md:text-3xl font-display font-bold text-white leading-relaxed mb-6 max-w-4xl">
              {t.quote}
            </p>
            <cite className="text-sm font-black uppercase tracking-[0.3em] text-accent-blue not-italic">
              — {t.quoteAuthor}
            </cite>
          </blockquote>
        </div>

        {/* Priority text */}
        <div className="mb-20 max-w-4xl">
          <p className="text-lg md:text-xl text-zinc-400 leading-relaxed font-medium">
            {t.priorityText}
          </p>
        </div>

        {/* Image gallery */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-20">
          {quoteImages.map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 group cursor-pointer"
            >
              <img
                src={src}
                alt={`CrossFit ${i + 1}`}
                className="w-full h-full object-cover grayscale contrast-110 group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-accent-blue/10 group-hover:bg-transparent transition-all duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-bg-primary to-transparent">
                <div className="text-[10px] font-black uppercase tracking-[0.3em] text-accent-blue">
                  {t.galleryLabels[i]}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 border border-white/5 mb-16">
          {[
            { value: "10+", label: t.years },
            { value: "500+", label: t.statAthletes },
            { value: "7", label: t.statDays },
            { value: "21", label: t.statWod },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-bg-primary p-10 text-center"
            >
              <div className="text-5xl font-black text-white mb-3"><AnimatedNumber value={stat.value} /></div>
              <div className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-4">
          {t.features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="group p-10 border border-white/10 hover:bg-accent-blue transition-all duration-500 cursor-default rounded-2xl"
            >
              <div className="flex items-start justify-between mb-6">
                <span className="text-[10px] font-black text-zinc-500 group-hover:text-white/50 transition-colors">0{i + 1}</span>
                <div className="w-12 h-12 border border-white/10 flex items-center justify-center group-hover:border-white/30 transition-colors rounded-xl">
                  <Zap size={20} className="text-accent-blue group-hover:text-white transition-colors" />
                </div>
              </div>
              <h3 className="text-xl font-black mb-3 group-hover:text-white transition-colors">{feature.title}</h3>
              <p className="text-sm text-zinc-500 group-hover:text-white/70 transition-colors leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Programs = ({ lang, onBookProgram, items }: { lang: 'ru' | 'en' | 'uz'; onBookProgram: (program: string) => void; items?: ProgramData[] }) => {
  const t = translations[lang].programs;
  const [selectedProgram, setSelectedProgram] = useState<null | any>(null);
  const programItems = items ?? t.items;

  return (
    <section id="programs" className="py-20 bg-bg-secondary/50">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-8">
              <span className="text-[10px] font-black uppercase tracking-[0.5em] text-accent-blue">02 / {t.badge}</span>
            </div>
            <h2 className="text-6xl md:text-8xl font-black mb-8 leading-[0.85]">
              {t.title}<br />
              <span className="text-accent-blue">{t.titleAccent}</span>
            </h2>
            <p className="text-xl text-zinc-400 leading-relaxed font-medium">
              {t.subtitle}
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 border border-white/5">
          {programItems.map((program, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative bg-bg-primary hover:bg-accent-blue transition-all duration-700 cursor-pointer overflow-hidden flex flex-col"
              onClick={() => setSelectedProgram(program)}
            >
              {/* Hover background image */}
              <div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-20 transition-opacity duration-700">
                <img
                  src={`https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1000&auto=format&fit=crop&sig=${i}`}
                  alt={program.title}
                  className="w-full h-full object-cover grayscale"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Content */}
              <div className="relative z-10 p-12 pb-8 flex flex-col flex-1">
                <div className="text-[10px] font-black text-zinc-500 group-hover:text-white/50 mb-12 transition-colors">0{i + 1}</div>
                <h3 className="text-[22px] font-black mb-4 group-hover:text-white transition-colors">{program.title}</h3>
                <p className="text-sm text-zinc-500 group-hover:text-white/70 mb-8 transition-colors leading-relaxed flex-1">
                  {program.desc}
                </p>

                {/* Program meta */}
                <div className="flex items-center gap-3 mb-8">
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold text-zinc-400 group-hover:border-white/20 group-hover:text-white/70 transition-all">
                    {program.duration}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold text-zinc-400 group-hover:border-white/20 group-hover:text-white/70 transition-all">
                    {program.intensity}
                  </span>
                </div>
              </div>

              {/* View Details Button */}
              <div className="relative z-10 px-8 pb-8">
                <div className="group/btn relative overflow-hidden rounded-xl">
                  {/* Border */}
                  <div className="absolute inset-0 rounded-xl border border-white/10 group-hover:border-transparent transition-colors duration-500" />

                  {/* Background */}
                  <div className="absolute inset-0 bg-white/5 group-hover:bg-white transition-all duration-500" />

                  {/* Shimmer line */}
                  <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent-blue to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Button content */}
                  <div className="relative flex items-center justify-between py-4 px-5">
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-accent-blue group-hover:text-bg-primary transition-colors duration-500">
                      {t.viewDetails}
                    </span>
                    <div className="relative w-8 h-8 flex items-center justify-center">
                      <ArrowRight
                        size={16}
                        className="text-accent-blue group-hover:text-bg-primary group-hover:translate-x-1 transition-all duration-300"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Large background icon */}
              <div className="absolute -bottom-4 -right-4 opacity-0 group-hover:opacity-5 transition-opacity duration-700 z-0">
                <Dumbbell size={140} className="text-white" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Program Detail Modal */}
      {selectedProgram && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => setSelectedProgram(null)}
            className="absolute inset-0 bg-bg-primary/90 backdrop-blur-xl"
          />
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            className="relative glass-card w-full max-w-4xl rounded-3xl border-white/10 overflow-hidden max-h-[90vh] flex flex-col"
          >
            {/* Close button */}
            <button
              onClick={() => setSelectedProgram(null)}
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white hover:bg-accent-blue transition-colors border border-white/10"
            >
              <X size={18} />
            </button>

            {/* Scrollable content */}
            <div className="overflow-y-auto">
              {/* Header image */}
              <div className="relative h-48 md:h-64 overflow-hidden flex-shrink-0">
                <img
                  src={`https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1000&auto=format&fit=crop&sig=${selectedProgram.title}`}
                  alt={selectedProgram.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-bg-primary/50 to-transparent" />

                {/* Program badge */}
                <div className="absolute bottom-4 left-6 right-16">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-3 py-1 rounded-full bg-accent-blue text-white text-[10px] font-black uppercase tracking-widest">
                      {selectedProgram.intensity}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm text-white text-[10px] font-black uppercase tracking-widest border border-white/20">
                      {selectedProgram.duration}
                    </span>
                  </div>
                  <h2 className="text-2xl md:text-4xl font-black text-white">{selectedProgram.title}</h2>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 md:p-8">
                {/* Description */}
                <p className="text-zinc-400 text-base leading-relaxed mb-8">
                  {selectedProgram.longDesc}
                </p>

                {/* Stats row */}
                <div className="grid grid-cols-3 gap-3 mb-8">
                  <div className="rounded-xl bg-white/5 border border-white/10 p-4 text-center">
                    <div className="text-lg font-black text-white mb-1">{selectedProgram.duration}</div>
                    <div className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500">{t.durationLabel}</div>
                  </div>
                  <div className="rounded-xl bg-white/5 border border-white/10 p-4 text-center">
                    <div className="text-lg font-black text-accent-blue mb-1">{selectedProgram.intensity}</div>
                    <div className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500">{t.intensityLabel}</div>
                  </div>
                  <div className="rounded-xl bg-white/5 border border-white/10 p-4 text-center">
                    <div className="text-lg font-black text-white mb-1">{selectedProgram.focus.length}</div>
                    <div className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500">{t.directionsLabel}</div>
                  </div>
                </div>

                {/* Schedule */}
                {selectedProgram.schedule && (
                  <div className="mb-8 p-5 rounded-xl bg-white/5 border border-white/10">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500 mb-4">{t.scheduleLabel}</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex items-start gap-3">
                        <Calendar size={18} className="text-accent-blue flex-shrink-0 mt-0.5" />
                        <div>
                          <div className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 mb-1">{t.daysLabel}</div>
                          <div className="text-sm font-bold text-white">{selectedProgram.schedule.days}</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Clock size={18} className="text-accent-blue flex-shrink-0 mt-0.5" />
                        <div>
                          <div className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 mb-1">{t.timesLabel}</div>
                          <div className="text-sm font-bold text-white">{selectedProgram.schedule.times}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Focus areas */}
                <div className="mb-8">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500 mb-3">{t.focusAreas}</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProgram.focus.map((f, idx) => (
                      <motion.span
                        key={idx}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.1 }}
                        className="px-4 py-2 rounded-lg bg-accent-blue/10 border border-accent-blue/20 text-xs font-bold text-accent-blue"
                      >
                        {f}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => {
                      setSelectedProgram(null);
                      onBookProgram(selectedProgram.title);
                    }}
                    className="flex-1 bg-accent-blue hover:bg-blue-600 text-white font-black py-3.5 rounded-xl uppercase tracking-widest text-xs transition-all"
                  >
                    {t.book}
                  </button>
                  <button
                    onClick={() => setSelectedProgram(null)}
                    className="flex-1 bg-white/5 hover:bg-white/10 text-white font-black py-3.5 rounded-xl uppercase tracking-widest text-xs transition-all border border-white/10"
                  >
                    {t.closeDetails}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
};

const Schedule = ({ lang, onBook }: { lang: 'ru' | 'en' | 'uz'; onBook: (slot: string) => void }) => {
  const t = translations[lang].schedule;
  const days = t.days;
  const currentDayIndex = new Date().getDay(); // 0 (Sun) to 6 (Sat)
  const initialDay = currentDayIndex === 0 ? days[0] : days[currentDayIndex - 1];
  const [activeDay, setActiveDay] = useState(initialDay);

  const scheduleData: Record<string, { time: string; class: string; coach: string }[]> = {
    [days[0]]: [ // Mon
      { time: "07:00", class: t.classNames.group, coach: "Umida" },
      { time: "08:00", class: t.classNames.group, coach: "Umida" },
      { time: "19:00", class: t.classNames.group, coach: "Umida" },
      { time: "20:00", class: t.classNames.group, coach: "Umida" },
      { time: "21:00", class: t.classNames.group, coach: "Umida" },
    ],
    [days[1]]: [ // Tue
      { time: "07:00", class: t.classNames.group, coach: "Umida" },
      { time: "08:00", class: t.classNames.group, coach: "Umida" },
      { time: "19:00", class: t.classNames.group, coach: "Umida" },
      { time: "20:00", class: t.classNames.group, coach: "Umida" },
      { time: "21:00", class: t.classNames.group, coach: "Umida" },
    ],
    [days[2]]: [ // Wed
      { time: "07:00", class: t.classNames.group, coach: "Umida" },
      { time: "08:00", class: t.classNames.group, coach: "Umida" },
      { time: "19:00", class: t.classNames.group, coach: "Umida" },
      { time: "20:00", class: t.classNames.group, coach: "Umida" },
      { time: "21:00", class: t.classNames.group, coach: "Umida" },
    ],
    [days[3]]: [ // Thu
      { time: "07:00", class: t.classNames.group, coach: "Umida" },
      { time: "08:00", class: t.classNames.group, coach: "Umida" },
      { time: "19:00", class: t.classNames.group, coach: "Umida" },
      { time: "20:00", class: t.classNames.group, coach: "Umida" },
      { time: "21:00", class: t.classNames.group, coach: "Umida" },
    ],
    [days[4]]: [ // Fri
      { time: "07:00", class: t.classNames.group, coach: "Umida" },
      { time: "08:00", class: t.classNames.group, coach: "Umida" },
      { time: "19:00", class: t.classNames.group, coach: "Umida" },
      { time: "20:00", class: t.classNames.group, coach: "Umida" },
      { time: "21:00", class: t.classNames.group, coach: "Umida" },
    ],
    [days[5]]: [ // Sat
      { time: "18:00", class: t.classNames.free, coach: "Umida" },
    ],
  };

  const currentClasses = scheduleData[activeDay] || [];

  return (
    <section id="schedule" className="py-20 border-y border-white/5">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-12">
          <div>
            <div className="flex items-center gap-4 mb-8">
              <span className="text-[10px] font-black uppercase tracking-[0.5em] text-accent-blue">03 / {t.badge}</span>
            </div>
            <h2 className="text-6xl md:text-8xl font-black">{t.title} <span className="text-accent-blue">{t.titleAccent}</span></h2>
          </div>
          <div className="flex bg-white/5 p-1 border border-white/10">
            {days.map((day) => (
              <button 
                key={day} 
                onClick={() => setActiveDay(day)}
                className={`px-6 py-3 text-[10px] font-black uppercase tracking-widest transition-all ${activeDay === day ? "bg-accent-blue text-white" : "text-zinc-500 hover:text-white"}`}
              >
                {day}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-px bg-white/5 border border-white/5">
          {currentClasses.length > 0 ? (
            currentClasses.map((item, i) => (
              <motion.div 
                key={`${activeDay}-${i}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="group bg-bg-primary p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 hover:bg-white/5 transition-all duration-300"
              >
                <div className="flex items-center gap-12 w-full md:w-auto">
                  <div className="text-4xl font-black text-white group-hover:text-accent-blue transition-colors">{item.time}</div>
                  <div className="hidden md:block h-12 w-px bg-white/10" />
                  <div>
                    <div className="text-xl font-black uppercase tracking-tight mb-1">{item.class}</div>
                    <div className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">{t.coach} {item.coach}</div>
                  </div>
                </div>
                <button
                  onClick={() => onBook(`${activeDay} ${item.time} — ${item.class}`)}
                  className="w-full md:w-auto bg-accent-blue hover:bg-white hover:text-accent-blue text-white px-10 py-4 font-black text-xs uppercase tracking-[0.2em] transition-all border border-accent-blue"
                >
                  {t.bookBtn}
                </button>
              </motion.div>
            ))
          ) : (
            <div className="bg-bg-primary p-32 flex flex-col items-center justify-center text-center">
              <div className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-500 mb-4">{t.offDay}</div>
              <p className="text-zinc-400 max-w-xs">{t.offDayMsg}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

const Coaches = ({ lang, items }: { lang: 'ru' | 'en' | 'uz'; items?: CoachData[] }) => {
  const t = translations[lang].coaches;

  const scrollRef = useRef<HTMLDivElement>(null);

  const fallbackImages = [
    "https://images.unsplash.com/photo-1548690312-e3b507d17a4d?q=80&w=1974&auto=format&fit=crop",
    "https://plus.unsplash.com/premium_photo-1664303350992-cc037cc57ea3?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
  ];
  const coachItems = items ?? t.items;

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth + 50 : scrollLeft + clientWidth - 50;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section id="coaches" className="py-20 bg-bg-secondary/30 relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-8">
              <span className="text-[10px] font-black uppercase tracking-[0.5em] text-accent-blue">04 / {t.badge}</span>
            </div>
            <h2 className="text-6xl md:text-8xl font-black mb-8 leading-[0.85]">
              {t.title}<br />
              <span className="text-accent-blue">{t.titleAccent}</span>
            </h2>
          </div>
          
          <div className="flex gap-4">
            <button 
              onClick={() => scroll('left')}
              className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-accent-blue hover:border-accent-blue transition-all duration-300 group"
            >
              <ArrowRight size={24} className="rotate-180 group-hover:-translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => scroll('right')}
              className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-accent-blue hover:border-accent-blue transition-all duration-300 group"
            >
              <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Carousel Container */}
        <div className="-mx-6 px-6">
          <div 
            ref={scrollRef} 
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-10 pt-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {/* Native CSS to absolutely hide scrollbar in Webkit */}
            <style>{`.scrollbar-hide::-webkit-scrollbar { display: none; }`}</style>

            {coachItems.map((coach, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="snap-center xl:snap-start shrink-0 w-[85vw] sm:w-[50vw] md:w-[40vw] lg:w-[30vw] xl:w-[25vw] group relative overflow-hidden rounded-3xl bg-bg-primary border border-white/5 aspect-[3/4] cursor-pointer"
              >
                <img
                  src={(coach as CoachData).image || fallbackImages[index % fallbackImages.length]}
                  alt={coach.name} 
                  className="absolute inset-0 w-full h-full object-cover grayscale contrast-110 transition-transform duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                
                {/* Gradients to make text readable */}
                <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-bg-primary/50 to-transparent opacity-90 group-hover:opacity-80 transition-opacity duration-500" />
                <div className="absolute inset-0 bg-accent-blue/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay" />
                
                {/* Content */}
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  {/* Decorative number */}
                  <div className="absolute top-6 right-6 text-7xl font-black text-white/5 group-hover:text-white/10 transition-colors pointer-events-none">
                    0{index + 1}
                  </div>

                  <div className="transform md:translate-y-24 group-hover:translate-y-0 transition-all duration-500 ease-out">
                    <div className="w-10 h-1 bg-accent-blue mb-6 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
                    
                    <div className="text-[10px] font-black text-accent-blue uppercase tracking-[0.3em] mb-3">{coach.role}</div>
                    <h3 className="text-3xl font-black text-white mb-2">{coach.name}</h3>
                    
                    <div className="max-h-[300px] opacity-100 md:max-h-0 md:opacity-0 group-hover:max-h-[300px] group-hover:opacity-100 transition-all duration-500 overflow-hidden">
                      <p className="text-zinc-300 text-sm leading-relaxed mb-6 pt-4 line-clamp-4">
                        {coach.bio}
                      </p>
                      <div className="flex gap-4">
                        <a href="https://www.instagram.com/family_cf_club/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-accent-blue hover:border-accent-blue transition-all"><Instagram size={16} /></a>
                        <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-accent-blue hover:border-accent-blue transition-all"><Facebook size={16} /></a>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Pricing = ({ lang, items, onSelectPlan }: { lang: 'ru' | 'en' | 'uz'; items?: PricingData[]; onSelectPlan: (plan: string) => void }) => {
  const t = translations[lang].pricing;
  const pricingItems = items ?? t.items;
  return (
    <section id="pricing" className="py-20">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-8">
              <span className="text-[10px] font-black uppercase tracking-[0.5em] text-accent-blue">05 / {t.badge}</span>
            </div>
            <h2 className="text-6xl md:text-8xl font-black mb-8 leading-[0.85]">
              {t.title}<br />
              <span className="text-accent-blue">{t.titleAccent}</span>
            </h2>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-px bg-white/5 border border-white/5">
          {pricingItems.map((plan, i) => (
            <div key={i} className={`group relative bg-bg-primary p-12 flex flex-col transition-all duration-500 ${i === 1 ? "bg-white/5" : ""}`}>
              <div className="text-[10px] font-black text-accent-blue uppercase tracking-[0.3em] mb-12">0{i+1} / {plan.name}</div>
              
              <div className="mb-12">
                <div className="text-6xl font-black mb-2">{plan.price}</div>
                <div className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">{plan.period}</div>
              </div>

              <ul className="space-y-6 mb-12 flex-grow">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-4 text-zinc-400">
                    <div className="w-1.5 h-1.5 bg-accent-blue" />
                    <span className="text-sm font-medium">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => onSelectPlan(plan.name)}
                className={`w-full py-5 font-black text-xs uppercase tracking-[0.2em] transition-all border ${i === 1 ? "bg-accent-blue text-white border-accent-blue hover:bg-white hover:text-accent-blue" : "border-white/10 text-white hover:bg-white hover:text-bg-primary"}`}
              >
                {t.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = ({ lang, onSuccess }: { lang: 'ru' | 'en' | 'uz'; onSuccess: () => void }) => {
  const t = translations[lang].contact;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget as HTMLFormElement);
    await submitApplication({
      name: fd.get('name') as string,
      phone: '',
      email: (fd.get('email') as string) || undefined,
      message: (fd.get('message') as string) || undefined,
    });
    onSuccess();
  };

  return (
    <section id="contact" className="py-20 bg-bg-secondary/50 border-y border-white/5">
      <div className="max-w-[1400px] mx-auto px-6">
        
        {/* Title is now above the split columns to align content */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-8">
            <span className="text-[10px] font-black uppercase tracking-[0.5em] text-accent-blue">06 / {t.badge}</span>
          </div>
          <h2 className="text-6xl md:text-8xl font-black leading-[0.85]">
            {t.title}<br />
            <span className="text-accent-blue">{t.titleAccent}</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          <div className="grid grid-rows-3 gap-px bg-white/5 border border-white/5 h-full">
            <div className="bg-bg-primary p-10 flex flex-col justify-center">
              <div className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.3em] mb-4">{t.location}</div>
              <p className="text-xl font-black text-white">{t.address}</p>
            </div>
            <div className="bg-bg-primary p-10 flex flex-col justify-center">
              <div className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.3em] mb-4">{t.phone}</div>
              <p className="text-xl font-black text-white">+998 50 719 19 00</p>
            </div>
            <div className="bg-bg-primary p-10 flex flex-col justify-center">
              <div className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.3em] mb-4">{t.follow}</div>
              <div className="flex gap-4">
                <a href="https://www.instagram.com/family_cf_club/" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-white transition-colors"><Instagram size={20} /></a>
                <a href="#" className="text-zinc-500 hover:text-white transition-colors"><Facebook size={20} /></a>
              </div>
            </div>
          </div>

          <div className="bg-bg-primary p-12 border border-white/10 h-full flex flex-col justify-center">
            <form className="space-y-8" onSubmit={handleSubmit}>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.3em]">{t.form.name}</label>
                  <input type="text" name="name" required className="w-full bg-white/5 border border-white/10 p-4 focus:border-accent-blue outline-none transition-colors font-mono text-sm" placeholder={t.form.namePlaceholder} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.3em]">{t.form.email}</label>
                  <input type="email" name="email" required className="w-full bg-white/5 border border-white/10 p-4 focus:border-accent-blue outline-none transition-colors font-mono text-sm" placeholder={t.form.emailPlaceholder} />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.3em]">{t.form.message}</label>
                <textarea rows={4} name="message" required className="w-full bg-white/5 border border-white/10 p-4 focus:border-accent-blue outline-none transition-colors font-mono text-sm resize-none" placeholder={t.form.messagePlaceholder}></textarea>
              </div>
              <button className="w-full py-5 bg-accent-blue text-white font-black text-xs uppercase tracking-[0.2em] hover:bg-white hover:text-accent-blue transition-all border border-accent-blue">
                {t.form.send}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = ({ lang }: { lang: 'ru' | 'en' | 'uz' }) => {
  const t = translations[lang].footer;
  const c = translations[lang].contact;
  const nav = translations[lang].nav;

  const navLinks = [
    { name: nav.about, id: "about" },
    { name: nav.programs, id: "programs" },
    { name: nav.schedule, id: "schedule" },
    { name: nav.coaches, id: "coaches" },
    { name: nav.pricing, id: "pricing" },
    { name: nav.contact, id: "contact" },
  ];

  const titleClass = "text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500 mb-6";

  return (
    <footer className="border-t border-white/5 bg-bg-primary">
      <div className="max-w-[1400px] mx-auto px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4 mb-12">
          {/* Brand + socials */}
          <div className="lg:pr-6">
            <div className="flex items-center gap-3 mb-6">
              <img src={logoSrc} alt="Family CF Logo" className="h-10 w-auto object-contain" />
              <span className="text-xl font-black text-white tracking-tighter uppercase">
                FAMILY<span className="text-accent-blue">_CF</span>
              </span>
            </div>
            <p className="text-sm text-zinc-500 leading-relaxed mb-6">{t.tagline}</p>
            <div className="flex flex-col gap-3">
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-600">{t.followUs}</span>
              <div className="flex gap-3">
                <a href="https://t.me/familycfclub" target="_blank" rel="noopener noreferrer" aria-label="Telegram" className="w-10 h-10 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-accent-blue hover:border-accent-blue transition-all">
                  <Send size={16} />
                </a>
                <a href="https://www.instagram.com/family_cf_club/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-10 h-10 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-accent-blue hover:border-accent-blue transition-all">
                  <Instagram size={16} />
                </a>
                <a href="#" aria-label="Facebook" className="w-10 h-10 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-accent-blue hover:border-accent-blue transition-all">
                  <Facebook size={16} />
                </a>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className={titleClass}>{t.navTitle}</h4>
            <ul className="space-y-3">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className="text-sm font-bold text-zinc-400 hover:text-accent-blue transition-colors uppercase tracking-tight">
                    {l.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h4 className={titleClass}>{t.contactsTitle}</h4>
            <ul className="space-y-5">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-accent-blue flex-shrink-0 mt-0.5" />
                <span className="text-sm text-zinc-400 leading-relaxed">{c.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-accent-blue flex-shrink-0" />
                <a href="tel:+998507191900" className="text-sm font-bold text-zinc-300 hover:text-accent-blue transition-colors">+998 50 719 19 00</a>
              </li>
              <li className="flex items-center gap-3">
                <Send size={18} className="text-accent-blue flex-shrink-0" />
                <a href="https://t.me/familycfclub" target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-zinc-300 hover:text-accent-blue transition-colors">@familycfclub</a>
              </li>
            </ul>
          </div>

          {/* Working hours */}
          <div>
            <h4 className={titleClass}>{t.hoursTitle}</h4>
            <ul className="space-y-3">
              <li className="flex items-center justify-between gap-4 pb-3 border-b border-white/5">
                <span className="text-sm font-bold text-zinc-400">{t.weekdays}</span>
                <span className="text-sm font-black text-white">07:00 – 21:00</span>
              </li>
              <li className="flex items-center justify-between gap-4 pb-3 border-b border-white/5">
                <span className="text-sm font-bold text-zinc-400">{t.saturday}</span>
                <span className="text-sm font-black text-white">18:00</span>
              </li>
              <li className="flex items-center justify-between gap-4">
                <span className="text-sm font-bold text-zinc-400">{t.sunday}</span>
                <span className="text-[10px] font-black uppercase tracking-widest text-accent-blue">{t.closed}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8 border-t border-white/5">
          <div className="text-zinc-600 text-[10px] font-black uppercase tracking-[0.3em] text-center md:text-left">
            {t.copy}
          </div>
          <div className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500">
            <span>{t.developer}: </span>
            <a href="https://normurodovwork.uz" target="_blank" rel="noopener noreferrer" className="text-zinc-300 hover:text-accent-blue transition-colors">
              normurodovwork.uz
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const BookingModal = ({ isOpen, onClose, lang, onSuccess, preselectedProgram, preselectedSlot, programsList }: { isOpen: boolean; onClose: () => void; lang: 'ru' | 'en' | 'uz'; onSuccess: () => void; preselectedProgram?: string; preselectedSlot?: string; programsList?: Array<{ title: string }> }) => {
  if (!isOpen) return null;
  const t = translations[lang].modal;
  const pt = translations[lang].programs;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget as HTMLFormElement);
    await submitApplication({
      name: fd.get('name') as string,
      phone: fd.get('phone') as string,
      program: (fd.get('program') as string) || undefined,
      slot: preselectedSlot || undefined,
    });
    onClose();
    onSuccess();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-bg-primary/95 backdrop-blur-xl"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-bg-primary w-full max-w-xl p-6 md:p-12 border border-white/10 max-h-[90vh] overflow-y-auto"
          >
            <button
              onClick={onClose}
              className="absolute top-6 right-6 z-10 text-zinc-500 hover:text-white transition-colors"
            >
              <X size={24} />
            </button>

            <div className="mb-8 md:mb-12">
              <div className="text-[10px] font-black uppercase tracking-[0.5em] text-accent-blue mb-4">{t.title}</div>
              <h2 className="text-4xl font-black mb-2">{t.subtitle}</h2>
              {(preselectedProgram || preselectedSlot) && (
                <div className="mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent-blue/10 border border-accent-blue/20">
                  <Zap size={14} className="text-accent-blue" />
                  <span className="text-sm font-black text-accent-blue uppercase tracking-wider">{preselectedProgram || preselectedSlot}</span>
                </div>
              )}
            </div>

            <form className="space-y-8" onSubmit={handleSubmit}>
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.3em]">{t.name}</label>
                  <input type="text" name="name" required className="w-full bg-white/5 border border-white/10 p-4 focus:border-accent-blue outline-none transition-colors font-mono text-sm" placeholder={lang === 'ru' ? "Иван Иванов" : lang === 'uz' ? "Ali Valiyev" : "John Doe"} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.3em]">{t.phone}</label>
                  <input type="tel" name="phone" required className="w-full bg-white/5 border border-white/10 p-4 focus:border-accent-blue outline-none transition-colors font-mono text-sm" placeholder="+998 50 719 19 00" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.3em]">{t.program}</label>
                  <select
                    name="program"
                    defaultValue={preselectedProgram || ''}
                    className="w-full bg-white/5 border border-white/10 p-4 focus:border-accent-blue outline-none transition-colors font-mono text-sm appearance-none"
                  >
                    {preselectedProgram && (
                      <option value={preselectedProgram} className="bg-bg-primary">{preselectedProgram}</option>
                    )}
                    {(programsList ?? pt.items).map((item, idx) => (
                      <option key={idx} value={item.title} className="bg-bg-primary">{item.title}</option>
                    ))}
                  </select>
                </div>
              </div>
              <button className="w-full bg-accent-blue text-white font-black py-5 text-xs uppercase tracking-[0.2em] hover:bg-white hover:text-accent-blue transition-all border border-accent-blue">
                {t.submit}
              </button>
              <p className="text-[10px] text-zinc-500 text-center uppercase tracking-widest font-black">
                {t.note}
              </p>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const SuccessModal = ({ isOpen, onClose, lang }: { isOpen: boolean; onClose: () => void; lang: 'ru' | 'en' | 'uz' }) => {
  const t = translations[lang].success;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-bg-primary/95 backdrop-blur-xl"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-bg-primary w-full max-w-md p-6 md:p-12 border border-white/10 text-center max-h-[90vh] overflow-y-auto"
          >
            <div className="w-20 h-20 bg-accent-blue/10 border border-accent-blue/20 flex items-center justify-center mx-auto mb-8 rotate-45">
              <CheckCircle2 size={32} className="text-accent-blue -rotate-45" />
            </div>
            
            <h2 className="text-3xl font-black mb-4 uppercase tracking-tighter">{t.title}</h2>
            <p className="text-zinc-500 font-medium mb-10 leading-relaxed">
              {t.message}
            </p>

            <button 
              onClick={onClose}
              className="w-full py-5 bg-white text-bg-primary font-black text-xs uppercase tracking-[0.2em] hover:bg-accent-blue hover:text-white transition-all"
            >
              {t.close}
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const Gallery = ({ images: propImages }: { images?: string[] }) => {
  const fallbackImages = [
    "https://images.unsplash.com/photo-1534367507873-d2d7e249a3fc?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=1974&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1599058917233-358352d02a39?q=80&w=2070&auto=format&fit=crop",
  ];
  const images = propImages?.length ? propImages : fallbackImages;

  return (
    <section className="py-20 bg-bg-primary overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex items-center justify-between gap-4 mb-12">
          <span className="text-[10px] font-black uppercase tracking-[0.5em] text-accent-blue">GALLERY / ATMOSPHERE</span>
          <a
            href="https://t.me/familycfclub"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 border border-white/10 hover:border-accent-blue hover:bg-accent-blue px-4 py-2 transition-all duration-300"
          >
            <Send size={14} className="text-accent-blue group-hover:text-white transition-colors" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white">Telegram</span>
          </a>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px bg-white/5 border border-white/5">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 6) * 0.06 }}
              whileHover={{ scale: 1.04, zIndex: 10 }}
              className="aspect-square relative overflow-hidden group"
            >
              <img
                src={img}
                alt={`Gallery ${i}`}
                className="w-full h-full object-cover grayscale contrast-110 group-hover:contrast-125 transition-all duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-accent-blue/0 group-hover:bg-accent-blue/15 transition-colors duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [bookingPrefill, setBookingPrefill] = useState<{ program?: string; slot?: string }>({});
  const [lang, setLang] = useState<'ru' | 'en' | 'uz'>('ru');

  const [rawPrograms, setRawPrograms] = useState<RawProgram[]>([]);
  const [rawCoaches, setRawCoaches] = useState<RawCoach[]>([]);
  const [rawPricing, setRawPricing] = useState<RawSubscriptionTier[]>([]);
  const [galleryImages, setGalleryImages] = useState<string[]>([]);

  useEffect(() => {
    fetchPrograms().then(setRawPrograms);
    fetchCoaches().then(setRawCoaches);
    fetchPricing().then(setRawPricing);
    fetchGallery().then(setGalleryImages);
  }, []);

  const openBookingModal = (prefill: { program?: string; slot?: string } = {}) => {
    setBookingPrefill(prefill);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen font-sans selection:bg-accent-blue selection:text-white bg-bg-primary relative overflow-x-hidden industrial-grid">
      <div className="noise-overlay" />
      <ScrollProgress />
      <Navbar onOpenModal={() => openBookingModal()} lang={lang} setLang={setLang} />
      <main className="relative z-10">
        <Hero onOpenModal={() => openBookingModal()} lang={lang} />
        <About lang={lang} />
        <Programs
          lang={lang}
          onBookProgram={(program) => openBookingModal({ program })}
          items={rawPrograms.length ? transformPrograms(rawPrograms, lang) : undefined}
        />
        <Schedule lang={lang} onBook={(slot) => openBookingModal({ slot })} />
        <Coaches
          lang={lang}
          items={rawCoaches.length ? transformCoaches(rawCoaches, lang) : undefined}
        />
        <Gallery images={galleryImages.length ? galleryImages : undefined} />
        <Pricing
          lang={lang}
          items={rawPricing.length ? transformPricing(rawPricing, lang) : undefined}
          onSelectPlan={(plan) => openBookingModal({ slot: `${translations[lang].pricing.planLabel}: ${plan}` })}
        />
        <Contact lang={lang} onSuccess={() => setIsSuccessModalOpen(true)} />
      </main>
      <Footer lang={lang} />
      <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        lang={lang}
        onSuccess={() => setIsSuccessModalOpen(true)}
        preselectedProgram={bookingPrefill.program}
        preselectedSlot={bookingPrefill.slot}
        programsList={rawPrograms.length ? transformPrograms(rawPrograms, lang) : undefined}
      />
      <SuccessModal
        isOpen={isSuccessModalOpen}
        onClose={() => setIsSuccessModalOpen(false)}
        lang={lang}
      />
    </div>
  );
}
