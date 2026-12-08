import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { COMPANY_CONTACT, ConversionTab } from '../data/amaxData';

interface NavbarProps {
  onSelectConversion: (tab: ConversionTab) => void;
}

const NAV_LINKS = [
  { label: 'Infrastructure & QA', href: '#infrastructure' },
  { label: '3D Printing & Models', href: '#segment-1' },
  { label: 'UAV Training & Labs', href: '#segment-2' },
  { label: 'Founder & Partners', href: '#founder' },
  { label: 'Contact', href: '#contact-footer' },
] as const;

export function Navbar({ onSelectConversion }: NavbarProps) {
  const [logoError, setLogoError] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleCtaClick = (tab: ConversionTab) => {
    setMobileMenuOpen(false);
    onSelectConversion(tab);
  };

  return (
    <>
      <header className="sticky top-0 z-50 h-[76px] w-full bg-white/95 backdrop-blur-sm border-b border-[#CBD5E1]">
        <div className="mx-auto flex h-full max-w-[1360px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Left: Logo + Brand Title */}
          <a
            href="#top"
            className="flex items-center gap-3 shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CC4E14]"
          >
            {!logoError ? (
              <img
                src="/assets/amax3d-logo.png"
                alt="Amax 3D Technologies logo"
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="h-10 w-10 object-contain shrink-0"
              />
            ) : (
              <div
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#0D2444] text-white font-display font-bold text-sm tracking-tight border border-[#0D2444] relative"
              >
                <span>A3D</span>
                <span className="absolute bottom-0 right-0 h-2 w-2 bg-[#CC4E14]" />
              </div>
            )}
            <div className="flex flex-col leading-tight">
              <span className="font-display text-sm sm:text-[15px] font-bold tracking-tight text-[#0D2444] whitespace-nowrap">
                {COMPANY_CONTACT.brandName}
              </span>
              <span className="tabular-nums-mono text-[10px] sm:text-[11px] font-medium text-[#475569] whitespace-nowrap">
                {COMPANY_CONTACT.established}
              </span>
            </div>
          </a>

          {/* Center: Single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-6"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#475569] hover:text-[#0D2444] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#CC4E14] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CC4E14]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Dual Action Buttons (Desktop) + Mobile Hamburger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => handleCtaClick('training')}
              className="hidden md:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-[#0D2444] bg-white border border-[#0D2444] hover:bg-[#F4F6F9] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D2444]"
            >
              Training Inquiry
            </button>
            <button
              type="button"
              onClick={() => handleCtaClick('rfq')}
              className="hidden md:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-[#CC4E14] hover:bg-[#B0410E] border border-[#CC4E14] hover:border-[#B0410E] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CC4E14]"
            >
              Request RFQ
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="xl:hidden inline-flex h-11 w-11 items-center justify-center border border-[#CBD5E1] text-[#0D2444] hover:bg-[#F4F6F9] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden border-b border-[#CBD5E1] bg-white shadow-lg">
            <div className="mx-auto max-w-[1360px] px-4 py-4 sm:px-6">
              <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#CBD5E1]/60">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-3 text-sm font-semibold text-[#0D2444] hover:text-[#CC4E14] transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
              <div className="mt-4 grid grid-cols-2 gap-3 md:hidden">
                <button
                  type="button"
                  onClick={() => handleCtaClick('training')}
                  className="py-2.5 px-3 text-xs font-semibold text-[#0D2444] border border-[#0D2444] bg-white hover:bg-[#F4F6F9] cursor-pointer"
                >
                  Training Inquiry
                </button>
                <button
                  type="button"
                  onClick={() => handleCtaClick('rfq')}
                  className="py-2.5 px-3 text-xs font-semibold text-white bg-[#CC4E14] hover:bg-[#B0410E] cursor-pointer"
                >
                  Request RFQ
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Sticky Bottom Dual-CTA Bar */}
      <div
        role="region"
        aria-label="Quick inquiry actions"
        className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-white border-t border-[#CBD5E1] px-3 py-2 shadow-[0_-4px_14px_rgba(13,36,68,0.08)]"
      >
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => handleCtaClick('training')}
            className="h-10 px-3 text-xs font-semibold text-[#0D2444] bg-white border border-[#0D2444] active:bg-[#F4F6F9] whitespace-nowrap truncate cursor-pointer"
          >
            Training Inquiry
          </button>
          <button
            type="button"
            onClick={() => handleCtaClick('rfq')}
            className="h-10 px-3 text-xs font-semibold text-white bg-[#CC4E14] active:bg-[#B0410E] whitespace-nowrap truncate cursor-pointer"
          >
            Request RFQ
          </button>
        </div>
      </div>
    </>
  );
}
