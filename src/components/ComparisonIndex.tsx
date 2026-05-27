import { useState } from 'react';
import { Search, ToggleLeft, ToggleRight, Check, X, ShieldAlert, CircleHelp, HelpCircle } from 'lucide-react';
import { featureMetricsData } from '../data';

export default function ComparisonIndex() {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeCategory, setActiveCategory] = useState<'All' | 'Design' | 'CMS' | 'SEO & Performance' | 'Infrastructure'>('All');
  
  // Custom filter states
  const filteredMetrics = featureMetricsData.filter((item) => {
    const matchesSearch = item.feature.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ['All', 'Design', 'CMS', 'SEO & Performance', 'Infrastructure'] as const;

  // Render checkmark or text value
  const renderValue = (val: string | boolean) => {
    if (typeof val === 'boolean') {
      return val ? (
        <div className="flex justify-center"><Check className="h-4 w-4 text-emerald-400" /></div>
      ) : (
        <div className="flex justify-center"><X className="h-4 w-4 text-slate-700" /></div>
      );
    }
    return <span className="text-[12px] font-mono text-white text-center block leading-tight">{val}</span>;
  };

  return (
    <section id="comparison" className="py-24 border-b border-hairline-soft bg-canvas">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Poster Header */}
        <div className="max-w-2xl mb-12">
          <h2 className="font-display font-medium text-[40px] sm:text-[50px] tracking-tight leading-none text-white">
            Deep Feature Index<span className="text-accent-blue">.</span>
          </h2>
          <p className="mt-3 text-[15px] sm:text-[16px] text-ink-muted leading-relaxed">
            Every layer, every routing protocol, fully audited. Search our core blueprint indexes below to compare capabilities.
          </p>
        </div>

        {/* Search controls + Filter labels */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 select-none" id="table-controls">
          {/* Categories select row */}
          <div className="flex flex-wrap gap-1 bg-surface-1 p-1 rounded-xl border border-hairline">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 text-[12px] font-semibold tracking-tight rounded-lg transition-colors cursor-pointer ${
                  activeCategory === cat ? 'bg-surface-2 text-white border border-hairline/45' : 'text-slate-400 hover:text-white'
                }`}
                id={`filter-comp-${cat.replace(/\s+/g, '-').toLowerCase()}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input text */}
          <div className="relative w-full md:w-72" id="comp-search-wrapper">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
              <Search className="h-3.5 w-3.5 text-ink-muted" />
            </span>
            <input
              type="text"
              placeholder="Search features (e.g. CMS, SEO)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-[13px] bg-surface-1 border border-hairline rounded-xl text-white outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue/20 placeholder-slate-600 transition-all"
              id="feature-search-input"
            />
          </div>
        </div>

        {/* Matrix Comparison Table */}
        <div className="border border-hairline rounded-2xl bg-surface-1 overflow-hidden shadow-2xl" id="feature-comparison-wrapper">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse table-fixed min-w-[700px]">
              
              {/* Table Column headers groups */}
              <thead className="bg-surface-2 border-b border-hairline select-none text-[12px] font-semibold uppercase tracking-wider text-slate-450" id="comparison-headers">
                <tr>
                  <th className="py-4.5 px-6 font-display font-bold w-[34%] text-white">Features Blueprint</th>
                  <th className="py-4.5 px-4 text-center w-[16.5%]">Free</th>
                  <th className="py-4.5 px-4 text-center w-[16.5%]">Mini</th>
                  <th className="py-4.5 px-4 text-center w-[16.5%] text-white border-x border-hairline bg-indigo-500/5">Pro</th>
                  <th className="py-4.5 px-4 text-center w-[16.5%]">Enterprise</th>
                </tr>
              </thead>

              {/* Table body */}
              <tbody className="divide-y divide-hairline-soft text-[14px]">
                {filteredMetrics.length > 0 ? (
                  filteredMetrics.map((item, index) => (
                    <tr 
                      key={`${item.feature}-${index}`}
                      className="hover:bg-surface-2/40 transition-colors bg-transparent"
                    >
                      {/* Feature name */}
                      <td className="py-4 px-6 font-medium text-white flex items-center justify-between">
                        <span>{item.feature}</span>
                        <span className="text-[10px] font-mono text-slate-500 bg-canvas px-1.5 py-0.5 rounded uppercase border border-hairline">
                          {item.category}
                        </span>
                      </td>
                      
                      {/* Free */}
                      <td className="py-4 px-4 text-center text-ink-muted">
                        {renderValue(item.free)}
                      </td>
                      
                      {/* Mini */}
                      <td className="py-4 px-4 text-center text-ink-muted">
                        {renderValue(item.basic)}
                      </td>
                      
                      {/* Pro (featured column) */}
                      <td className="py-4 px-4 text-center text-white border-x border-hairline bg-indigo-500/5 font-semibold">
                        {renderValue(item.pro)}
                      </td>
                      
                      {/* Enterprise */}
                      <td className="py-4 px-4 text-center text-ink-muted">
                        {renderValue(item.enterprise)}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="py-12 px-6 text-center select-none text-ink-muted">
                      <div className="flex flex-col items-center justify-center space-y-2">
                        <ShieldAlert className="h-5 w-5 text-indigo-400 animate-pulse" />
                        <p className="text-[14px] font-semibold text-white">No custom blueprint found</p>
                        <p className="text-[11px] font-mono">Try adjusting your search query keyword</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>

            </table>
          </div>
        </div>

      </div>
    </section>
  );
}
