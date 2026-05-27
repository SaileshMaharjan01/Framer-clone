import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronRight, MessageSquareCode } from 'lucide-react';
import { faqData } from '../data';

export default function FaqSection() {
  const [openId, setOpenId] = useState<string | null>('faq-1'); // Default open first row
  const [activeFaqTab, setActiveFaqTab] = useState<'All' | 'Billing' | 'Features' | 'Publishing' | 'AI & SEO'>('All');

  const faqCategories = ['All', 'Billing', 'Features', 'Publishing', 'AI & SEO'] as const;

  const filteredFaqs = activeFaqTab === 'All'
    ? faqData
    : faqData.filter(item => item.category === activeFaqTab);

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-24 border-b border-hairline-soft bg-canvas">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        
        {/* Poster Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-surface-1 border border-hairline rounded-full px-3.5 py-1.5 mb-5 select-none text-[12px] font-semibold text-ink-muted">
            <HelpCircle className="h-3.5 w-3.5 text-indigo-400 animate-bounce" />
            <span className="uppercase tracking-widest text-ink-muted">FREQUENT QUESTIONS</span>
          </div>
          <h2 className="font-display font-medium text-[42px] sm:text-[52px] tracking-tight leading-none text-white max-w-2xl mx-auto">
            Design Answers<span className="text-accent-blue">.</span>
          </h2>
          <p className="mt-3 text-[16px] text-ink-muted max-w-md mx-auto">
            Clear guidelines on billing bounds, site deployment limits, and collaborative workflows.
          </p>

          {/* Quick FAQ Categories selector */}
          <div className="flex flex-wrap justify-center gap-1.5 mt-8 select-none" id="faq-categories-list">
            <div className="bg-surface-1 p-1 rounded-xl border border-hairline flex flex-wrap gap-1">
              {faqCategories.map((tab) => (
                <button
                  key={tab}
                  onClick={() => {
                    setActiveFaqTab(tab);
                    setOpenId(null);
                  }}
                  className={`px-3 py-1 text-[12px] font-semibold tracking-tight rounded-lg transition-colors cursor-pointer ${
                    activeFaqTab === tab ? 'bg-surface-2 text-white border border-hairline/45' : 'text-slate-400 hover:text-white'
                  }`}
                  id={`btn-faq-tab-${tab.replace(/\s+/g, '-').toLowerCase()}`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* FAQ list structure */}
        <div className="space-y-3" id="accordion-container">
          {filteredFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div 
                key={faq.id}
                className="bg-surface-1 border border-hairline hover:border-slate-700 transition-all duration-200 rounded-xl overflow-hidden"
                id={`accordion-row-${faq.id}`}
              >
                
                {/* Header Toggle row */}
                <button
                  onClick={() => toggleAccordion(faq.id)}
                  className="w-full text-left py-5 px-6 flex items-center justify-between cursor-pointer select-none outline-none group"
                >
                  <div className="flex items-center space-x-3.5 pr-4">
                    <MessageSquareCode className={`h-4.5 w-4.5 shrink-0 transition-colors ${isOpen ? 'text-indigo-400' : 'text-slate-500 group-hover:text-white'}`} />
                    <span className="text-[15px] sm:text-[16px] font-semibold text-white tracking-tight leading-snug group-hover:text-indigo-400 transition-colors">
                      {faq.question}
                    </span>
                  </div>
                  
                  {/* Rotate chevron indicator */}
                  <div className="p-1.5 bg-surface-2 border border-hairline rounded-lg transition-all group-hover:bg-slate-800">
                    <ChevronRight className={`h-4.5 w-4.5 text-white transition-transform duration-250 ${isOpen ? 'rotate-90 text-indigo-400' : ''}`} />
                  </div>
                </button>

                {/* Animated expandable content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-1 text-[14px] text-ink-muted font-sans leading-relaxed border-t border-hairline-soft/60">
                        <p>{faq.answer}</p>
                        
                        {/* Micro meta detail */}
                        <div className="mt-4 pt-3 border-t border-hairline-soft/40 flex justify-between text-[10px] font-mono select-none">
                          <span>FAQ_META_TAG</span>
                          <span className="text-slate-600 uppercase">{faq.category} SECTIONS</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
