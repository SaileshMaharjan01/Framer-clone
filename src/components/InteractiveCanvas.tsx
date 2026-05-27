import { useState } from 'react';
import { motion } from 'motion/react';
import { Layers, Move, Settings, Box, CornerRightDown, AlignLeft, AlignCenter, Sparkles } from 'lucide-react';

export default function InteractiveCanvas() {
  // Mock Builder States
  const [activePreset, setActivePreset] = useState<'saas' | 'portfolio' | 'agency'>('saas');
  const [accentColor, setAccentColor] = useState<string>('#6a4cf5'); // default gradient-violet
  const [borderRadius, setBorderRadius] = useState<number>(15); // rounded.lg/xl default
  const [padding, setPadding] = useState<number>(32); // vertical margin slider
  const [alignment, setAlignment] = useState<'left' | 'center'>('center');
  const [selectedSubElement, setSelectedSubElement] = useState<'hero' | 'cta' | 'cards' | null>(null);

  const presets = {
    saas: {
      tag: 'NEXUS PRO',
      title: 'Automate your web interactions in seconds.',
      desc: 'Connect databases, build absolute grids, and deploy to custom Edge CDNs with zero configs required.',
      cta: 'Request early access',
      card1: '15ms Edge Response',
      card2: 'Multi-variant A/B',
    },
    portfolio: {
      tag: 'CREATIVE PORTFOLIO',
      title: 'I shape high performing digital products.',
      desc: 'Visual developer and motion designer crafting highly tactile user-interfaces for startups worldwide.',
      cta: 'View works',
      card1: 'Client Index (12+)',
      card2: 'Latest Awards',
    },
    agency: {
      tag: 'ALPHA STUDIO',
      title: 'Creating the next design standard.',
      desc: 'A full-service physical & digital collective crafting distinct identities. We reject standard defaults.',
      cta: 'Build with us',
      card1: 'Brand Sprint Protocol',
      card2: '3D Spatial Pipelines',
    }
  };

  const currentPreset = presets[activePreset];

  // Helper to resolve presets hex colors to tailwind names or just inline styles
  const colorSwatches = [
    { label: 'Violet', value: '#6a4cf5' },
    { label: 'Magenta', value: '#d44df0' },
    { label: 'Orange', value: '#ff7a3d' },
    { label: 'Blue', value: '#0099ff' },
  ];

  return (
    <section id="artboard" className="py-24 border-b border-hairline bg-canvas">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Poster Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-surface-1 border border-hairline rounded-full px-3.5 py-1.5 mb-5 cursor-default select-none">
            <Layers className="h-3.5 w-3.5 text-accent-blue animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-widest text-ink-muted">Real-time Editor Showcase</span>
          </div>
          <h2 className="font-display font-medium text-[48px] sm:text-[62px] tracking-tight leading-none text-white max-w-3xl mx-auto">
            The web is your blank artboard<span className="text-accent-blue">.</span>
          </h2>
          <p className="mt-4 text-[16px] sm:text-[18px] text-ink-muted max-w-xl mx-auto font-sans leading-relaxed">
            Interact with the control pane below to watch the live workspace compile CSS properties instantly. Highlight nodes to inspect vectors.
          </p>
        </div>

        {/* Builder Studio Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-2" id="canvas-grid-root">
          
          {/* LEFT Sidebar Controls Panel - Surface-1 */}
          <div className="lg:col-span-4 bg-surface-1 border border-hairline rounded-2xl flex flex-col justify-between p-6 select-none relative shadow-xl overflow-hidden" id="editor-left-sidebar">
            <div className="absolute top-0 right-0 p-3 text-[10px] font-mono text-slate-600 tracking-normal pointer-events-none">
              CTRL_PANEL_v4.11
            </div>

            <div className="space-y-8">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-hairline pb-4">
                <div className="flex items-center space-x-2">
                  <Settings className="h-4 w-4 text-accent-blue" />
                  <span className="text-[13px] font-bold text-white tracking-wider uppercase">Artboard Properties</span>
                </div>
                <span className="bg-surface-2 text-accent-blue border border-hairline text-[10px] font-mono rounded px-1.5 py-0.5">
                  LIVE COMPILER
                </span>
              </div>

              {/* Step 1: Template Content Preset Selector */}
              <div>
                <label className="block text-[12px] font-semibold tracking-wider text-ink-muted uppercase mb-3 flex items-center space-x-1">
                  <span>1. Content Preset</span>
                </label>
                <div className="grid grid-cols-3 gap-2" id="preset-selector-row">
                  {(['saas', 'portfolio', 'agency'] as const).map((p) => (
                    <button
                      key={p}
                      onClick={() => {
                        setActivePreset(p);
                        setSelectedSubElement(null);
                      }}
                      className={`py-2 px-3 text-[12px] font-semibold rounded-lg border uppercase transition-all duration-200 cursor-pointer ${
                        activePreset === p
                          ? 'bg-surface-2 border-accent-blue text-white shadow-md'
                          : 'bg-canvas border-hairline text-ink-muted hover:text-white hover:border-slate-700'
                      }`}
                      id={`pbtn-${p}`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Accent Swatches */}
              <div>
                <label className="block text-[12px] font-semibold tracking-wider text-ink-muted uppercase mb-3">
                  2. Brand Accent
                </label>
                <div className="flex items-center space-x-3.5" id="color-swatches-row">
                  {colorSwatches.map((color) => (
                    <button
                      key={color.value}
                      onClick={() => setAccentColor(color.value)}
                      style={{ backgroundColor: color.value }}
                      className={`h-7 w-7 rounded-full border-2 transition-transform duration-200 cursor-pointer ${
                        accentColor === color.value 
                          ? 'border-white scale-125 shadow-lg' 
                          : 'border-transparent hover:scale-110'
                      }`}
                      title={color.label}
                      id={`swatch-${color.label.toLowerCase()}`}
                    />
                  ))}
                </div>
              </div>

              {/* Step 3: Alignments */}
              <div>
                <label className="block text-[12px] font-semibold tracking-wider text-ink-muted uppercase mb-3 flex items-center justify-between">
                  <span>3. Layout Alignment</span>
                  <span className="text-[11px] font-mono text-accent-blue">{alignment}</span>
                </label>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setAlignment('center')}
                    className={`flex-1 py-1.5 flex items-center justify-center space-x-1.5 rounded-md border text-[12px] font-semibold uppercase cursor-pointer transition-all ${
                      alignment === 'center'
                        ? 'bg-surface-2 border-accent-blue text-white'
                        : 'bg-canvas border-hairline text-ink-muted hover:text-white'
                    }`}
                  >
                    <AlignCenter className="h-3.5 w-3.5" />
                    <span>Center</span>
                  </button>
                  <button
                    onClick={() => setAlignment('left')}
                    className={`flex-1 py-1.5 flex items-center justify-center space-x-1.5 rounded-md border text-[12px] font-semibold uppercase cursor-pointer transition-all ${
                      alignment === 'left'
                        ? 'bg-surface-2 border-accent-blue text-white'
                        : 'bg-canvas border-hairline text-ink-muted hover:text-white'
                    }`}
                  >
                    <AlignLeft className="h-3.5 w-3.5" />
                    <span>Left-aligned</span>
                  </button>
                </div>
              </div>

              {/* Step 4: Spacing Padding (Slider) */}
              <div>
                <div className="flex justify-between text-[12px] font-semibold tracking-wider text-ink-muted uppercase mb-2">
                  <span>4. Padding Height</span>
                  <span className="font-mono text-white text-[13px]">{padding}px</span>
                </div>
                <input
                  type="range"
                  min="16"
                  max="64"
                  value={padding}
                  onChange={(e) => setPadding(Number(e.target.value))}
                  className="w-full h-1 bg-canvas rounded-lg appearance-none cursor-ew-resize accent-accent-blue outline-none"
                  id="padding-input-slider"
                />
                <div className="flex justify-between text-[10px] font-mono text-slate-600 mt-1">
                  <span>MIN: 16px</span>
                  <span>MAX: 64px</span>
                </div>
              </div>

              {/* Step 5: Border Radius slider */}
              <div>
                <div className="flex justify-between text-[12px] font-semibold tracking-wider text-ink-muted uppercase mb-2">
                  <span>5. Corner Radius</span>
                  <span className="font-mono text-white text-[13px]">{borderRadius}px</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="30"
                  value={borderRadius}
                  onChange={(e) => setBorderRadius(Number(e.target.value))}
                  className="w-full h-1 bg-canvas rounded-lg appearance-none cursor-ew-resize accent-accent-blue outline-none"
                  id="radius-input-slider"
                />
                <div className="flex justify-between text-[10px] font-mono text-slate-600 mt-1">
                  <span>SHARP: 0px</span>
                  <span>ROUND: 30px</span>
                </div>
              </div>
            </div>

            {/* Micro-Telemetry Console */}
            <div className="mt-8 pt-6 border-t border-hairline font-mono text-[11px] text-slate-600 space-y-1">
              <p className="flex justify-between">
                <span>CSS.accentColor</span>
                <span className="text-ink-muted">{accentColor}</span>
              </p>
              <p className="flex justify-between">
                <span>CSS.borderRadius</span>
                <span className="text-ink-muted">{borderRadius}px</span>
              </p>
              <p className="flex justify-between">
                <span>CSS.paddingBlock</span>
                <span className="text-ink-muted">{padding}px</span>
              </p>
              <p className="flex justify-between">
                <span>Active Artboard</span>
                <span className="text-accent-blue">artboard_viewport_x9</span>
              </p>
            </div>
          </div>

          {/* RIGHT Main Grid Mockup Frame - Canvas Representation */}
          <div className="lg:col-span-8 flex flex-col" id="editor-working-workspace">
            {/* Toolbar status */}
            <div className="bg-surface-1 border border-hairline rounded-t-xl px-4 py-2 flex items-center justify-between font-mono text-[11px] text-ink-muted select-none">
              <div className="flex items-center space-x-1.5">
                <div className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
                <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
                <div className="h-2.5 w-2.5 rounded-full bg-green-500/80" />
                <span className="text-slate-600 ml-2">|</span>
                <span className="text-white font-medium flex items-center space-x-1">
                  <span>artboard.framer.canvas</span>
                </span>
              </div>
              <div className="flex items-center space-x-3 text-slate-600">
                <span className="hover:text-white transition-colors cursor-pointer flex items-center space-x-1">
                  <Box className="h-3 w-3 text-ink-muted" />
                  <span>100%</span>
                </span>
                <span>•</span>
                <span>W: 840px</span>
              </div>
            </div>

            {/* Grid Workspace */}
            <div 
              style={{
                backgroundImage: 'radial-gradient(var(--color-surface-2) 1.2px, transparent 1.2px)',
                backgroundSize: '16px 16px'
              }}
              className="flex-1 min-h-[460px] bg-canvas border-x border-b border-hairline rounded-b-xl flex items-center justify-center p-4 sm:p-8 relative overflow-hidden"
              id="live-grid-workspace"
            >
              {/* Subtle visual guides */}
              <div className="absolute top-4 left-4 font-mono text-[10px] text-slate-600 pointer-events-none select-none">
                GRID_GUIDE_LINE_X
              </div>
              <div className="absolute bottom-4 right-4 font-mono text-[10px] text-slate-600 pointer-events-none select-none">
                W: 100% x H: 100%
              </div>

              {/* Rendered Live Website Component */}
              <motion.div
                layout
                style={{
                  paddingTop: `${padding}px`,
                  paddingBottom: `${padding}px`,
                }}
                className={`w-full max-w-xl bg-surface-1/95 border border-hairline shadow-2xl relative transition-all duration-300 before:absolute before:inset-0 before:bg-gradient-to-br before:from-white/[0.02] before:to-transparent before:pointer-events-none ${
                  alignment === 'center' ? 'text-center' : 'text-left'
                }`}
                animate={{ borderRadius: `${borderRadius}px` }}
                id="interactive-mockup-body"
              >
                {/* Element Hover selection rings - Active Node indicators if selected */}

                {/* Sub-node Selection: HERO INFO */}
                <div 
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedSubElement('hero');
                  }}
                  className={`group relative px-6 cursor-pointer mx-2 rounded py-2 ${
                    selectedSubElement === 'hero' ? 'ring-1 ring-accent-blue bg-accent-blue/5' : 'hover:bg-white/[0.01]'
                  }`}
                  id="mocknode-hero"
                >
                  {/* Real-time floating dimension tags */}
                  {selectedSubElement === 'hero' && (
                    <div className="absolute -top-3.5 left-2 bg-accent-blue text-white text-[9px] font-mono font-bold px-1.5 py-0.5 rounded shadow flex items-center space-x-1 z-10">
                      <Move className="h-2 w-2" />
                      <span>TextNode (H: auto)</span>
                    </div>
                  )}

                  {/* Micro Accent Tag */}
                  <span 
                    style={{ color: accentColor }}
                    className="inline-block text-[11px] font-bold tracking-widest uppercase mb-3.5 transition-colors"
                  >
                    {currentPreset.tag}
                  </span>

                  {/* Headline */}
                  <h3 className="font-display font-medium text-[24px] sm:text-[34px] text-white tracking-tight leading-tight mb-4">
                    {currentPreset.title}
                  </h3>

                  {/* Desc */}
                  <p className="text-[13px] sm:text-[14px] text-ink-muted leading-relaxed max-w-md mx-auto">
                    {currentPreset.desc}
                  </p>
                </div>

                {/* Sub-node Selection: Cards Row */}
                <div 
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedSubElement('cards');
                  }}
                  className={`group relative mt-6 px-6 cursor-pointer mx-2 rounded py-2 ${
                    selectedSubElement === 'cards' ? 'ring-1 ring-accent-blue bg-accent-blue/5' : 'hover:bg-white/[0.01]'
                  }`}
                  id="mocknode-cards"
                >
                  {selectedSubElement === 'cards' && (
                    <div className="absolute -top-3.5 left-2 bg-accent-blue text-white text-[9px] font-mono font-bold px-1.5 py-0.5 rounded shadow flex items-center space-x-1 z-10">
                      <Move className="h-2 w-2" />
                      <span>FlexRow (W: 100%)</span>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-3.5 max-w-md mx-auto" id="interactive-rendered-cards">
                    <div className="bg-surface-2 border border-hairline p-3 text-left rounded-lg hover:border-slate-700 transition-colors">
                      <div className="h-1.5 w-1.5 rounded-full mb-2" style={{ backgroundColor: accentColor }} />
                      <p className="text-white text-[12px] font-semibold">{currentPreset.card1}</p>
                      <p className="text-ink-muted text-[10px] uppercase tracking-wider mt-0.5">Performance index</p>
                    </div>
                    <div className="bg-surface-2 border border-hairline p-3 text-left rounded-lg hover:border-slate-700 transition-colors">
                      <div className="h-1.5 w-1.5 rounded-full mb-2" style={{ backgroundColor: accentColor }} />
                      <p className="text-white text-[12px] font-semibold">{currentPreset.card2}</p>
                      <p className="text-ink-muted text-[10px] uppercase tracking-wider mt-0.5">Verified core</p>
                    </div>
                  </div>
                </div>

                {/* Sub-node Selection: CTA */}
                <div 
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedSubElement('cta');
                  }}
                  className={`group relative mt-8 px-6 cursor-pointer mx-2 rounded py-2 ${
                    selectedSubElement === 'cta' ? 'ring-1 ring-accent-blue bg-accent-blue/5' : 'hover:bg-white/[0.01]'
                  }`}
                  id="mocknode-cta"
                >
                  {selectedSubElement === 'cta' && (
                    <div className="absolute -top-3.5 left-2 bg-accent-blue text-white text-[9px] font-mono font-bold px-1.5 py-0.5 rounded shadow flex items-center space-x-1 z-10">
                      <Move className="h-2 w-2" />
                      <span>ButtonNode (H: 40px)</span>
                    </div>
                  )}

                  <div className={`flex ${alignment === 'center' ? 'justify-center' : 'justify-start'}`} id="render-cta-container">
                    <button 
                      style={{ 
                        backgroundColor: accentColor,
                        borderRadius: `${Math.min(borderRadius, 100)}px`
                      }}
                      className="px-5 py-2.5 text-[13px] font-bold text-white transition-opacity duration-200 outline-none flex items-center space-x-2 border border-white/10 active:scale-[0.97] cursor-pointer"
                      id="mock-cta"
                    >
                      <span>{currentPreset.cta}</span>
                      <CornerRightDown className="h-3.5 w-3.5 animate-bounce" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Workspace help line */}
            <div className="mt-3 text-center sm:text-right text-[11px] font-mono text-slate-600 select-none">
              <span>* Click elements inside the artboard to select vectors and analyze design variables</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
