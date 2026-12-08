import { useState } from 'react';
import { ArrowRight, Maximize2, X } from 'lucide-react';
import {
  CAPABILITY_MATRIX,
  ConversionTab,
  FLAGSHIP_CASE_STUDIES,
  GENERATED_ASSETS,
  PortfolioCategory,
  PortfolioModelItem,
  SCALE_MODEL_PORTFOLIO,
  SEGMENT1_SERVICES,
} from '../data/amaxData';
import { ImageWithFallback } from './ImageWithFallback';

interface Segment1SectionProps {
  onRequestRfq: (tab: ConversionTab) => void;
}

const FILTER_OPTIONS: { key: PortfolioCategory; label: string }[] = [
  { key: 'all', label: 'All Models (8)' },
  { key: 'plant', label: 'Plant & Process' },
  { key: 'defense', label: 'Defense & Maritime' },
  { key: 'civil', label: 'Civil & Structural' },
];

export function Segment1Section({ onRequestRfq }: Segment1SectionProps) {
  const [activeFilter, setActiveFilter] = useState<PortfolioCategory>('all');
  const [selectedModel, setSelectedModel] = useState<PortfolioModelItem | null>(null);

  const filteredModels =
    activeFilter === 'all'
      ? SCALE_MODEL_PORTFOLIO
      : SCALE_MODEL_PORTFOLIO.filter((item) => item.filterKey === activeFilter);

  return (
    <section id="segment-1" className="bg-white border-b border-[#CBD5E1] py-16 lg:py-24">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Segment 01 Identity Header */}
        <div className="pb-10 border-b border-[#CBD5E1]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="tabular-nums-mono inline-block bg-[#CC4E14] text-white text-xs font-bold px-2.5 py-1 tracking-wider uppercase">
                Segment 01
              </span>
              <span className="tabular-nums-mono text-xs font-medium text-[#475569] uppercase tracking-wide">
                Industrial 3D Printing, DfAM &amp; Scale Models
              </span>
            </div>
            <button
              type="button"
              onClick={() => onRequestRfq('rfq')}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#CC4E14] hover:text-[#B0410E] whitespace-nowrap cursor-pointer"
            >
              <span>Submit Industrial RFQ</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
            <div className="lg:col-span-6">
              <h2 className="font-display text-2xl sm:text-3xl lg:text-[38px] font-bold leading-[1.12] tracking-tight text-[#0D2444]">
                From Industrial Blueprints to Exhibition-Ready Precision
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-[15px] sm:text-base leading-[1.68] text-[#475569]">
                We convert 2D plant schematics, engineering layouts, and 3D CAD files into
                functional prototypes and custom industrial scale models. Every complex or
                large-format plant replica begins with a structured engineering study and a
                compulsory on-site facility visit by an Amax 3D technical engineer to verify real
                plant geometry, process piping, and spatial proportions prior to fabrication.
              </p>
            </div>
          </div>
        </div>

        {/* 6 Service Cards */}
        <div className="mt-12">
          <div className="flex items-baseline justify-between gap-4 mb-6">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0D2444]">
              Additive Manufacturing &amp; Modeling Services
            </h3>
            <span className="tabular-nums-mono text-xs text-[#475569]">01 – 06 Core Scopes</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#CBD5E1]">
            {SEGMENT1_SERVICES.map((service) => (
              <div
                key={service.index}
                className="p-6 bg-white border-r border-b border-[#CBD5E1] hover:bg-[#F4F6F9]/70 transition-colors duration-150"
              >
                <div className="tabular-nums-mono text-xs font-bold text-[#CC4E14]">
                  {service.index}.
                </div>
                <h4 className="mt-2 font-display text-lg font-bold text-[#0D2444]">
                  {service.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">{service.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Material, Process & Scaling Capability Matrix + Macro Photo */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0D2444]">
              Material, Process &amp; Scaling Capability Matrix
            </h3>
            <p className="mt-1.5 text-sm text-[#475569]">
              Verified hardware capacities, supported polymer systems, and exhibition deliverable standards.
            </p>

            <div className="mt-5 overflow-x-auto border border-[#CBD5E1] bg-white">
              <table className="w-full text-left border-collapse">
                <tbody className="divide-y divide-[#CBD5E1] text-sm">
                  {CAPABILITY_MATRIX.map((row) => (
                    <tr key={row.parameter} className="hover:bg-[#F4F6F9]/60 transition-colors">
                      <th
                        scope="row"
                        className="py-3.5 px-4 sm:px-5 font-semibold text-[#0D2444] bg-[#F4F6F9]/70 w-[34%] align-top border-r border-[#CBD5E1]"
                      >
                        {row.parameter}
                      </th>
                      <td className="py-3.5 px-4 sm:px-5 text-[#1E293B] leading-relaxed align-top">
                        {row.specification}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col border border-[#CBD5E1] bg-[#F4F6F9]">
            <ImageWithFallback
              src={GENERATED_ASSETS.seg1DfamPrototyping}
              alt="Topology-optimized carbon-fiber 3D printed bracket, translucent amber SLA fluid manifold, and nylon gear housing beside stainless-steel caliper"
              slotId="S1-DFAM"
              filename="/assets/seg1-dfam-prototyping.jpg"
              category="scale-model"
              className="border-x-0 border-t-0"
            />
            <div className="p-5 sm:p-6">
              <div className="tabular-nums-mono text-[11px] font-bold uppercase tracking-wider text-[#CC4E14]">
                Multi-Process Polymer Engineering
              </div>
              <h4 className="mt-1.5 font-display text-lg font-bold text-[#0D2444]">
                FDM Structural Builds + High-Resolution SLA Detailing
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                Combining industrial FDM structural enclosures and fiber-reinforced polymer parts
                with smooth SLA resin micro-components allows both functional strength and intricate
                miniature fidelity within a single engineered assembly.
              </p>
              <button
                type="button"
                onClick={() => onRequestRfq('rfq')}
                className="mt-5 w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#CC4E14] hover:bg-[#B0410E] transition-colors cursor-pointer"
              >
                <span>Request Custom Fabrication Quote</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* 3 Flagship Case Study Cards */}
        <div className="mt-16 pt-14 border-t border-[#CBD5E1]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
            <div>
              <p className="tabular-nums-mono text-xs font-bold uppercase tracking-wider text-[#CC4E14]">
                Flagship Engineering Execution
              </p>
              <h3 className="mt-1.5 font-display text-2xl sm:text-[28px] font-bold text-[#0D2444]">
                PSU, Environmental &amp; Defense Case Studies
              </h3>
            </div>
            <span className="text-xs text-[#475569]">
              Verified executed deliverables across industrial &amp; naval domains
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {FLAGSHIP_CASE_STUDIES.map((study, idx) => (
              <article
                key={study.id}
                className="flex flex-col border border-[#CBD5E1] bg-white"
              >
                {study.image ? (
                  <ImageWithFallback
                    src={study.image.src}
                    alt={study.image.alt}
                    slotId={study.image.slotId}
                    filename={study.image.filename}
                    category="scale-model"
                    pedestal
                    className="border-x-0 border-t-0"
                  />
                ) : (
                  <div className="aspect-[4/3] w-full studio-pedestal border-x-0 border-t-0 p-6 flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span className="tabular-nums-mono text-[11px] font-bold uppercase tracking-wider text-[#CC4E14]">
                        Case Study 0{idx + 1}
                      </span>
                      <span className="tabular-nums-mono text-[11px] text-[#475569]">
                        3D CAD Reconstruction
                      </span>
                    </div>
                    <div className="my-auto py-4 border-y border-[#CBD5E1]">
                      <div className="text-xs font-semibold text-[#475569] uppercase tracking-wide">
                        PSU Process Unit Scope
                      </div>
                      <div className="mt-1.5 font-display text-xl font-bold text-[#0D2444]">
                        {study.projectTitle}
                      </div>
                      <div className="mt-1 text-xs text-[#475569]">{study.client}</div>
                    </div>
                    <div className="tabular-nums-mono text-[11px] text-[#475569]">
                      Micro-Machinery CAD Modeling &amp; Precision Printing
                    </div>
                  </div>
                )}

                <div className="p-6 flex-1 flex flex-col">
                  <div className="text-xs font-medium text-[#475569]">
                    <span>{study.client}</span>
                    <span className="mx-1.5 text-[#CBD5E1]" aria-hidden="true">
                      /
                    </span>
                    <span className="text-[#CC4E14] font-semibold">{study.sector}</span>
                  </div>

                  <h4 className="mt-2 font-display text-lg font-bold text-[#0D2444]">
                    {study.projectTitle}
                  </h4>

                  <dl className="mt-4 space-y-3 text-sm flex-1">
                    <div>
                      <dt className="tabular-nums-mono text-[11px] font-bold uppercase tracking-wider text-[#0D2444]">
                        Challenge
                      </dt>
                      <dd className="mt-0.5 text-[#475569] leading-relaxed">{study.challenge}</dd>
                    </div>
                    <div>
                      <dt className="tabular-nums-mono text-[11px] font-bold uppercase tracking-wider text-[#0D2444]">
                        Engineering Solution
                      </dt>
                      <dd className="mt-0.5 text-[#475569] leading-relaxed">{study.solution}</dd>
                    </div>
                    <div className="pt-2 border-t border-[#CBD5E1]/70">
                      <dt className="tabular-nums-mono text-[11px] font-bold uppercase tracking-wider text-[#CC4E14]">
                        Outcome
                      </dt>
                      <dd className="mt-0.5 text-[#1E293B] font-medium leading-relaxed">
                        {study.outcome}
                      </dd>
                    </div>
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Filterable Executed Scale-Model Portfolio (8 Models) */}
        <div className="mt-16 pt-14 border-t border-[#CBD5E1]">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7">
            <div>
              <p className="tabular-nums-mono text-xs font-bold uppercase tracking-wider text-[#CC4E14]">
                Executed Portfolio
              </p>
              <h3 className="mt-1.5 font-display text-2xl sm:text-[28px] font-bold text-[#0D2444]">
                Exhibition-Grade Scale Models Delivered
              </h3>
            </div>

            {/* Interactive Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter executed scale models by category"
              className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F4F6F9] border border-[#CBD5E1]"
            >
              {FILTER_OPTIONS.map((opt) => {
                const isActive = activeFilter === opt.key;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(opt.key)}
                    className={`px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#0D2444] text-white'
                        : 'text-[#475569] hover:text-[#0D2444] hover:bg-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredModels.map((model) => (
              <article
                key={model.id}
                className="group flex flex-col border border-[#CBD5E1] bg-white hover:border-[#0D2444] transition-colors duration-150"
              >
                <div className="relative">
                  <ImageWithFallback
                    src={model.src}
                    alt={model.alt}
                    slotId={model.slotId}
                    filename={model.filename}
                    category="scale-model"
                    pedestal
                    imgClassName="group-hover:scale-[1.02]"
                    className="border-x-0 border-t-0"
                  />
                  <button
                    type="button"
                    onClick={() => setSelectedModel(model)}
                    aria-label={`Inspect ${model.title}`}
                    className="absolute top-2.5 right-2.5 h-8 w-8 flex items-center justify-center bg-white/95 border border-[#CBD5E1] text-[#0D2444] hover:bg-[#0D2444] hover:text-white transition-colors cursor-pointer"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] text-[#475569]">
                      <span className="font-medium">{model.categoryLabel}</span>
                      <span className="tabular-nums-mono font-bold text-[#0D2444]">
                        {model.slotId}
                      </span>
                    </div>
                    <h4 className="mt-1.5 font-display text-base font-bold text-[#0D2444]">
                      {model.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">{model.summary}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedModel(model)}
                    className="mt-4 pt-2.5 border-t border-[#CBD5E1]/70 text-left text-xs font-semibold text-[#CC4E14] hover:text-[#B0410E] cursor-pointer"
                  >
                    Inspect Model Specs →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Model Inspection Modal */}
      {selectedModel && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="model-modal-title"
          className="fixed inset-0 z-50 bg-[#0D2444]/70 backdrop-blur-[2px] flex items-center justify-center p-4"
          onClick={() => setSelectedModel(null)}
        >
          <div
            className="w-full max-w-2xl bg-white border border-[#CBD5E1] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-[#CBD5E1] flex items-center justify-between gap-4 bg-[#F4F6F9]">
              <div>
                <div className="tabular-nums-mono text-[11px] font-bold text-[#CC4E14] uppercase">
                  {selectedModel.categoryLabel} · {selectedModel.slotId}
                </div>
                <h4
                  id="model-modal-title"
                  className="font-display text-lg font-bold text-[#0D2444]"
                >
                  {selectedModel.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setSelectedModel(null)}
                aria-label="Close model preview"
                className="h-9 w-9 flex items-center justify-center border border-[#CBD5E1] bg-white text-[#0D2444] hover:bg-[#0D2444] hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <ImageWithFallback
              src={selectedModel.src}
              alt={selectedModel.alt}
              slotId={selectedModel.slotId}
              filename={selectedModel.filename}
              category="scale-model"
              pedestal
              className="border-x-0 border-t-0"
            />

            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm text-[#475569] leading-relaxed max-w-md">
                {selectedModel.summary}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedModel(null);
                  onRequestRfq('rfq');
                }}
                className="px-4 py-2.5 text-xs font-semibold text-white bg-[#CC4E14] hover:bg-[#B0410E] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Request Similar Quote
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
