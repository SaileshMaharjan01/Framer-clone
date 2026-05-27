import { ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const footerGroups = [
    {
      title: 'Canvas Workspace',
      links: [
        { label: 'Artboard Grid', target: 'artboard' },
        { label: 'Spring Physics', target: 'artboard' },
        { label: 'Framer AI Instant', target: 'hero' },
        { label: 'Inter OpenType Specs', target: 'templates' },
      ],
    },
    {
      title: 'Design Source',
      links: [
        { label: 'Nudge Agency Folio', target: 'templates' },
        { label: 'Sentinel Web3', target: 'templates' },
        { label: 'Apex Platform', target: 'templates' },
        { label: 'Gallery Showcase', target: 'templates' },
      ],
    },
    {
      title: 'Scale & Matrix',
      links: [
        { label: 'Mini Tier', target: 'pricing' },
        { label: 'Pro Modules', target: 'pricing' },
        { label: 'Comparison Matrix', target: 'comparison' },
        { label: 'Team seats scaling', target: 'pricing' },
      ],
    },
    {
      title: 'Framer Club',
      links: [
        { label: 'Design Community', url: 'https://framer.com' },
        { label: 'Expert Profiles', url: 'https://framer.com' },
        { label: 'Partner Sprints', url: 'https://framer.com' },
        { label: 'Status Core', url: 'https://framer.com' },
      ],
    },
  ];

  return (
    <footer className="bg-canvas border-t border-hairline-soft pt-20 pb-12 select-none" id="footer-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Core Links Columns Grid */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 pb-16 border-b border-hairline-soft" id="footer-columns">
          
          {/* Framer Wordmark Left Branding column */}
          <div className="col-span-2 space-y-4">
            <div 
              onClick={() => onNavigate('hero')}
              className="flex items-center space-x-2.5 cursor-pointer inline-flex"
            >
              <svg 
                width="16" 
                height="24" 
                viewBox="0 0 18 27" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
                className="text-white hover:text-accent-blue transition-colors"
              >
                <path d="M0 0H18V9H9L0 0Z" fill="currentColor" />
                <path d="M0 9H18V18H0V9Z" fill="currentColor" />
                <path d="M0 18H9L18 27V18H0Z" fill="currentColor" />
              </svg>
              <span className="font-display font-medium text-[16px] tracking-tight text-white uppercase group">
                FRAMER<span className="text-accent-blue">.</span>
              </span>
            </div>
            
            <p className="text-[13px] text-ink-muted leading-relaxed max-w-xs pr-6">
              A confident dark-canvas builder marketing site. Crafted to mimic physical posters with aggressive negative layouts.
            </p>

            {/* Accent badge */}
            <div className="inline-flex items-center space-x-2 bg-surface-1 border border-hairline rounded-full px-3 py-1 text-[11px] text-ink-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 animate-pulse" />
              <span className="font-mono">SERVER_CDN_ACTIVE</span>
            </div>
          </div>

          {/* Links groups */}
          {footerGroups.map((group) => (
            <div key={group.title} className="space-y-4.5" id={`fgroup-${group.title.replace(/\s+/g, '-').toLowerCase()}`}>
              <h4 className="text-[12px] font-bold uppercase tracking-wider text-white">
                {group.title}
              </h4>
              <ul className="space-y-2.5" id={`ful-${group.title.replace(/\s+/g, '-').toLowerCase()}`}>
                {group.links.map((link) => {
                  const isExternal = 'url' in link;
                  return (
                    <li key={link.label}>
                      {isExternal ? (
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[13px] text-ink-muted hover:text-white transition-colors flex items-center space-x-0.5 group leading-tight"
                        >
                          <span>{link.label}</span>
                          <ArrowUpRight className="h-3 w-3 text-slate-650 group-hover:text-accent-blue transition-colors" />
                        </a>
                      ) : (
                        <button
                          onClick={() => onNavigate(link.target!)}
                          className="text-[13px] text-ink-muted hover:text-white transition-colors text-left bg-transparent p-0 border-0 leading-tight cursor-pointer"
                        >
                          {link.label}
                        </button>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}

        </div>

        {/* Bottom Disclaimers */}
        <div className="pt-8 flex flex-col sm:flex-row items-center sm:justify-between gap-4 text-center select-none" id="footer-coledit">
          <div>
            <p className="text-[12px] text-slate-600 font-mono tracking-tight leading-relaxed">
              © {currentYear} Framer Interactive Studio. Designed with absolute negative tracking. All guidelines respected.
            </p>
          </div>
          
          <div className="flex items-center space-x-5 text-[12px] text-slate-500 font-mono">
            <span className="hover:text-accent-blue transition-colors cursor-pointer">Security Ledger</span>
            <span className="text-hairline-soft">|</span>
            <span className="hover:text-accent-blue transition-colors cursor-pointer">Artboard Logs</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
