import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Grid, ArrowUpRight, Coins, Gauge, Monitor, Palette, CircleAlert } from 'lucide-react';
import { templatesData } from '../data';
import { Template } from '../types';

export default function TemplatesShowcase() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Agency' | 'Portfolio' | 'Startup' | 'SaaS'>('All');
  const [activeDetailTemplate, setActiveDetailTemplate] = useState<Template | null>(null);

  const categories = ['All', 'Agency', 'Portfolio', 'Startup', 'SaaS'] as const;

  const filteredTemplates = selectedCategory === 'All'
    ? templatesData
    : templatesData.filter(t => t.category === selectedCategory);

  return (
    <section id="templates" className="py-24 border-b border-hairline-soft bg-canvas">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Gallery Poster Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center space-x-2 bg-surface-1 border border-hairline rounded-full px-3.5 py-1.5 mb-5 select-none text-[12px] font-semibold text-ink-muted">
              <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
              <span className="uppercase tracking-widest text-ink-muted">PREMIUM SOURCE CODES</span>
            </div>
            <h2 className="font-display font-medium text-[42px] sm:text-[54px] tracking-tight leading-none text-white">
              Built with Framer<span className="text-accent-blue">.</span>
            </h2>
            <p className="mt-4 text-[16px] text-ink-muted leading-relaxed font-sans">
              No templates should look generated. Browse world-class layouts crafted by top visual designers in the Framer ecosystem. Multi-breakpoint responsive out of the box.
            </p>
          </div>

          {/* Categories Tab Selector filter */}
          <div className="flex flex-wrap gap-1.5 bg-surface-1 p-1.5 rounded-full border border-hairline self-start" id="template-tabs-container">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`relative px-4 py-1.5 text-[13px] font-semibold tracking-tight rounded-full transition-colors cursor-pointer ${
                  selectedCategory === cat ? 'text-white' : 'text-slate-400 hover:text-white'
                }`}
                id={`cat-tab-${cat.toLowerCase()}`}
              >
                {selectedCategory === cat && (
                  <motion.div
                    layoutId="activeCategoryBackground"
                    className="absolute inset-0 bg-surface-2 border border-hairline rounded-full -z-10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span>{cat}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="templates-grid-wrapper">
          <AnimatePresence mode="popLayout">
            {filteredTemplates.map((template) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                key={template.id}
                className="group relative bg-surface-1 border border-hairline rounded-2xl p-3.5 flex flex-col justify-between hover:border-slate-700 hover:shadow-2xl transition-all duration-300"
                id={`template-card-${template.id}`}
              >
                
                {/* Image Placeholder Spotlight Frame */}
                <div 
                  className="aspect-video w-full rounded-xl flex items-center justify-center relative overflow-hidden mb-5 transition-all group-hover:scale-[1.01]"
                  style={{
                    background: `linear-gradient(135deg, ${template.gradientFrom}10, ${template.gradientTo}35)`
                  }}
                >
                  {/* Subtle canvas dots on template image */}
                  <div 
                    className="absolute inset-0 opacity-10 pointer-events-none" 
                    style={{
                      backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
                      backgroundSize: '12px 12px'
                    }}
                  />
                  
                  {/* Outer vibrant spotlight blur bubble */}
                  <div 
                    className="absolute w-36 h-36 rounded-full blur-[48px] opacity-60"
                    style={{ backgroundColor: template.accentColor }}
                  />

                  {/* Aesthetic visual mockup element */}
                  <div className="relative bg-canvas/70 border border-hairline rounded-xl px-5 py-3 shadow-md max-w-[80%] backdrop-blur-sm select-none">
                    <p className="text-[10px] uppercase tracking-widest font-bold" style={{ color: template.accentColor }}>
                      {template.category}
                    </p>
                    <h4 className="text-white font-display text-[15px] font-bold mt-1 tracking-tight leading-none truncate block">
                      {template.title}
                    </h4>
                    <div className="h-1 w-12 rounded-full mt-3" style={{ backgroundColor: template.accentColor }} />
                  </div>

                  {/* Accent tag in corner */}
                  <div className="absolute top-2.5 right-2.5 bg-canvas/80 border border-hairline rounded-full px-2.5 py-0.5 text-[10px] text-white font-mono uppercase tracking-widest">
                    <span>{template.category}</span>
                  </div>
                </div>

                {/* Info block */}
                <div>
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-white font-display text-[17px] font-semibold tracking-tight group-hover:text-amber-300 transition-colors leading-snug">
                        {template.title}
                      </h3>
                      <p className="text-ink-muted text-[12px] font-sans mt-0.5">
                        by <span className="text-white font-medium">@{template.author}</span>
                      </p>
                    </div>
                    
                    <span className="font-mono text-white text-[15px] font-bold tracking-tight px-3 py-1 bg-surface-2 border border-hairline rounded-lg">
                      {template.price === 0 ? 'FREE' : `$${template.price}`}
                    </span>
                  </div>

                  {/* Buttons details trigger */}
                  <div className="mt-5 pt-4 border-t border-hairline-soft flex items-center justify-between gap-3" id="template-card-footer">
                    <button 
                      onClick={() => setActiveDetailTemplate(template)}
                      className="flex-1 py-2 text-center text-[12px] font-bold text-white bg-surface-2 border border-hairline hover:bg-slate-800 hover:border-slate-700 transition-all rounded-lg select-none cursor-pointer flex items-center justify-center space-x-1.5"
                      id={`btn-details-${template.id}`}
                    >
                      <Grid className="h-3.5 w-3.5 text-indigo-400" />
                      <span>Blueprint Specs</span>
                    </button>
                    
                    <button 
                      className="p-2 bg-surface-2 border border-hairline hover:bg-white hover:text-black hover:border-white text-white transition-all rounded-lg cursor-pointer flex items-center justify-center"
                      title="Live preview in workspace"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>

                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Slide detail blueprint overlay modal */}
        <AnimatePresence>
          {activeDetailTemplate && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-canvas/80 backdrop-blur-md"
              onClick={() => setActiveDetailTemplate(null)}
              id="blueprint-modal-overlay"
            >
              <motion.div 
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 15 }}
                className="bg-surface-1 border border-hairline rounded-2xl w-full max-w-lg p-6 relative overflow-hidden select-none"
                onClick={(e) => e.stopPropagation()}
                id="blueprint-modal-card"
              >
                {/* Background ambient spotlight representing design wireframe */}
                <div 
                  className="absolute top-0 right-0 w-32 h-32 rounded-full blur-[48px] opacity-15 pointer-events-none"
                  style={{ backgroundColor: activeDetailTemplate.accentColor }}
                />

                <div className="flex items-center justify-between pb-4 border-b border-hairline mb-6">
                  <div className="flex items-center space-x-2">
                    <Palette className="h-4 w-4 text-accent-blue" />
                    <span className="text-[12px] font-mono uppercase tracking-wider text-ink-muted">Framer System Inspector</span>
                  </div>
                  <button 
                    onClick={() => setActiveDetailTemplate(null)}
                    className="p-1 text-ink-muted hover:text-white hover:bg-surface-2 rounded-full transition-all cursor-pointer text-xs"
                  >
                    CLOSE
                  </button>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-white font-display text-[26px] font-semibold tracking-tight leading-none">
                      {activeDetailTemplate.title}
                    </h3>
                    <p className="text-ink-muted text-[14px] mt-1.5">
                      Visual Blueprint compiled by <span className="text-accent-blue">@{activeDetailTemplate.author}</span>
                    </p>
                  </div>

                  {/* Blueprint Metrics Row Specs */}
                  <div className="grid grid-cols-3 gap-4" id="blueprint-stats">
                    <div className="bg-surface-2 border border-hairline rounded-xl p-3">
                      <div className="flex items-center space-x-1.5 mb-1 text-ink-muted">
                        <Gauge className="h-3.5 w-3.5 text-[#22c55e]" />
                        <span className="text-[10px] font-bold uppercase tracking-wider">Speed Index</span>
                      </div>
                      <p className="text-white text-[16px] font-mono font-bold">99 / 100</p>
                    </div>
                    <div className="bg-surface-2 border border-hairline rounded-xl p-3">
                      <div className="flex items-center space-x-1.5 mb-1 text-ink-muted">
                        <Monitor className="h-3.5 w-3.5 text-orange-400" />
                        <span className="text-[10px] font-bold uppercase tracking-wider">Breakpoints</span>
                      </div>
                      <p className="text-white text-[16px] font-mono font-bold">3 (M, T, D)</p>
                    </div>
                    <div className="bg-surface-2 border border-hairline rounded-xl p-3">
                      <div className="flex items-center space-x-1.5 mb-1 text-ink-muted">
                        <Coins className="h-3.5 w-3.5 text-accent-blue" />
                        <span className="text-[10px] font-bold uppercase tracking-wider">Ledge Cost</span>
                      </div>
                      <p className="text-white text-[16px] font-mono font-bold">
                        {activeDetailTemplate.price === 0 ? 'FREE' : `$${activeDetailTemplate.price} USD`}
                      </p>
                    </div>
                  </div>

                  {/* Technical description details list */}
                  <div className="bg-canvas border border-hairline rounded-xl p-4 text-[13px] text-ink-muted space-y-3 font-sans leading-relaxed">
                    <p className="flex items-start">
                      <CircleAlert className="h-4 w-4 text-accent-blue shrink-0 mr-2.5 mt-0.5" />
                      <span>This responsive template features bespoke Inter Variable font mappings with custom CSS styles pre-loaded. Perfect for single-page portfolio conversions or fast software wireframing.</span>
                    </p>
                    <div className="pt-2 border-t border-hairline-soft flex justify-between text-[11px] font-mono">
                      <span>accent-color-hex</span>
                      <span className="text-white" style={{ color: activeDetailTemplate.accentColor }}>{activeDetailTemplate.accentColor}</span>
                    </div>
                    <div className="flex justify-between text-[11px] font-mono">
                      <span>hosting-ready</span>
                      <span className="text-[#22c55e]">Edge Verified</span>
                    </div>
                  </div>

                  <button 
                    onClick={() => setActiveDetailTemplate(null)}
                    className="w-full py-3 text-center text-white bg-indigo-600 hover:bg-indigo-500 rounded-full text-[14px] font-semibold tracking-tight active:scale-[0.98] transition-all cursor-pointer shadow-lg shadow-indigo-600/20"
                  >
                    Confirm Import to Artboard
                  </button>
                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
