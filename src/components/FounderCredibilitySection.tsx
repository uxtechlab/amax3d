import { FOUNDER_PROFILE, PARTNER_TIERS } from '../data/amaxData';
import { ImageWithFallback } from './ImageWithFallback';

export function FounderCredibilitySection() {
  return (
    <section id="founder" className="bg-white border-b border-[#CBD5E1] py-16 lg:py-24">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <p className="tabular-nums-mono text-xs font-bold uppercase tracking-[0.08em] text-[#CC4E14]">
            Founder Pedigree &amp; Institutional Trust
          </p>
          <h2 className="mt-2.5 font-display text-2xl sm:text-3xl lg:text-[36px] font-bold leading-[1.14] tracking-tight text-[#0D2444]">
            Global Additive Manufacturing Research. Proven National Execution.
          </h2>
        </div>

        {/* Founder Bio Card + Academic Proof Card */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Founder Bio Card */}
          <div className="lg:col-span-7 border border-[#CBD5E1] bg-white p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 border-b border-[#CBD5E1]">
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#0D2444]">
                    {FOUNDER_PROFILE.name}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-[#475569]">
                    {FOUNDER_PROFILE.role}
                  </p>
                </div>
                <span className="tabular-nums-mono text-xs font-bold text-[#CC4E14] uppercase tracking-wider">
                  {FOUNDER_PROFILE.experience}
                </span>
              </div>

              <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {FOUNDER_PROFILE.credentials.map((cred) => (
                  <div
                    key={cred.institution}
                    className="p-4 bg-[#F4F6F9] border border-[#CBD5E1]"
                  >
                    <dt className="font-display text-sm font-bold text-[#0D2444]">
                      {cred.institution}
                    </dt>
                    <dd className="mt-1 text-xs sm:text-[13px] leading-relaxed text-[#475569]">
                      {cred.detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Verbatim Founder's Note Blockquote (hairline bordered, no border-l-4 cliché) */}
            <figure className="mt-6 p-5 bg-[#FFF4EE] border border-[#CC4E14]/25">
              <div className="tabular-nums-mono text-[11px] font-bold uppercase tracking-wider text-[#CC4E14] mb-2">
                Founder’s Note
              </div>
              <blockquote className="text-sm sm:text-[15px] leading-[1.68] text-[#0D2444] font-medium">
                {FOUNDER_PROFILE.quote}
              </blockquote>
              <figcaption className="mt-3 text-xs font-semibold text-[#475569]">
                {FOUNDER_PROFILE.quoteAttribution}
              </figcaption>
            </figure>
          </div>

          {/* Academic Proof Card */}
          <div className="lg:col-span-5 border border-[#CBD5E1] bg-[#F4F6F9] flex flex-col justify-between">
            <ImageWithFallback
              src={FOUNDER_PROFILE.academicProof.src}
              alt={FOUNDER_PROFILE.academicProof.alt}
              slotId={FOUNDER_PROFILE.academicProof.slotId}
              filename={FOUNDER_PROFILE.academicProof.filename}
              category="cohort"
              className="border-x-0 border-t-0"
            />
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <div className="tabular-nums-mono text-[11px] font-bold uppercase tracking-wider text-[#CC4E14]">
                  Academic Execution Proof
                </div>
                <h3 className="mt-1.5 font-display text-xl font-bold text-[#0D2444]">
                  {FOUNDER_PROFILE.academicProof.caption}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  Hands-on institutional skilling and advanced 3D printing &amp; UAV technical
                  training delivered directly to engineering students, faculty, and research
                  cohorts at premier Indian institutions.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#CBD5E1] flex items-center justify-between text-xs text-[#475569]">
                <span>Ex-IIT Project Officer Led</span>
                <span className="tabular-nums-mono font-semibold text-[#0D2444]">
                  Pan-India Campus Reach
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Verified Client & Training Partner Roster (4 Tiers) */}
        <div className="mt-16 pt-14 border-t border-[#CBD5E1]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
            <div>
              <p className="tabular-nums-mono text-xs font-bold uppercase tracking-wider text-[#CC4E14]">
                Verified Institutional Roster
              </p>
              <h3 className="mt-1 font-display text-2xl sm:text-[28px] font-bold text-[#0D2444]">
                Clients &amp; Technical Training Partners
              </h3>
            </div>
            <span className="tabular-nums-mono text-xs text-[#475569]">
              4 Verified Sector Tiers
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[#CBD5E1]">
            {PARTNER_TIERS.map((group) => (
              <div
                key={group.tier}
                className="p-6 sm:p-7 bg-white border-r border-b border-[#CBD5E1]"
              >
                <div className="flex items-center justify-between gap-3 pb-3.5 border-b border-[#CBD5E1]">
                  <h4 className="font-display text-base sm:text-lg font-bold text-[#0D2444]">
                    {group.title}
                  </h4>
                  <span className="tabular-nums-mono text-[11px] font-bold text-[#CC4E14] uppercase shrink-0">
                    {group.tier}
                  </span>
                </div>

                <ul className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-2 text-sm text-[#1E293B]">
                  {group.partners.map((partner, idx) => (
                    <li key={partner} className="inline-flex items-center gap-2.5 font-medium">
                      <span>{partner}</span>
                      {idx < group.partners.length - 1 && (
                        <span aria-hidden="true" className="text-[#CBD5E1] font-bold">
                          •
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
