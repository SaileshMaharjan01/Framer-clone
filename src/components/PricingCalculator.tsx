import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Shield, UserPlus, FileText, Settings, HeartHandshake } from 'lucide-react';
import { pricingPlans } from '../data';

export default function PricingCalculator() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');
  const [seats, setSeats] = useState<number>(1);
  const [domainAddon, setDomainAddon] = useState<boolean>(false);
  const [supportAddon, setSupportAddon] = useState<boolean>(false);

  // Seat pricing factor: each seat past the first adds standard seat charge
  // Mini: +$5/mo, Pro: +$12/mo, Enterprise: +$35/mo
  const getSeatCost = (planId: string) => {
    if (planId === 'free') return 0;
    const rate = planId === 'basic' ? 5 : planId === 'pro' ? 12 : 35;
    const discount = billingCycle === 'annual' ? 0.75 : 1;
    return Math.floor((seats - 1) * rate * discount);
  };

  const getAddonsCost = () => {
    let total = 0;
    const discountFactor = billingCycle === 'annual' ? 0.75 : 1;
    if (domainAddon) total += 5 * discountFactor;
    if (supportAddon) total += 15 * discountFactor;
    return Math.floor(total);
  };

  return (
    <section id="pricing" className="py-24 border-b border-hairline-soft bg-canvas">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Poster Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-surface-1 border border-hairline rounded-full px-3.5 py-1.5 mb-5 select-none text-[12px] font-semibold text-ink-muted">
            <span className="text-accent-blue">●</span>
            <span className="uppercase tracking-widest text-ink-muted">Framer Scale Matrix</span>
          </div>
          <h2 className="font-display font-medium text-[44px] sm:text-[56px] tracking-tight leading-none text-white max-w-3xl mx-auto">
            Scale as your site grows<span className="text-accent-blue">.</span>
          </h2>
          <p className="mt-4 text-[16px] text-ink-muted max-w-lg mx-auto font-sans leading-relaxed">
            Choose monthly flexibility or commit annually to deduct 25% off core nodes. Calculate collaborative workspace seats dynamically.
          </p>

          {/* Monthly / Annual Billing Tab Selector - Surface-2 selected */}
          <div className="flex justify-center mt-10" id="billing-cycle-tabs-container">
            <div className="bg-surface-1 p-1.5 rounded-full border border-hairline flex items-center inline-flex">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`relative px-4 py-1.5 text-[13px] font-semibold tracking-tight rounded-full transition-colors cursor-pointer ${
                  billingCycle === 'monthly' ? 'text-white' : 'text-slate-400 hover:text-white'
                }`}
                id="btn-bill-monthly"
              >
                {billingCycle === 'monthly' && (
                  <motion.div
                    layoutId="activeBillingBackground"
                    className="absolute inset-0 bg-surface-2 border border-hairline rounded-full -z-10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span>Monthly Cycle</span>
              </button>
              
              <button
                onClick={() => setBillingCycle('annual')}
                className={`relative px-4 py-1.5 text-[13px] font-semibold tracking-tight rounded-full transition-colors cursor-pointer flex items-center space-x-1.5 ${
                  billingCycle === 'annual' ? 'text-white' : 'text-slate-400 hover:text-white'
                }`}
                id="btn-bill-annual"
              >
                {billingCycle === 'annual' && (
                  <motion.div
                    layoutId="activeBillingBackground"
                    className="absolute inset-0 bg-surface-2 border border-hairline rounded-full -z-10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span>Yearly Saver</span>
                <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  -25%
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic Sandbox Multipliers Configuration (Seats & Add-ons) */}
        <div className="bg-surface-1 border border-hairline rounded-2xl p-6 mb-12 select-none" id="matrix-sandbox-panel">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center" id="sandbox-controls-row">
            
            {/* Left side: Seat slider */}
            <div className="md:col-span-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-white">
                  <UserPlus className="h-4 w-4 text-indigo-400" />
                  <span className="text-[14px] font-bold uppercase tracking-wider">Collaborative Team Seats</span>
                </div>
                <span className="font-mono text-[16px] text-white font-bold bg-surface-2 px-3 py-1 rounded-lg border border-hairline">
                  {seats} {seats === 1 ? 'Design seat' : 'Active seats'}
                </span>
              </div>
              
              <input
                type="range"
                min="1"
                max="20"
                value={seats}
                onChange={(e) => setSeats(Number(e.target.value))}
                className="w-full h-1 bg-canvas rounded-lg appearance-none cursor-ew-resize accent-accent-blue outline-none"
                id="seats-slider-input"
              />
              <div className="flex justify-between text-[11px] font-mono text-slate-600">
                <span>1 SEAT (INCLUDED)</span>
                <span>MAX: 20 SEATS IN WORKSPACE</span>
              </div>
            </div>

            {/* Right side: Addon options checkbox cards */}
            <div className="md:col-span-6 grid grid-cols-2 gap-4" id="addons-cards-row">
              {/* Addon 1 */}
              <div 
                onClick={() => setDomainAddon(!domainAddon)}
                className={`border p-3.5 rounded-xl transition-all cursor-pointer ${
                  domainAddon 
                    ? 'bg-surface-2 border-accent-blue' 
                    : 'bg-canvas border-hairline hover:border-slate-700'
                }`}
                id="addon-domain-toggle"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[12px] font-bold text-white uppercase tracking-wider">Apex Domain DNS</span>
                  <input 
                    type="checkbox" 
                    checked={domainAddon}
                    readOnly
                    className="rounded border-hairline bg-canvas accent-accent-blue pointer-events-none" 
                  />
                </div>
                <p className="text-[11px] text-ink-muted">Adds bespoke apex route bindings (+ $5/mo)</p>
              </div>

              {/* Addon 2 */}
              <div 
                onClick={() => setSupportAddon(!supportAddon)}
                className={`border p-3.5 rounded-xl transition-all cursor-pointer ${
                  supportAddon 
                    ? 'bg-surface-2 border-accent-blue' 
                    : 'bg-canvas border-hairline hover:border-slate-700'
                }`}
                id="addon-support-toggle"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[12px] font-bold text-white uppercase tracking-wider">Priority SLA support</span>
                  <input 
                    type="checkbox" 
                    checked={supportAddon}
                    readOnly
                    className="rounded border-hairline bg-canvas accent-accent-blue pointer-events-none" 
                  />
                </div>
                <p className="text-[11px] text-ink-muted">Pushes ticketing times under 1hr (+ $15/mo)</p>
              </div>
            </div>

          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch" id="pricing-tiers-grid">
          {pricingPlans.map((plan) => {
            const hasDiscount = billingCycle === 'annual';
            const basePrice = hasDiscount ? plan.priceAnnual : plan.priceMonthly;
            const extraSeatsCost = getSeatCost(plan.id);
            const addonsCost = getAddonsCost();
            const totalPrice = plan.id === 'free' ? 0 : basePrice + extraSeatsCost + addonsCost;

            return (
              <div
                key={plan.id}
                style={{ backgroundColor: plan.featured ? 'var(--color-surface-2)' : 'var(--color-surface-1)' }}
                className={`border rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 ${
                  plan.featured 
                    ? 'border-accent-blue shadow-[0_4px_24px_rgba(99,102,241,0.15)] relative scale-[1.02] z-10' 
                    : 'border-hairline hover:border-slate-700'
                }`}
                id={`plan-card-${plan.id}`}
              >
                {/* Popularity Badge on Pro */}
                {plan.featured && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full border border-white/10 select-none shadow-md">
                    MOST DEPLOYED PROTOCOLS
                  </div>
                )}

                {/* Upper block */}
                <div>
                  <div className="flex items-center justify-between border-b border-hairline pb-4 mb-4">
                    <div>
                      <h3 className="font-display font-medium text-[24px] text-white tracking-tight">
                        {plan.name}
                      </h3>
                      <p className="text-ink-muted text-[12px] min-h-[32px] mt-1 pr-2">
                        {plan.tagline}
                      </p>
                    </div>
                  </div>

                  {/* Price display with real-time seat modifications */}
                  <div className="mb-6 select-none" id={`price-section-${plan.id}`}>
                    <div className="flex items-baseline space-x-1.5">
                      <span className="font-display text-[44px] font-medium tracking-tighter text-white">
                        ${totalPrice}
                      </span>
                      <span className="text-ink-muted font-mono text-[12px] uppercase">
                        / month
                      </span>
                    </div>

                    {/* Breakdown descriptor if multi-elements are active */}
                    {plan.id !== 'free' && (seats > 1 || domainAddon || supportAddon) && (
                      <div className="mt-2 text-[11px] font-mono text-accent-blue bg-accent-blue/5 border border-accent-blue/10 rounded-lg p-2 space-y-0.5">
                        <p className="flex justify-between">
                          <span>Base Plan:</span>
                          <span>${basePrice}/mo</span>
                        </p>
                        {seats > 1 && (
                          <p className="flex justify-between">
                            <span>Add-{seats - 1} seats:</span>
                            <span>+${extraSeatsCost}/mo</span>
                          </p>
                        )}
                        {(domainAddon || supportAddon) && (
                          <p className="flex justify-between">
                            <span>Add-ons items:</span>
                            <span>+${addonsCost}/mo</span>
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Features list */}
                  <ul className="space-y-3.5" id={`features-ul-${plan.id}`}>
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start text-[13px] text-ink-muted leading-snug">
                        <Check className="h-4 w-4 text-emerald-400 shrink-0 mr-3 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action CTA buttons */}
                <div className="mt-8 pt-6 border-t border-hairline-soft">
                  <button 
                    className={`w-full py-3 text-center text-[13px] font-semibold tracking-tight rounded-lg cursor-pointer transition-all active:scale-[0.98] ${
                      plan.featured
                        ? 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg shadow-indigo-600/25'
                        : 'bg-surface-2 text-white border border-hairline hover:bg-slate-800'
                    }`}
                  >
                    {plan.cta}
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
