import { ShieldCheck, CheckCircle2 } from 'lucide-react';
import {
  LAB_HARDWARE_INVENTORY,
  LAB_VISUAL_CARDS,
  QA_STANDARDS,
  VENDOR_READINESS_BADGES,
} from '../data/amaxData';
import { ImageWithFallback } from './ImageWithFallback';

export function InfrastructureSection() {
  return (
    <section id="infrastructure" className="bg-[#F4F6F9] border-b border-[#CBD5E1] py-16 lg:py-24">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Section Header + About Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="tabular-nums-mono text-xs font-bold tracking-[0.08em] text-[#CC4E14] uppercase">
              About, Infrastructure &amp; Compliance
            </p>
            <h2 className="mt-3 font-display text-2xl sm:text-3xl lg:text-[34px] font-bold leading-[1.15] tracking-tight text-[#0D2444]">
              Precision Fabrication Meets Institutional Technical Capacity Building
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="text-[15px] sm:text-base leading-[1.7] text-[#1E293B]">
              Founded in 2020 in Bhilai, Chhattisgarh, Amax 3D Technologies bridges industrial
              additive manufacturing and specialized UAV engineering education across India. Backed
              by German additive manufacturing research pedigree and over 9 years of cross-domain
              experience, our team translates complex plant schematics into exhibition-ready scale
              models and functional prototypes while empowering universities, PSUs, and defense
              personnel with structured, hardware-backed drone and 3D printing training. We also
              provide end-to-end turnkey consultancy to establish complete 3D Printing Labs and
              Drone Labs equipped with calibrated hardware, repair stations, and operational
              training.
            </p>
          </div>
        </div>

        {/* Vendor Readiness Box (3 Badges) */}
        <div className="mt-10 bg-white border border-[#CBD5E1]">
          <div className="px-6 py-3.5 border-b border-[#CBD5E1] bg-[#0D2444] text-white flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold">
              <ShieldCheck className="h-4 w-4 text-[#CC4E14] shrink-0" />
              <span>Enterprise, PSU &amp; Institutional Vendor Readiness</span>
            </div>
            <span className="tabular-nums-mono text-[11px] text-slate-300">
              Verified Procurement Compliance
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#CBD5E1]">
            {VENDOR_READINESS_BADGES.map((badge) => (
              <div key={badge.title} className="p-6">
                <div className="tabular-nums-mono text-[11px] font-bold text-[#CC4E14] tracking-wider">
                  {badge.code}
                </div>
                <h3 className="mt-1.5 font-display text-lg font-bold text-[#0D2444]">
                  {badge.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">{badge.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Lab Hardware Inventory Table (5 Rows) */}
        <div className="mt-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4">
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0D2444]">
                In-House Facility &amp; Deployment Hardware Inventory
              </h3>
              <p className="mt-1 text-sm text-[#475569]">
                Dedicated industrial fabrication bay in Bhilai paired with mobile pan-India training fleets.
              </p>
            </div>
            <span className="tabular-nums-mono text-xs font-medium text-[#475569]">
              5 Core Operational Systems
            </span>
          </div>

          <div className="overflow-x-auto bg-white border border-[#CBD5E1]">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-[#CBD5E1] bg-[#F4F6F9]">
                  <th className="py-3.5 px-5 text-xs font-bold uppercase tracking-wider text-[#0D2444] w-[24%]">
                    Operational System
                  </th>
                  <th className="py-3.5 px-5 text-xs font-bold uppercase tracking-wider text-[#0D2444] w-[30%]">
                    Installed Capacity &amp; Scope
                  </th>
                  <th className="py-3.5 px-5 text-xs font-bold uppercase tracking-wider text-[#0D2444]">
                    Primary Engineering Application
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#CBD5E1] text-sm">
                {LAB_HARDWARE_INVENTORY.map((row) => (
                  <tr key={row.system} className="hover:bg-[#F4F6F9]/60 transition-colors">
                    <td className="py-4 px-5 font-semibold text-[#0D2444] align-top">
                      {row.system}
                    </td>
                    <td className="py-4 px-5 tabular-nums-mono text-xs sm:text-[13px] font-medium text-[#1E293B] align-top">
                      {row.configuration}
                    </td>
                    <td className="py-4 px-5 text-[#475569] leading-relaxed align-top">
                      {row.application}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Lab Visual Cards (3 Columns) */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {LAB_VISUAL_CARDS.map((card) => (
            <article key={card.slotId} className="bg-white border border-[#CBD5E1] flex flex-col">
              <ImageWithFallback
                src={card.src}
                alt={card.alt}
                slotId={card.slotId}
                filename={card.filename}
                category={card.category}
                className="border-x-0 border-t-0"
              />
              <div className="p-5 flex-1">
                <h4 className="font-display text-base font-bold text-[#0D2444]">{card.title}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">{card.subtitle}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Dual Quality Assurance Cards */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* QA Card 1: Additive & Scale Models */}
          <div className="bg-white border border-[#CBD5E1] flex flex-col">
            <div className="px-6 py-4 border-b border-[#CBD5E1] bg-[#FFF4EE] flex items-center justify-between gap-3">
              <span className="tabular-nums-mono text-xs font-bold text-[#CC4E14] uppercase">
                {QA_STANDARDS.additive.segmentTag}
              </span>
              <span className="tabular-nums-mono text-[11px] text-[#475569]">3 Verification Gates</span>
            </div>
            <div className="p-6 flex-1">
              <h3 className="font-display text-xl font-bold text-[#0D2444]">
                {QA_STANDARDS.additive.title}
              </h3>
              <ul className="mt-5 space-y-4">
                {QA_STANDARDS.additive.points.map((pt, idx) => (
                  <li key={pt.heading} className="flex items-start gap-3">
                    <span className="tabular-nums-mono mt-0.5 text-xs font-bold text-[#CC4E14] shrink-0">
                      0{idx + 1}.
                    </span>
                    <div>
                      <div className="text-sm font-semibold text-[#0D2444]">{pt.heading}</div>
                      <p className="mt-0.5 text-sm leading-relaxed text-[#475569]">{pt.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* QA Card 2: UAV & Technical Training */}
          <div className="bg-white border border-[#CBD5E1] flex flex-col">
            <div className="px-6 py-4 border-b border-[#CBD5E1] bg-[#0D2444] text-white flex items-center justify-between gap-3">
              <span className="tabular-nums-mono text-xs font-bold uppercase">
                {QA_STANDARDS.uav.segmentTag}
              </span>
              <span className="tabular-nums-mono text-[11px] text-slate-300">
                3 Training Standards
              </span>
            </div>
            <div className="p-6 flex-1">
              <h3 className="font-display text-xl font-bold text-[#0D2444]">
                {QA_STANDARDS.uav.title}
              </h3>
              <ul className="mt-5 space-y-4">
                {QA_STANDARDS.uav.points.map((pt) => (
                  <li key={pt.heading} className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 text-[#0D2444] shrink-0"
                      strokeWidth={2}
                    />
                    <div>
                      <div className="text-sm font-semibold text-[#0D2444]">{pt.heading}</div>
                      <p className="mt-0.5 text-sm leading-relaxed text-[#475569]">{pt.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
