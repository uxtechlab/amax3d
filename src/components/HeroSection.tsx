import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  ConversionTab,
  GENERATED_ASSETS,
  HERO_CAPABILITY_TABS,
  HERO_TRUST_METRICS,
} from '../data/amaxData';
import { ImageWithFallback } from './ImageWithFallback';

interface HeroSectionProps {
  onRequestQuote: (tab: ConversionTab) => void;
}

export function HeroSection({ onRequestQuote }: HeroSectionProps) {
  const [activeCapability, setActiveCapability] = useState<'additive' | 'uav'>('additive');
  const currentCap = HERO_CAPABILITY_TABS[activeCapability];

  return (
    <section id="top" className="bg-white border-b border-[#CBD5E1]">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        {/* Main Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Value Prop + CTAs + Capability Switcher */}
          <div className="lg:col-span-6 flex flex-col">
            <p className="tabular-nums-mono text-[11px] sm:text-xs font-bold tracking-[0.08em] text-[#CC4E14] uppercase">
              EST. 2020 • BHILAI, C.G. • PAN-INDIA PSU, DEFENSE &amp; ENTERPRISE SOLUTIONS
            </p>

            <h1 className="mt-4 font-display text-[clamp(2.35rem,4.3vw,3.75rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#0D2444]">
              Engineered to Build. Driven to Fly.
            </h1>

            <p className="mt-5 text-[15px] sm:text-base leading-[1.65] text-[#475569] max-w-[62ch]">
              Industrial 3D printing, precision plant scale models, and hands-on UAV engineering
              training—delivering drawing-accurate fabrication and mission-ready technical skilling
              for India’s PSUs, defense forces, enterprises, and premier institutions.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={() => onRequestQuote('rfq')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#CC4E14] hover:bg-[#B0410E] border border-[#CC4E14] hover:border-[#B0410E] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CC4E14]"
              >
                <span>Request 3D Printing / Scale Model Quote</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>

              <a
                href="#segment-2"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0D2444] bg-white hover:bg-[#F4F6F9] border border-[#0D2444] transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D2444]"
              >
                <span>Explore UAV Training &amp; Lab Setup</span>
              </a>
            </div>

            {/* Interactive Hero Capability Switcher Card */}
            <div className="mt-8 border border-[#CBD5E1] bg-[#F4F6F9]">
              <div
                role="tablist"
                aria-label="Core capability segments"
                className="grid grid-cols-2 border-b border-[#CBD5E1] bg-white"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeCapability === 'additive'}
                  onClick={() => setActiveCapability('additive')}
                  className={`px-4 py-3 text-left text-xs sm:text-sm font-semibold transition-colors duration-150 whitespace-nowrap truncate cursor-pointer border-b-2 ${
                    activeCapability === 'additive'
                      ? 'border-[#CC4E14] bg-[#FFF4EE] text-[#0D2444]'
                      : 'border-transparent text-[#475569] hover:text-[#0D2444] hover:bg-[#F4F6F9]'
                  }`}
                >
                  01. Additive &amp; Models
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeCapability === 'uav'}
                  onClick={() => setActiveCapability('uav')}
                  className={`px-4 py-3 text-left text-xs sm:text-sm font-semibold transition-colors duration-150 whitespace-nowrap truncate cursor-pointer border-l border-[#CBD5E1] border-b-2 ${
                    activeCapability === 'uav'
                      ? 'border-[#0D2444] bg-[#0D2444] text-white'
                      : 'border-transparent text-[#475569] hover:text-[#0D2444] hover:bg-[#F4F6F9]'
                  }`}
                >
                  02. UAV Training
                </button>
              </div>

              <div role="tabpanel" className="p-5">
                <div className="tabular-nums-mono text-[11px] font-bold tracking-wide text-[#CC4E14] uppercase">
                  {currentCap.kicker}
                </div>
                <h2 className="mt-1.5 font-display text-lg font-bold text-[#0D2444]">
                  {currentCap.headline}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">{currentCap.summary}</p>
                <ul className="mt-4 space-y-2">
                  {currentCap.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#1E293B]">
                      <Check
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          activeCapability === 'additive' ? 'text-[#CC4E14]' : 'text-[#0D2444]'
                        }`}
                        strokeWidth={2.2}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Column: Dual Visual Showcase (2-column cards) */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Showcase Card 1: Segment 01 */}
            <article className="flex flex-col border border-[#CBD5E1] bg-white">
              <div className="px-4 py-2.5 border-b border-[#CBD5E1] bg-[#FFF4EE] flex items-center justify-between gap-2">
                <span className="tabular-nums-mono text-[11px] font-bold text-[#CC4E14] uppercase">
                  Segment 01
                </span>
                <span className="text-[11px] font-medium text-[#475569]">
                  Additive &amp; Scale Models
                </span>
              </div>
              <ImageWithFallback
                src="/assets/bti-manufacturing-plant-model.jpg"
                alt="BTI Manufacturing Plant Model turnkey flight-case industrial process model"
                slotId="HERO-01"
                filename="/assets/bti-manufacturing-plant-model.jpg"
                category="scale-model"
                pedestal
                className="border-x-0 border-t-0"
              />
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="font-display text-base font-bold text-[#0D2444]">
                    BTI Manufacturing Plant Model
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                    Turnkey flight-case industrial process model
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#CBD5E1]/70 flex items-center justify-between">
                  <span className="tabular-nums-mono text-[11px] text-[#475569]">
                    Drawing-Verified Scale
                  </span>
                  <a
                    href="#segment-1"
                    className="text-xs font-semibold text-[#CC4E14] hover:text-[#B0410E] whitespace-nowrap"
                  >
                    View Segment 01 →
                  </a>
                </div>
              </div>
            </article>

            {/* Showcase Card 2: Segment 02 */}
            <article className="flex flex-col border border-[#CBD5E1] bg-white">
              <div className="px-4 py-2.5 border-b border-[#CBD5E1] bg-[#0D2444] flex items-center justify-between gap-2">
                <span className="tabular-nums-mono text-[11px] font-bold text-white uppercase">
                  Segment 02
                </span>
                <span className="text-[11px] font-medium text-slate-300">
                  UAV Systems &amp; Training
                </span>
              </div>
              <ImageWithFallback
                src={GENERATED_ASSETS.heroTrainingDrone}
                alt="Modular carbon-fiber quadcopter training drone on technical workbench with multimeter and hex drivers"
                slotId="HERO-02"
                filename="/assets/hero-training-drone.jpg"
                category="uav"
                className="border-x-0 border-t-0"
              />
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="font-display text-base font-bold text-[#0D2444]">
                    UAV Assembly &amp; Avionics Training
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                    Calibration, flight simulation &amp; FPV operations
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#CBD5E1]/70 flex items-center justify-between">
                  <span className="tabular-nums-mono text-[11px] text-[#475569]">
                    Hardware Supplied
                  </span>
                  <a
                    href="#segment-2"
                    className="text-xs font-semibold text-[#0D2444] hover:text-[#CC4E14] whitespace-nowrap"
                  >
                    View Segment 02 →
                  </a>
                </div>
              </div>
            </article>
          </div>
        </div>

        {/* Quantified Hero Trust Bar (Full-Width 3-Column Strip) */}
        <div className="mt-10 lg:mt-12 border border-[#CBD5E1] bg-[#F4F6F9] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#CBD5E1]">
          {HERO_TRUST_METRICS.map((metric) => (
            <div key={metric.label} className="p-6 flex flex-col justify-between">
              <div className="flex items-baseline gap-3">
                <span className="tabular-nums-mono text-3xl sm:text-4xl font-bold text-[#0D2444] tracking-tight">
                  {metric.value}
                </span>
                <span className="font-display text-sm sm:text-base font-bold text-[#0D2444]">
                  {metric.label}
                </span>
              </div>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#475569]">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
