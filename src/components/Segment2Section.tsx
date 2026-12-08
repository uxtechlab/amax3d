import { useState } from 'react';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import {
  ConversionTab,
  EngagementTrackOption,
  GENERATED_ASSETS,
  SEGMENT2_COHORTS,
  TRAINING_GALLERY,
  TURNKEY_LAB_COMPONENTS,
  UAV_SYLLABUS_MODULES,
} from '../data/amaxData';
import { ImageWithFallback } from './ImageWithFallback';

interface Segment2SectionProps {
  onSelectTrainingTrack: (tab: ConversionTab, track?: EngagementTrackOption) => void;
}

export function Segment2Section({ onSelectTrainingTrack }: Segment2SectionProps) {
  const [openModules, setOpenModules] = useState<string[]>(['01', '06']);

  const toggleModule = (moduleNumber: string) => {
    setOpenModules((prev) =>
      prev.includes(moduleNumber)
        ? prev.filter((id) => id !== moduleNumber)
        : [...prev, moduleNumber]
    );
  };

  const allExpanded = openModules.length === UAV_SYLLABUS_MODULES.length;

  const handleToggleAll = () => {
    if (allExpanded) {
      setOpenModules([]);
    } else {
      setOpenModules(UAV_SYLLABUS_MODULES.map((m) => m.number));
    }
  };

  return (
    <section id="segment-2" className="bg-[#F4F6F9] border-b border-[#CBD5E1]">
      {/* Aerospace Navy Structural Band separating Segment 02 from Segment 01 */}
      <div className="bg-[#0D2444] text-white border-b border-[#CBD5E1]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="tabular-nums-mono inline-block bg-[#CC4E14] text-white text-xs font-bold px-2.5 py-1 tracking-wider uppercase">
                Segment 02
              </span>
              <span className="tabular-nums-mono text-xs font-medium text-slate-300 uppercase tracking-wide">
                Drone Systems &amp; Technical UAV Training Modules
              </span>
            </div>
            <button
              type="button"
              onClick={() => onSelectTrainingTrack('training', 'Technical Training Program')}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#FFF4EE] hover:text-white whitespace-nowrap cursor-pointer"
            >
              <span>Schedule Institutional Training</span>
              <ArrowRight className="h-4 w-4 text-[#CC4E14]" />
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
            <div className="lg:col-span-6">
              <h2 className="font-display text-2xl sm:text-3xl lg:text-[38px] font-bold leading-[1.12] tracking-tight text-white">
                Engineering-First UAV Training, Calibration &amp; Turnkey Lab Commissioning
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-[15px] sm:text-base leading-[1.68] text-slate-200">
                With 30+ institutes and tactical teams trained across India, Segment 02 focuses
                exclusively on UAV systems engineering, airframe assembly, avionics calibration,
                flight simulation, and controlled small-drone &amp; FPV operations. Led by an
                ex-IIT expert and trainers with 9+ years of experience, every program deploys with
                100% of training drones, FPV kits, diagnostic tools, and simulators supplied by
                Amax 3D Technologies.
              </p>
            </div>
          </div>

          {/* Key Program Guarantees Strip */}
          <div className="mt-8 pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-200">
            <div>
              <span className="tabular-nums-mono font-bold text-[#CC4E14]">30+</span>{' '}
              <span>Institutes &amp; tactical forces trained nationwide</span>
            </div>
            <div>
              <span className="tabular-nums-mono font-bold text-[#CC4E14]">100%</span>{' '}
              <span>Training drones, FPV kits &amp; simulators supplied by Amax 3D</span>
            </div>
            <div>
              <span className="tabular-nums-mono font-bold text-[#CC4E14]">9+ YRS</span>{' '}
              <span>Ex-IIT expert &amp; UAV-certified technical instruction</span>
            </div>
          </div>
        </div>
      </div>

      {/* Segment 02 Body Content */}
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        {/* 4 Target Cohort Cards */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <div>
              <p className="tabular-nums-mono text-xs font-bold uppercase tracking-wider text-[#CC4E14]">
                Target Training Cohorts
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#0D2444]">
                Structured Tracks for Forces, Universities &amp; Industry
              </h3>
            </div>
            <span className="tabular-nums-mono text-xs text-[#475569]">4 Institutional Tracks</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {SEGMENT2_COHORTS.map((cohort) => (
              <div
                key={cohort.index}
                className="bg-white border border-[#CBD5E1] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="tabular-nums-mono text-xs font-bold text-[#0D2444]">
                    TRACK {cohort.index}
                  </div>
                  <h4 className="mt-2 font-display text-lg font-bold text-[#0D2444]">
                    {cohort.title}
                  </h4>
                  <p className="mt-1 text-xs font-semibold text-[#CC4E14]">{cohort.audience}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                    {cohort.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive 8-Module Expandable Syllabus Accordion */}
        <div className="mt-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <p className="tabular-nums-mono text-xs font-bold uppercase tracking-wider text-[#CC4E14]">
                Curriculum Architecture
              </p>
              <h3 className="mt-1 font-display text-2xl sm:text-[28px] font-bold text-[#0D2444]">
                8-Module Technical UAV Engineering Syllabus
              </h3>
              <p className="mt-1.5 text-sm font-medium text-[#475569]">
                2-Day Modules to 2-Week Intensive Bootcamps • Basic &amp; Advanced Tracks
              </p>
            </div>
            <button
              type="button"
              onClick={handleToggleAll}
              className="self-start md:self-auto px-4 py-2 text-xs font-semibold text-[#0D2444] bg-white border border-[#CBD5E1] hover:border-[#0D2444] transition-colors whitespace-nowrap cursor-pointer"
            >
              {allExpanded ? 'Collapse All Modules' : 'Expand All 8 Modules'}
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {UAV_SYLLABUS_MODULES.map((mod) => {
              const isOpen = openModules.includes(mod.number);
              return (
                <div key={mod.number} className="bg-white border border-[#CBD5E1]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleModule(mod.number)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#F4F6F9]/70 transition-colors cursor-pointer"
                  >
                    <div className="flex items-baseline gap-3 min-w-0">
                      <span className="tabular-nums-mono text-xs font-bold text-[#CC4E14] shrink-0">
                        {mod.number}.
                      </span>
                      <span className="font-display text-base font-bold text-[#0D2444] truncate">
                        {mod.title}
                      </span>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 text-[#0D2444] shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-3 border-t border-[#CBD5E1]/70 bg-[#F4F6F9]/40">
                      <p className="text-sm leading-relaxed text-[#475569]">{mod.scope}</p>
                      <ul className="mt-3 space-y-1.5">
                        {mod.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs sm:text-[13px] font-medium text-[#1E293B]"
                          >
                            <Check className="mt-0.5 h-3.5 w-3.5 text-[#0D2444] shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Real Training Photo Grid (3 Columns) */}
        <div className="mt-16">
          <div className="flex items-baseline justify-between gap-4 mb-5">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0D2444]">
              Bench-to-Field Practical Execution
            </h3>
            <span className="tabular-nums-mono text-xs text-[#475569]">On-Campus &amp; Field Units</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TRAINING_GALLERY.map((photo) => (
              <article key={photo.slotId} className="bg-white border border-[#CBD5E1] flex flex-col">
                <ImageWithFallback
                  src={photo.src}
                  alt={photo.alt}
                  slotId={photo.slotId}
                  filename={photo.filename}
                  category={photo.category}
                  className="border-x-0 border-t-0"
                />
                <div className="p-5 flex-1">
                  <h4 className="font-display text-base font-bold text-[#0D2444]">
                    {photo.caption}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">{photo.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Turnkey Institutional Lab Banner */}
        <div className="mt-16 bg-white border border-[#CBD5E1] grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 flex">
            <ImageWithFallback
              src={GENERATED_ASSETS.seg2TurnkeyDroneLab}
              alt="Modern university Drone and UAV Engineering Lab with white ergonomic benches, soldering mats, repair tool pegboards, flight simulator stations, and multirotor training drones"
              slotId="S2-LAB"
              filename="/assets/seg2-turnkey-drone-lab.jpg"
              category="facility"
              aspectClass="aspect-[16/9] lg:aspect-auto lg:h-full"
              className="border-0"
            />
          </div>

          <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#CBD5E1]">
            <div>
              <p className="tabular-nums-mono text-xs font-bold uppercase tracking-wider text-[#CC4E14]">
                Turnkey Institutional Infrastructure
              </p>
              <h3 className="mt-2 font-display text-2xl sm:text-[28px] font-bold leading-tight text-[#0D2444]">
                Complete Drone Lab &amp; 3D Printing Lab Setup Consultancy
              </h3>
              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#475569]">
                End-to-end laboratory planning, hardware procurement, commissioning, and faculty
                enablement for universities, engineering colleges, ITIs, and defense academies—
                backed by GeM and institutional procurement readiness.
              </p>

              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5">
                {TURNKEY_LAB_COMPONENTS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs sm:text-[13px] text-[#1E293B]"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 text-[#CC4E14] shrink-0"
                      strokeWidth={2.2}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 pt-5 border-t border-[#CBD5E1] flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onSelectTrainingTrack('training', 'Turnkey Lab Setup Consultancy')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs sm:text-sm font-semibold text-white bg-[#0D2444] hover:bg-[#091A32] transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Request Turnkey Lab Proposal</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  onSelectTrainingTrack('training', 'Combined Turnkey Lab Setup + Training')
                }
                className="inline-flex items-center justify-center px-4 py-3 text-xs sm:text-sm font-semibold text-[#0D2444] bg-[#F4F6F9] hover:bg-[#FFF4EE] border border-[#CBD5E1] transition-colors whitespace-nowrap cursor-pointer"
              >
                Lab Setup + Training Bundle
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
