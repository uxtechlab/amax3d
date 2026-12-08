import { Mail, MapPin, Phone, Instagram } from 'lucide-react';
import { COMPANY_CONTACT, ConversionTab } from '../data/amaxData';

interface FooterProps {
  onSelectConversion: (tab: ConversionTab) => void;
}

export function Footer({ onSelectConversion }: FooterProps) {
  return (
    <footer
      id="contact-footer"
      className="bg-[#0D2444] text-white pt-14 pb-24 md:pb-12 border-t border-[#CBD5E1]"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Brand & Compliance */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <div
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center bg-white text-[#0D2444] font-display font-bold text-sm tracking-tight relative"
              >
                <span>A3D</span>
                <span className="absolute bottom-0 right-0 h-2 w-2 bg-[#CC4E14]" />
              </div>
              <div>
                <div className="font-display text-base font-bold tracking-tight text-white">
                  {COMPANY_CONTACT.brandName}
                </div>
                <div className="text-xs text-slate-300">{COMPANY_CONTACT.tagline}</div>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-slate-300 max-w-md">
              Industrial 3D printing, drawing-accurate plant scale models, and hardware-backed UAV
              engineering training &amp; turnkey lab commissioning from Bhilai, Chhattisgarh.
            </p>

            <div className="mt-5 tabular-nums-mono text-xs font-medium text-[#FFF4EE]">
              GeM Registered • MSME / Udyam Certified • GST Registered
            </div>
          </div>

          {/* Direct Contact Details */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="tabular-nums-mono text-xs font-bold uppercase tracking-wider text-slate-300">
              Facility &amp; Direct Desk
            </h3>

            <div className="flex items-start gap-3 text-sm text-slate-200">
              <MapPin className="mt-0.5 h-4 w-4 text-[#CC4E14] shrink-0" />
              <div>
                <p className="leading-relaxed">{COMPANY_CONTACT.address}</p>
                <p className="mt-1 text-xs font-medium text-slate-300">
                  {COMPANY_CONTACT.reachNote}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 text-sm text-slate-200">
              <Phone className="h-4 w-4 text-[#CC4E14] shrink-0" />
              <a
                href={`tel:${COMPANY_CONTACT.phoneDial}`}
                className="tabular-nums-mono hover:text-white underline-offset-4 hover:underline"
              >
                {COMPANY_CONTACT.phoneDisplay} (Phone / WhatsApp)
              </a>
            </div>

            <div className="flex items-center gap-3 text-sm text-slate-200">
              <Mail className="h-4 w-4 text-[#CC4E14] shrink-0" />
              <a
                href={`mailto:${COMPANY_CONTACT.email}`}
                className="hover:text-white underline-offset-4 hover:underline break-all"
              >
                {COMPANY_CONTACT.email}
              </a>
            </div>

            <div className="flex items-center gap-3 text-sm text-slate-200">
              <Instagram className="h-4 w-4 text-[#CC4E14] shrink-0" />
              <a
                href={COMPANY_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="tabular-nums-mono hover:text-white underline-offset-4 hover:underline"
              >
                {COMPANY_CONTACT.instagramHandle}
              </a>
            </div>
          </div>

          {/* Navigation & Direct Desk Triggers */}
          <div className="lg:col-span-3">
            <h3 className="tabular-nums-mono text-xs font-bold uppercase tracking-wider text-slate-300">
              Quick Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-200">
              <li>
                <a href="#infrastructure" className="hover:text-white transition-colors">
                  Infrastructure &amp; QA
                </a>
              </li>
              <li>
                <a href="#segment-1" className="hover:text-white transition-colors">
                  Segment 01: 3D Printing &amp; Scale Models
                </a>
              </li>
              <li>
                <a href="#segment-2" className="hover:text-white transition-colors">
                  Segment 02: UAV Training &amp; Labs
                </a>
              </li>
              <li>
                <a href="#founder" className="hover:text-white transition-colors">
                  Founder &amp; Verified Partners
                </a>
              </li>
            </ul>

            <div className="mt-6 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => onSelectConversion('rfq')}
                className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-[#CC4E14] hover:bg-[#B0410E] transition-colors cursor-pointer text-center"
              >
                Request 3D Printing / Scale Model RFQ
              </button>
              <button
                type="button"
                onClick={() => onSelectConversion('training')}
                className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-colors cursor-pointer text-center"
              >
                Inquire for UAV Training / Lab Setup
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Quiet Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Amax 3D Technologies, Bhilai. All rights reserved.</p>
          <p className="tabular-nums-mono">Est. 2020 · Bhilai, Chhattisgarh, India</p>
        </div>
      </div>
    </footer>
  );
}
