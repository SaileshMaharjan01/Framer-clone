import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Sparkles, Layers, DollarSign, ArrowRight } from 'lucide-react';

interface TopNavProps {
  onNavigate: (sectionId: string) => void;
  activeSection: string;
}

export default function TopNav({ onNavigate, activeSection }: TopNavProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: 'Artboard', target: 'artboard', icon: Layers },
    { label: 'Templates', target: 'templates', icon: Sparkles },
    { label: 'Pricing', target: 'pricing', icon: DollarSign },
  ];

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-hairline bg-canvas/85 backdrop-blur-md">
      <div className="mx-auto flex h-[56px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8" id="top-nav-container">
        {/* Logo / Wordmark */}
        <div 
          className="flex cursor-pointer items-center space-x-2.5" 
          onClick={() => handleLinkClick('hero')}
          id="logo-button"
        >
          {/* Framer Logo Icon - Stylized SVG shape */}
          <svg 
            width="18" 
            height="27" 
            viewBox="0 0 18 27" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            className="text-white hover:text-indigo-400 transition-colors"
          >
            <path d="M0 0H18V9H9L0 0Z" fill="currentColor" />
            <path d="M0 9H18V18H0V9Z" fill="currentColor" />
            <path d="M0 18H9L18 27V18H0Z" fill="currentColor" />
          </svg>
          <span className="font-display font-bold text-[18px] tracking-tight text-white select-none">
            FRAMER<span className="text-[#6366f1] bg-clip-text text-transparent bg-gradient-to-tr from-indigo-400 to-emerald-400">.</span>
          </span>
        </div>

        {/* Center Primary Links */}
        <nav className="hidden md:flex items-center space-x-1" id="desktop-nav">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = activeSection === link.target;
            return (
              <button
                key={link.target}
                onClick={() => handleLinkClick(link.target)}
                className={`group relative flex items-center space-x-1.5 px-3.5 py-1.5 text-[14px] font-medium tracking-tight rounded-full transition-all duration-200 ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-white'
                }`}
                id={`nav-${link.target}`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavBackground"
                    className="absolute inset-0 bg-surface-2 border border-hairline rounded-full -z-10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <Icon className={`h-3.5 w-3.5 transition-transform group-hover:scale-110 ${isActive ? 'text-indigo-400' : 'group-hover:text-indigo-450'}`} />
                <span>{link.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right CTA Pair */}
        <div className="hidden sm:flex items-center space-x-3" id="desktop-ctas">
          <button 
            className="px-4 py-1.5 text-[14px] font-medium tracking-tight text-slate-400 hover:text-white transition-colors cursor-pointer rounded-full bg-transparent"
            id="signin-button"
          >
            Sign in
          </button>
          
          <button 
            onClick={() => handleLinkClick('pricing')}
            className="flex items-center space-x-1 px-4 py-1.5 text-[14px] font-semibold tracking-tight text-indigo-400 bg-indigo-500/10 hover:bg-indigo-500/20 active:scale-[0.98] transition-all border border-indigo-500/30 rounded-full cursor-pointer shadow-sm"
            id="get-started-button"
          >
            <span>Get Started</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Mobile Actions Overlay Trigger */}
        <div className="flex md:hidden items-center space-x-2" id="mobile-control-panel">
          {/* Collapse CTA into standard single action */}
          <button 
            onClick={() => handleLinkClick('pricing')}
            className="px-3.5 py-1.5 text-[12px] font-semibold tracking-tight text-indigo-400 bg-indigo-500/10 border border-indigo-500/30 rounded-full active:scale-[0.98] transition-all cursor-pointer"
            id="mobile-action-button"
          >
            Start Free
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-1 px-2 text-slate-400 hover:text-white transition-all rounded-md"
            aria-label="Toggle menu"
            id="mobile-hamburger-button"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden border-t border-hairline bg-canvas"
            id="mobile-drawer"
          >
            <div className="space-y-1.5 px-4 py-5" id="mobile-navigation-elements">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = activeSection === link.target;
                return (
                  <button
                    key={link.target}
                    onClick={() => handleLinkClick(link.target)}
                    className={`flex w-full items-center space-x-3 px-4 py-3 rounded-lg text-left text-[15px] font-medium transition-all ${
                      isActive ? 'bg-surface-2 text-white' : 'text-slate-400 hover:bg-surface-1 hover:text-white'
                    }`}
                    id={`mobile-nav-${link.target}`}
                  >
                    <Icon className={`h-4 w-4 ${isActive ? 'text-indigo-400' : ''}`} />
                    <span>{link.label}</span>
                  </button>
                );
              })}
              <div className="pt-4 border-t border-hairline flex flex-col space-y-2 px-2" id="mobile-drawer-cta-stack">
                <button 
                  className="w-full text-center py-2.5 text-[14px] font-medium text-slate-400 hover:text-white rounded-md transition-colors cursor-pointer"
                >
                  Sign In to Workspace
                </button>
                <button 
                  onClick={() => handleLinkClick('pricing')}
                  className="w-full text-center py-2.5 text-[14px] font-semibold text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 rounded-full hover:bg-indigo-500/20 active:scale-[0.98] transition-all cursor-pointer"
                >
                  Join Framer Premium
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
