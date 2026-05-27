import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, Layers, Compass, HelpCircle, Shield, MoveRight, Users2, Laptop } from 'lucide-react';

// Component Imports
import TopNav from './components/TopNav';
import InteractiveCanvas from './components/InteractiveCanvas';
import TemplatesShowcase from './components/TemplatesShowcase';
import PricingCalculator from './components/PricingCalculator';
import ComparisonIndex from './components/ComparisonIndex';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [showNotification, setShowNotification] = useState<boolean>(false);

  // Smooth scroll helper
  const navigateToSection = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Track active section via IntersectionObserver on scroll
  useEffect(() => {
    const sections = ['artboard', 'templates', 'pricing', 'comparison', 'faq'];
    const observers = sections.map((id) => {
      const element = document.getElementById(id);
      if (!element) return null;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { threshold: 0.25 }
      );
      observer.observe(element);
      return { observer, element };
    });

    return () => {
      observers.forEach((obs) => {
        if (obs) obs.observer.unobserve(obs.element);
      });
    };
  }, []);

  return (
    <div className="min-h-screen bg-canvas text-white flex flex-col font-sans relative select-none selection:bg-accent-blue/30 selection:text-white" id="applet-viewport-root">
      
      {/* Absolute top glowing spot colors to represent Sleek Atmosphere */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[650px] pointer-events-none overflow-hidden -z-10 bg-transparent">
        {/* Soft Indigo highlight spotlight */}
        <div className="absolute right-[-10%] top-[-20%] w-[600px] h-[600px] rounded-full bg-indigo-600/15 blur-[120px]" />
        {/* Soft Emerald sunset bleed */}
        <div className="absolute left-[-15%] top-[-10%] w-[500px] h-[500px] rounded-full bg-emerald-500/5 blur-[130px]" />
        {/* Indigo accent node light */}
        <div className="absolute left-[35%] top-[5%] w-[380px] h-[380px] rounded-full bg-indigo-500/10 blur-[100px]" />
      </div>

      {/* Floating / Sticky Navigation Bar */}
      <TopNav onNavigate={navigateToSection} activeSection={activeSection} />

      {/* MAIN BANNER CONTAINER */}
      <main className="flex-grow">
        
        {/* 1. HERO BRAND SECTION */}
        <section id="hero" className="relative pt-24 pb-20 border-b border-hairline-soft overflow-hidden">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative text-center">
            
            {/* Custom Brand Tag */}
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2.5 bg-surface-1 border border-hairline rounded-full px-4 py-2 mb-8 select-none shadow-lg cursor-pointer hover:border-slate-700 transition-all"
              onClick={() => navigateToSection('artboard')}
            >
              <Sparkles className="h-4 w-4 text-emerald-400 animate-pulse" />
              <span className="text-[12px] font-semibold text-slate-200 tracking-tight uppercase">
                Interactive Canvas Engine <span className="text-indigo-400">No. 22</span>
              </span>
              <MoveRight className="h-3.5 w-3.5 text-[#999999]" />
            </motion.div>

            {/* CONFIDENT OVERSIZED HEADLINE (AGGRESSIVE NEGATIVE LETTER SPACING) */}
            <motion.h1 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display font-medium text-[54px] sm:text-[85px] lg:text-[110px] tracking-[-3.5px] sm:tracking-[-5.0px] lg:tracking-[-6.5px] leading-[0.85] text-transparent bg-clip-text bg-gradient-to-r from-slate-100 via-white to-slate-400 max-w-4xl mx-auto font-feature-ss02"
              id="hero-massive-statement"
            >
              Design, ship, scale. Pure canvas<span className="text-[#6366f1] bg-clip-text text-transparent bg-gradient-to-tr from-indigo-500 to-emerald-400">.</span>
            </motion.h1>

            {/* Balanced subhead text */}
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="mt-8 text-[18px] sm:text-[22px] text-ink-muted max-w-2xl mx-auto font-sans leading-relaxed tracking-tight"
            >
              The first visual tool that treats the web like a physical artboard. No code templates, absolute grid control, and instant global deployment.
            </motion.p>

            {/* CTAs Pill Pair */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4 select-none"
              id="hero-cta-group"
            >
              <button 
                onClick={() => navigateToSection('artboard')}
                className="w-full sm:w-auto px-7 py-3.5 text-[14px] font-bold text-slate-950 bg-white rounded-full hover:bg-slate-200 active:scale-[0.98] transition-all cursor-pointer shadow-[0_4px_24px_rgba(99,102,241,0.25)] flex items-center justify-center space-x-2"
              >
                <span>Launch Interactive Artboard</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button 
                onClick={() => navigateToSection('templates')}
                className="w-full sm:w-auto px-7 py-3.5 text-[14px] font-bold text-white bg-surface-1 border border-hairline rounded-full hover:bg-surface-2 active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center space-x-2"
              >
                <Compass className="h-4 w-4 text-indigo-400" />
                <span>Browse Design Blueprints</span>
              </button>
            </motion.div>

            {/* Horizontal Micro highlights row (Proof statements) */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-16 pt-10 border-t border-hairline-soft grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto text-left"
              id="hero-value-props"
            >
              <div className="space-y-1">
                <div className="flex items-center space-x-2 text-white">
                  <Laptop className="h-4 w-4 text-indigo-400" />
                  <span className="text-[12px] font-bold uppercase tracking-wider">Multi-Breakpoints</span>
                </div>
                <p className="text-[13px] text-ink-muted leading-snug">Visual fluidity at any device width automatically.</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center space-x-2 text-white">
                  <Users2 className="h-4 w-4 text-emerald-400" />
                  <span className="text-[12px] font-bold uppercase tracking-wider">True Collaboration</span>
                </div>
                <p className="text-[13px] text-ink-muted leading-snug">Multiple editors, live vector streams on one tab.</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center space-x-2 text-white">
                  <Sparkles className="h-4 w-4 text-indigo-400" />
                  <span className="text-[12px] font-bold uppercase tracking-wider">Framer AI Vector</span>
                </div>
                <p className="text-[13px] text-ink-muted leading-snug">Generate layout concepts straight into code elements.</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center space-x-2 text-white">
                  <Shield className="h-4 w-4 text-emerald-400" />
                  <span className="text-[12px] font-bold uppercase tracking-wider">Edge Infrastructures</span>
                </div>
                <p className="text-[13px] text-ink-muted leading-snug">Multi-region performance CDNs with 99.9% SLAs.</p>
              </div>
            </motion.div>

          </div>
        </section>

        {/* 2. WORKING CANVAS INTERACTIVE ARTBOARD */}
        <InteractiveCanvas />

        {/* 3. PREMIUM HOVER TEMPLATES GALLERY */}
        <TemplatesShowcase />

        {/* 4. PRICING CYCLE ESTIMATOR MATRIX */}
        <PricingCalculator />

        {/* 5. SEARCHABLE FEATURE COMPARISON INDEX */}
        <ComparisonIndex />

        {/* 6. CATEGORIZED FAQ ACCORDION SECTION */}
        <FaqSection />

      </main>

      {/* ADAPTIVE MULTI-COLUMN FOOTER */}
      <Footer onNavigate={navigateToSection} />

      {/* Real-time Interaction Toast/Notification trigger */}
      <AnimatePresence>
        {showNotification && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 bg-[#1c1c1c] border border-[#0099ff] rounded-xl px-5 py-3 shadow-[0_8px_32px_rgba(0,153,255,0.2)] text-white text-[13px] font-mono flex items-center space-x-3 select-none"
            id="global-toast-notification"
          >
            <div className="h-2 w-2 rounded-full bg-[#0099ff] animate-ping" />
            <span>Interactive compiler: artboard CSS compiled successfully.</span>
            <button 
              onClick={() => setShowNotification(false)}
              className="text-[#999999] hover:text-white font-bold ml-2 text-xs"
            >
              DISMISS
            </button>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
