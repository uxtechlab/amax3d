import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  FileUp,
  Mail,
  MessageSquare,
  Trash2,
} from 'lucide-react';
import {
  COMPANY_CONTACT,
  ConversionTab,
  EngagementTrackOption,
} from '../data/amaxData';

interface ConversionDeskSectionProps {
  activeTab: ConversionTab;
  onTabChange: (tab: ConversionTab) => void;
  presetTrack?: EngagementTrackOption;
}

interface UploadedFileMeta {
  id: string;
  name: string;
  sizeLabel: string;
}

interface DispatchPreview {
  tab: ConversionTab;
  referenceId: string;
  subject: string;
  body: string;
  hasAttachments: boolean;
}

const RFQ_SERVICES = [
  'Industrial Plant Scale Model',
  'Infrastructure & Defense Model',
  'Rapid Prototyping',
  'Functional End-Use Parts',
  'DfAM & Drawing-to-3D CAD',
  'Low-Volume Batch Production',
] as const;

const RFQ_MATERIALS = [
  'Recommend Based on Engineering Drawing',
  'Standard Engineering Polymers (FDM)',
  'Fiber-Reinforced Polymer Composites (FDM)',
  'High-Resolution Photopolymer Resin (SLA)',
  'Multi-Process Hybrid (FDM + SLA)',
] as const;

const PACKAGING_OPTIONS = [
  'Flight Case',
  'Modular Knock-Down Tabletop',
  'Electrical Attachments',
] as const;

const ORG_CATEGORIES = [
  'Defense & Security Force (CRPF / BSF / Army / Police)',
  'University / Engineering College (B.Tech / M.Tech)',
  'Polytechnic / Diploma / ITI',
  'PSU / Corporate Enterprise',
  'Skill India / STEM Institution',
] as const;

const ENGAGEMENT_TRACKS: EngagementTrackOption[] = [
  'Technical Training Program',
  'Turnkey Lab Setup Consultancy',
  'Combined Turnkey Lab Setup + Training',
];

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function ConversionDeskSection({
  activeTab,
  onTabChange,
  presetTrack,
}: ConversionDeskSectionProps) {
  // Tab A (RFQ) State
  const [rfqOrg, setRfqOrg] = useState('');
  const [rfqContact, setRfqContact] = useState('');
  const [rfqEmail, setRfqEmail] = useState('');
  const [rfqPhone, setRfqPhone] = useState('');
  const [rfqGst, setRfqGst] = useState('');
  const [rfqTenderRef, setRfqTenderRef] = useState('');
  const [rfqService, setRfqService] = useState<string>(RFQ_SERVICES[0]);
  const [rfqMaterial, setRfqMaterial] = useState<string>(RFQ_MATERIALS[0]);
  const [rfqScale, setRfqScale] = useState('');
  const [rfqPackaging, setRfqPackaging] = useState<string[]>([]);
  const [rfqFiles, setRfqFiles] = useState<UploadedFileMeta[]>([]);
  const [rfqTimeline, setRfqTimeline] = useState<'standard' | 'urgent'>('standard');
  const [rfqUrgentDate, setRfqUrgentDate] = useState('');
  const [rfqUrgentReason, setRfqUrgentReason] = useState('');
  const [rfqVisitAck, setRfqVisitAck] = useState(false);
  const [rfqErrors, setRfqErrors] = useState<Record<string, string>>({});

  // Tab B (Training / Turnkey Lab) State
  const [trnOrg, setTrnOrg] = useState('');
  const [trnOfficer, setTrnOfficer] = useState('');
  const [trnEmail, setTrnEmail] = useState('');
  const [trnPhone, setTrnPhone] = useState('');
  const [trnCityState, setTrnCityState] = useState('');
  const [trnCategory, setTrnCategory] = useState<string>(ORG_CATEGORIES[1]);
  const [trnTrack, setTrnTrack] = useState<EngagementTrackOption>(
    presetTrack ?? 'Technical Training Program'
  );
  // Conditional Training fields
  const [trnDomain, setTrnDomain] = useState('UAV Systems & Drone Engineering');
  const [trnDuration, setTrnDuration] = useState('3–5 Day Hands-On Module');
  const [trnBatchInfo, setTrnBatchInfo] = useState('');
  const [trnDeliveryMode, setTrnDeliveryMode] = useState<
    'On-Campus Mobile Equipment' | 'Bhilai Facility'
  >('On-Campus Mobile Equipment');
  // Conditional Turnkey Lab fields
  const [labType, setLabType] = useState('Complete Drone Lab with Repair Tools');
  const [labSpaceCapacity, setLabSpaceCapacity] = useState('');
  const [labProcurement, setLabProcurement] = useState('GeM (Government e-Marketplace)');
  const [labTimeline, setLabTimeline] = useState('');
  const [trnErrors, setTrnErrors] = useState<Record<string, string>>({});

  // Dispatch preview state
  const [dispatchPreview, setDispatchPreview] = useState<DispatchPreview | null>(null);
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const previewRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (presetTrack) {
      setTrnTrack(presetTrack);
    }
  }, [presetTrack]);

  const togglePackaging = (option: string) => {
    setRfqPackaging((prev) =>
      prev.includes(option) ? prev.filter((item) => item !== option) : [...prev, option]
    );
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selected = event.target.files;
    if (!selected || selected.length === 0) return;

    const additions: UploadedFileMeta[] = Array.from(selected).map((file, idx) => ({
      id: `${file.name}-${file.size}-${Date.now()}-${idx}`,
      name: file.name,
      sizeLabel: formatBytes(file.size),
    }));
    setRfqFiles((prev) => [...prev, ...additions]);
    event.target.value = '';
  };

  const removeFile = (id: string) => {
    setRfqFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const handleRfqSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};

    if (!rfqOrg.trim()) errors.rfqOrg = 'Organization / PSU Name is required.';
    if (!rfqContact.trim()) errors.rfqContact = 'Contact Person & Designation is required.';
    if (!rfqEmail.trim() || !isValidEmail(rfqEmail)) {
      errors.rfqEmail = 'Enter a valid official email address.';
    }
    if (!rfqPhone.trim()) errors.rfqPhone = 'Phone / WhatsApp number is required.';
    if (!rfqGst.trim()) errors.rfqGst = 'GST Number is required for B2B/PSU RFQ processing.';
    if (!rfqService.trim()) errors.rfqService = 'Select a service category.';
    if (rfqTimeline === 'urgent') {
      if (!rfqUrgentDate.trim()) {
        errors.rfqUrgentDate = 'Required delivery date is mandatory for urgent requests.';
      }
      if (!rfqUrgentReason.trim()) {
        errors.rfqUrgentReason = 'Provide reason & justification for urgent model delivery.';
      }
    }
    if (!rfqVisitAck) {
      errors.rfqVisitAck =
        'Please acknowledge the compulsory on-site facility visit policy for larger/complex models.';
    }

    setRfqErrors(errors);
    if (Object.keys(errors).length > 0) return;

    const refId = `A3D-RFQ-${Date.now().toString().slice(-6)}`;
    const lines = [
      `AMAX 3D TECHNOLOGIES — B2B RFQ DISPATCH`,
      `Reference ID     : ${refId}`,
      `Segment          : 01 — 3D Printing, DfAM & Scale Models`,
      `--------------------------------------------------`,
      `Organization/PSU : ${rfqOrg.trim()}`,
      `Contact & Role   : ${rfqContact.trim()}`,
      `Official Email   : ${rfqEmail.trim()}`,
      `Phone / WhatsApp : ${rfqPhone.trim()}`,
      `GST Number       : ${rfqGst.trim().toUpperCase()}`,
      `GeM/Tender/PO    : ${rfqTenderRef.trim() || 'Not specified'}`,
      `--------------------------------------------------`,
      `Service Category : ${rfqService}`,
      `Material Pref.   : ${rfqMaterial}`,
      `Scale / Footprint: ${rfqScale.trim() || 'To be finalized during technical study'}`,
      `Packaging/Add-ons: ${rfqPackaging.length > 0 ? rfqPackaging.join(', ') : 'Standard'}`,
      `CAD / 2D Files   : ${
        rfqFiles.length > 0
          ? rfqFiles.map((f) => `${f.name} (${f.sizeLabel})`).join('; ')
          : 'None queued (will share upon reply)'
      }`,
      `Delivery Track   : ${
        rfqTimeline === 'urgent'
          ? `URGENT REQUEST — Target Date: ${rfqUrgentDate}`
          : 'Standard Timeline (Min. 15+ Days from confirmation)'
      }`,
      ...(rfqTimeline === 'urgent'
        ? [`Urgency Reason   : ${rfqUrgentReason.trim()}`]
        : []),
      `On-Site Policy   : Acknowledged (client-paid technical engineer survey for larger/complex models)`,
    ];

    setDispatchPreview({
      tab: 'rfq',
      referenceId: refId,
      subject: `[RFQ ${refId}] ${rfqService} — ${rfqOrg.trim()}`,
      body: lines.join('\n'),
      hasAttachments: rfqFiles.length > 0,
    });
    setCopied(false);
    setTimeout(() => {
      previewRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 50);
  };

  const showTrainingBlock =
    trnTrack === 'Technical Training Program' ||
    trnTrack === 'Combined Turnkey Lab Setup + Training';
  const showLabBlock =
    trnTrack === 'Turnkey Lab Setup Consultancy' ||
    trnTrack === 'Combined Turnkey Lab Setup + Training';

  const handleTrainingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};

    if (!trnOrg.trim()) errors.trnOrg = 'Institution / Defense Force / Organization is required.';
    if (!trnOfficer.trim()) errors.trnOfficer = 'Coordinator / Nodal Officer Name & Rank is required.';
    if (!trnEmail.trim() || !isValidEmail(trnEmail)) {
      errors.trnEmail = 'Enter a valid official email address.';
    }
    if (!trnPhone.trim()) errors.trnPhone = 'Phone / WhatsApp number is required.';
    if (!trnCityState.trim()) errors.trnCityState = 'City & State are required.';
    if (!trnCategory.trim()) errors.trnCategory = 'Select an organization category.';

    setTrnErrors(errors);
    if (Object.keys(errors).length > 0) return;

    const refId = `A3D-TRN-${Date.now().toString().slice(-6)}`;
    const lines = [
      `AMAX 3D TECHNOLOGIES — TRAINING / LAB INQUIRY`,
      `Reference ID     : ${refId}`,
      `Segment          : 02 — UAV Training & Turnkey Labs`,
      `--------------------------------------------------`,
      `Organization     : ${trnOrg.trim()}`,
      `Nodal Officer    : ${trnOfficer.trim()}`,
      `Official Email   : ${trnEmail.trim()}`,
      `Phone / WhatsApp : ${trnPhone.trim()}`,
      `City / State     : ${trnCityState.trim()}`,
      `Org Category     : ${trnCategory}`,
      `Engagement Track : ${trnTrack}`,
    ];

    if (showTrainingBlock) {
      lines.push(
        `--------------------------------------------------`,
        `TRAINING PROGRAM SPECIFICATIONS`,
        `Domain           : ${trnDomain}`,
        `Duration         : ${trnDuration}`,
        `Cohort & Batch   : ${trnBatchInfo.trim() || 'To be finalized with trainer'}`,
        `Delivery Mode    : ${trnDeliveryMode}`
      );
    }

    if (showLabBlock) {
      lines.push(
        `--------------------------------------------------`,
        `TURNKEY LAB SETUP SPECIFICATIONS`,
        `Lab Type         : ${labType}`,
        `Floor & Capacity : ${labSpaceCapacity.trim() || 'Site assessment required'}`,
        `Procurement Route: ${labProcurement}`,
        `Target Timeline  : ${labTimeline.trim() || 'To be discussed'}`
      );
    }

    setDispatchPreview({
      tab: 'training',
      referenceId: refId,
      subject: `[${trnTrack} ${refId}] ${trnOrg.trim()} (${trnCityState.trim()})`,
      body: lines.join('\n'),
      hasAttachments: false,
    });
    setCopied(false);
    setTimeout(() => {
      previewRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 50);
  };

  const handleCopySummary = async () => {
    if (!dispatchPreview) return;
    try {
      await navigator.clipboard.writeText(dispatchPreview.body);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref = dispatchPreview
    ? `mailto:${COMPANY_CONTACT.email}?subject=${encodeURIComponent(
        dispatchPreview.subject
      )}&body=${encodeURIComponent(dispatchPreview.body)}`
    : '#';

  const whatsappHref = dispatchPreview
    ? `https://wa.me/${COMPANY_CONTACT.whatsappNumber}?text=${encodeURIComponent(
        dispatchPreview.body
      )}`
    : '#';

  const inputBase =
    'mt-1.5 w-full bg-white border border-[#CBD5E1] px-3.5 py-2.5 text-sm text-[#1E293B] placeholder:text-slate-400 focus:outline-none focus:border-[#0D2444] focus:ring-1 focus:ring-[#0D2444] transition-colors';

  return (
    <section id="conversion" className="bg-[#F4F6F9] border-b border-[#CBD5E1] py-16 lg:py-24">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <p className="tabular-nums-mono text-xs font-bold uppercase tracking-[0.08em] text-[#CC4E14]">
            Direct Engineering &amp; Procurement Desk
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-[36px] font-bold leading-[1.14] text-[#0D2444]">
            Submit Technical RFQ or Institutional Training Inquiry
          </h2>
          <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#475569]">
            Select the appropriate desk below. Submitting compiles a structured technical dispatch
            ready to send directly via official Email or WhatsApp to our Bhilai engineering team.
          </p>
        </div>

        {/* Interactive Tab Switcher */}
        <div className="mt-8 bg-white border border-[#CBD5E1]">
          <div
            role="tablist"
            aria-label="Conversion desk inquiry type"
            className="grid grid-cols-1 sm:grid-cols-2 border-b border-[#CBD5E1]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'rfq'}
              onClick={() => onTabChange('rfq')}
              className={`px-6 py-4 text-left transition-colors duration-150 cursor-pointer border-b-2 ${
                activeTab === 'rfq'
                  ? 'border-[#CC4E14] bg-[#FFF4EE] text-[#0D2444]'
                  : 'border-transparent bg-[#F4F6F9]/60 text-[#475569] hover:text-[#0D2444]'
              }`}
            >
              <div className="tabular-nums-mono text-[11px] font-bold uppercase tracking-wider text-[#CC4E14]">
                Segment 01 • Fabrication &amp; Models
              </div>
              <div className="mt-1 font-display text-base font-bold">
                A. B2B 3D Printing &amp; Scale-Model RFQ
              </div>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'training'}
              onClick={() => onTabChange('training')}
              className={`px-6 py-4 text-left transition-colors duration-150 cursor-pointer border-t sm:border-t-0 sm:border-l border-[#CBD5E1] border-b-2 ${
                activeTab === 'training'
                  ? 'border-[#0D2444] bg-[#0D2444] text-white'
                  : 'border-transparent bg-[#F4F6F9]/60 text-[#475569] hover:text-[#0D2444]'
              }`}
            >
              <div
                className={`tabular-nums-mono text-[11px] font-bold uppercase tracking-wider ${
                  activeTab === 'training' ? 'text-[#FFF4EE]' : 'text-[#0D2444]'
                }`}
              >
                Segment 02 • UAV Systems &amp; Labs
              </div>
              <div className="mt-1 font-display text-base font-bold">
                B. UAV / 3D Training &amp; Turnkey Lab Inquiry
              </div>
            </button>
          </div>

          {/* TAB A: B2B 3D Printing & Scale-Model RFQ */}
          {activeTab === 'rfq' && (
            <form onSubmit={handleRfqSubmit} noValidate className="p-6 sm:p-8 space-y-6">
              {/* Mandatory Policy Banner */}
              <div className="p-4 bg-[#FFF4EE] border border-[#CC4E14]/30 flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-[#CC4E14] shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm text-[#1E293B] leading-relaxed">
                  <span className="font-semibold text-[#0D2444]">
                    Engineering Survey &amp; Lead Time Policy:
                  </span>{' '}
                  Larger and complex industrial scale models require a{' '}
                  <strong>compulsory client-paid on-site plant visit</strong> by an Amax 3D
                  technical engineer. Standard fabrication lead time starts at{' '}
                  <strong>minimum 15 days</strong> from order and design confirmation.
                </div>
              </div>

              {/* Organization & Contact Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="rfq-org" className="block text-xs font-semibold text-[#0D2444]">
                    Organization / PSU Name *
                  </label>
                  <input
                    id="rfq-org"
                    type="text"
                    value={rfqOrg}
                    onChange={(e) => setRfqOrg(e.target.value)}
                    placeholder="e.g., SAIL–Bhilai Steel Plant / Private Enterprise"
                    className={inputBase}
                  />
                  {rfqErrors.rfqOrg && (
                    <p className="mt-1 text-xs text-red-700 font-medium">{rfqErrors.rfqOrg}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="rfq-contact"
                    className="block text-xs font-semibold text-[#0D2444]"
                  >
                    Contact Person &amp; Designation *
                  </label>
                  <input
                    id="rfq-contact"
                    type="text"
                    value={rfqContact}
                    onChange={(e) => setRfqContact(e.target.value)}
                    placeholder="e.g., Rajesh Verma, DGM Mechanical"
                    className={inputBase}
                  />
                  {rfqErrors.rfqContact && (
                    <p className="mt-1 text-xs text-red-700 font-medium">{rfqErrors.rfqContact}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="rfq-email" className="block text-xs font-semibold text-[#0D2444]">
                    Official Email *
                  </label>
                  <input
                    id="rfq-email"
                    type="email"
                    value={rfqEmail}
                    onChange={(e) => setRfqEmail(e.target.value)}
                    placeholder="name@organization.in"
                    className={inputBase}
                  />
                  {rfqErrors.rfqEmail && (
                    <p className="mt-1 text-xs text-red-700 font-medium">{rfqErrors.rfqEmail}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="rfq-phone" className="block text-xs font-semibold text-[#0D2444]">
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="rfq-phone"
                    type="tel"
                    value={rfqPhone}
                    onChange={(e) => setRfqPhone(e.target.value)}
                    placeholder="+91 XXXXX XXXXX"
                    className={inputBase}
                  />
                  {rfqErrors.rfqPhone && (
                    <p className="mt-1 text-xs text-red-700 font-medium">{rfqErrors.rfqPhone}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="rfq-gst" className="block text-xs font-semibold text-[#0D2444]">
                    GST Number *
                  </label>
                  <input
                    id="rfq-gst"
                    type="text"
                    value={rfqGst}
                    onChange={(e) => setRfqGst(e.target.value)}
                    placeholder="22AAAAA0000A1Z5"
                    className={`${inputBase} tabular-nums-mono uppercase`}
                  />
                  {rfqErrors.rfqGst && (
                    <p className="mt-1 text-xs text-red-700 font-medium">{rfqErrors.rfqGst}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="rfq-tender"
                    className="block text-xs font-semibold text-[#0D2444]"
                  >
                    GeM / Tender / PO Ref (Optional)
                  </label>
                  <input
                    id="rfq-tender"
                    type="text"
                    value={rfqTenderRef}
                    onChange={(e) => setRfqTenderRef(e.target.value)}
                    placeholder="e.g., GEM/2026/B/XXXXXXX"
                    className={`${inputBase} tabular-nums-mono`}
                  />
                </div>
              </div>

              {/* Technical Specs Grid */}
              <div className="pt-5 border-t border-[#CBD5E1] grid grid-cols-1 md:grid-cols-3 gap-5">
                <div>
                  <label
                    htmlFor="rfq-service"
                    className="block text-xs font-semibold text-[#0D2444]"
                  >
                    Service Category *
                  </label>
                  <select
                    id="rfq-service"
                    value={rfqService}
                    onChange={(e) => setRfqService(e.target.value)}
                    className={inputBase}
                  >
                    {RFQ_SERVICES.map((srv) => (
                      <option key={srv} value={srv}>
                        {srv}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="rfq-material"
                    className="block text-xs font-semibold text-[#0D2444]"
                  >
                    Material Preference
                  </label>
                  <select
                    id="rfq-material"
                    value={rfqMaterial}
                    onChange={(e) => setRfqMaterial(e.target.value)}
                    className={inputBase}
                  >
                    {RFQ_MATERIALS.map((mat) => (
                      <option key={mat} value={mat}>
                        {mat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="rfq-scale" className="block text-xs font-semibold text-[#0D2444]">
                    Scale Ratio &amp; Footprint
                  </label>
                  <input
                    id="rfq-scale"
                    type="text"
                    value={rfqScale}
                    onChange={(e) => setRfqScale(e.target.value)}
                    placeholder="e.g., 1:50 scale, 4ft × 3ft base"
                    className={inputBase}
                  />
                </div>
              </div>

              {/* Exhibition Packaging & Attachments */}
              <div>
                <span className="block text-xs font-semibold text-[#0D2444]">
                  Exhibition Packaging &amp; Attachments
                </span>
                <div className="mt-2.5 flex flex-wrap gap-3">
                  {PACKAGING_OPTIONS.map((option) => {
                    const checked = rfqPackaging.includes(option);
                    return (
                      <label
                        key={option}
                        className={`inline-flex items-center gap-2.5 px-3.5 py-2.5 border text-xs sm:text-sm font-medium cursor-pointer transition-colors ${
                          checked
                            ? 'border-[#0D2444] bg-[#F4F6F9] text-[#0D2444]'
                            : 'border-[#CBD5E1] bg-white text-[#475569] hover:border-[#0D2444]'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => togglePackaging(option)}
                          className="h-4 w-4 accent-[#CC4E14]"
                        />
                        <span>{option}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Multi-file CAD / 2D Upload */}
              <div>
                <span className="block text-xs font-semibold text-[#0D2444]">
                  Multi-File CAD / 2D Drawing Upload (STEP, IGES, STL, OBJ, DWG, PDF)
                </span>
                <div className="mt-2 border border-dashed border-[#94A3B8] bg-[#F4F6F9] p-4 sm:p-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <FileUp className="h-5 w-5 text-[#0D2444] shrink-0" />
                      <div>
                        <p className="text-xs sm:text-sm font-semibold text-[#0D2444]">
                          Queue CAD assemblies or 2D plant schematics
                        </p>
                        <p className="text-xs text-[#475569]">
                          Supported: .STEP, .IGES, .STL, .OBJ, .DWG, .PDF — filenames are logged in
                          your RFQ dispatch manifest.
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="px-4 py-2 text-xs font-semibold text-[#0D2444] bg-white border border-[#0D2444] hover:bg-[#0D2444] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Select Files
                    </button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      multiple
                      accept=".step,.stp,.iges,.igs,.stl,.obj,.dwg,.pdf"
                      onChange={handleFileSelect}
                      className="sr-only"
                    />
                  </div>

                  {rfqFiles.length > 0 && (
                    <ul className="mt-4 pt-3 border-t border-[#CBD5E1] space-y-2">
                      {rfqFiles.map((file) => (
                        <li
                          key={file.id}
                          className="flex items-center justify-between gap-3 bg-white border border-[#CBD5E1] px-3 py-2 text-xs"
                        >
                          <div className="truncate">
                            <span className="font-semibold text-[#0D2444]">{file.name}</span>
                            <span className="ml-2 tabular-nums-mono text-[#475569]">
                              ({file.sizeLabel})
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFile(file.id)}
                            aria-label={`Remove ${file.name}`}
                            className="text-[#475569] hover:text-red-700 p-1 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              {/* Delivery Timeline Radio + Dynamic Urgent Fields */}
              <div className="pt-5 border-t border-[#CBD5E1]">
                <span className="block text-xs font-semibold text-[#0D2444]">
                  Delivery Timeline *
                </span>
                <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label
                    className={`flex items-start gap-3 p-4 border cursor-pointer transition-colors ${
                      rfqTimeline === 'standard'
                        ? 'border-[#0D2444] bg-[#F4F6F9]'
                        : 'border-[#CBD5E1] bg-white hover:border-[#0D2444]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="rfq-timeline"
                      checked={rfqTimeline === 'standard'}
                      onChange={() => setRfqTimeline('standard')}
                      className="mt-0.5 h-4 w-4 accent-[#0D2444]"
                    />
                    <div>
                      <div className="text-sm font-semibold text-[#0D2444]">
                        Standard Timeline (Min. 15+ Days)
                      </div>
                      <p className="mt-0.5 text-xs text-[#475569]">
                        Scheduled from order &amp; scaled drawing confirmation.
                      </p>
                    </div>
                  </label>

                  <label
                    className={`flex items-start gap-3 p-4 border cursor-pointer transition-colors ${
                      rfqTimeline === 'urgent'
                        ? 'border-[#CC4E14] bg-[#FFF4EE]'
                        : 'border-[#CBD5E1] bg-white hover:border-[#CC4E14]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="rfq-timeline"
                      checked={rfqTimeline === 'urgent'}
                      onChange={() => setRfqTimeline('urgent')}
                      className="mt-0.5 h-4 w-4 accent-[#CC4E14]"
                    />
                    <div>
                      <div className="text-sm font-semibold text-[#0D2444]">
                        Urgent Model Delivery Request
                      </div>
                      <p className="mt-0.5 text-xs text-[#475569]">
                        Requires target delivery date and engineering justification.
                      </p>
                    </div>
                  </label>
                </div>

                {rfqTimeline === 'urgent' && (
                  <div className="mt-4 p-5 bg-[#FFF4EE] border border-[#CC4E14]/40 grid grid-cols-1 md:grid-cols-12 gap-5">
                    <div className="md:col-span-5">
                      <label
                        htmlFor="rfq-urgent-date"
                        className="block text-xs font-semibold text-[#0D2444]"
                      >
                        Required Delivery Date *
                      </label>
                      <input
                        id="rfq-urgent-date"
                        type="date"
                        value={rfqUrgentDate}
                        onChange={(e) => setRfqUrgentDate(e.target.value)}
                        className={inputBase}
                      />
                      {rfqErrors.rfqUrgentDate && (
                        <p className="mt-1 text-xs text-red-700 font-medium">
                          {rfqErrors.rfqUrgentDate}
                        </p>
                      )}
                    </div>

                    <div className="md:col-span-7">
                      <label
                        htmlFor="rfq-urgent-reason"
                        className="block text-xs font-semibold text-[#0D2444]"
                      >
                        Reason &amp; Justification for Urgency *
                      </label>
                      <textarea
                        id="rfq-urgent-reason"
                        rows={2}
                        value={rfqUrgentReason}
                        onChange={(e) => setRfqUrgentReason(e.target.value)}
                        placeholder="e.g., Upcoming ministry delegation review, scheduled exhibition date, or tender inspection milestone..."
                        className={inputBase}
                      />
                      {rfqErrors.rfqUrgentReason && (
                        <p className="mt-1 text-xs text-red-700 font-medium">
                          {rfqErrors.rfqUrgentReason}
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Compulsory On-Site Visit Acknowledgment */}
              <div className="pt-2">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rfqVisitAck}
                    onChange={(e) => setRfqVisitAck(e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-[#CC4E14] shrink-0"
                  />
                  <span className="text-xs sm:text-sm text-[#1E293B] leading-relaxed">
                    <strong>Compulsory On-Site Visit Acknowledgment *:</strong> I acknowledge that
                    larger or complex plant scale models require a compulsory client-funded on-site
                    technical survey by an Amax 3D engineer prior to final CAD freeze.
                  </span>
                </label>
                {rfqErrors.rfqVisitAck && (
                  <p className="mt-1.5 text-xs text-red-700 font-medium">{rfqErrors.rfqVisitAck}</p>
                )}
              </div>

              <div className="pt-3 flex flex-wrap items-center justify-between gap-4">
                <span className="tabular-nums-mono text-[11px] text-[#475569]">
                  Direct Desk: {COMPANY_CONTACT.email} · {COMPANY_CONTACT.phoneDisplay}
                </span>
                <button
                  type="submit"
                  className="px-6 py-3 text-sm font-semibold text-white bg-[#CC4E14] hover:bg-[#B0410E] transition-colors cursor-pointer"
                >
                  Compile RFQ Dispatch Summary
                </button>
              </div>
            </form>
          )}

          {/* TAB B: UAV / 3D Training & Turnkey Lab Inquiry */}
          {activeTab === 'training' && (
            <form onSubmit={handleTrainingSubmit} noValidate className="p-6 sm:p-8 space-y-6">
              {/* Institutional & Nodal Officer Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="trn-org" className="block text-xs font-semibold text-[#0D2444]">
                    Institution / Defense Force / Organization *
                  </label>
                  <input
                    id="trn-org"
                    type="text"
                    value={trnOrg}
                    onChange={(e) => setTrnOrg(e.target.value)}
                    placeholder="e.g., IIT / Engineering College / CRPF Unit / PSU"
                    className={inputBase}
                  />
                  {trnErrors.trnOrg && (
                    <p className="mt-1 text-xs text-red-700 font-medium">{trnErrors.trnOrg}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="trn-officer"
                    className="block text-xs font-semibold text-[#0D2444]"
                  >
                    Coordinator / Nodal Officer Name &amp; Rank *
                  </label>
                  <input
                    id="trn-officer"
                    type="text"
                    value={trnOfficer}
                    onChange={(e) => setTrnOfficer(e.target.value)}
                    placeholder="e.g., Dr. S. Sharma, HoD Mechanical / Commandant"
                    className={inputBase}
                  />
                  {trnErrors.trnOfficer && (
                    <p className="mt-1 text-xs text-red-700 font-medium">{trnErrors.trnOfficer}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="trn-email" className="block text-xs font-semibold text-[#0D2444]">
                    Official Email *
                  </label>
                  <input
                    id="trn-email"
                    type="email"
                    value={trnEmail}
                    onChange={(e) => setTrnEmail(e.target.value)}
                    placeholder="coordinator@institution.ac.in"
                    className={inputBase}
                  />
                  {trnErrors.trnEmail && (
                    <p className="mt-1 text-xs text-red-700 font-medium">{trnErrors.trnEmail}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="trn-phone"
                      className="block text-xs font-semibold text-[#0D2444]"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="trn-phone"
                      type="tel"
                      value={trnPhone}
                      onChange={(e) => setTrnPhone(e.target.value)}
                      placeholder="+91 XXXXX XXXXX"
                      className={inputBase}
                    />
                    {trnErrors.trnPhone && (
                      <p className="mt-1 text-xs text-red-700 font-medium">{trnErrors.trnPhone}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="trn-city"
                      className="block text-xs font-semibold text-[#0D2444]"
                    >
                      City / State *
                    </label>
                    <input
                      id="trn-city"
                      type="text"
                      value={trnCityState}
                      onChange={(e) => setTrnCityState(e.target.value)}
                      placeholder="e.g., Jammu, J&K"
                      className={inputBase}
                    />
                    {trnErrors.trnCityState && (
                      <p className="mt-1 text-xs text-red-700 font-medium">
                        {trnErrors.trnCityState}
                      </p>
                    )}
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label
                    htmlFor="trn-category"
                    className="block text-xs font-semibold text-[#0D2444]"
                  >
                    Organization Category *
                  </label>
                  <select
                    id="trn-category"
                    value={trnCategory}
                    onChange={(e) => setTrnCategory(e.target.value)}
                    className={inputBase}
                  >
                    {ORG_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Engagement Track Selector */}
              <div className="pt-5 border-t border-[#CBD5E1]">
                <span className="block text-xs font-semibold text-[#0D2444]">
                  Engagement Track *
                </span>
                <div className="mt-2.5 grid grid-cols-1 md:grid-cols-3 gap-3">
                  {ENGAGEMENT_TRACKS.map((track) => {
                    const selected = trnTrack === track;
                    return (
                      <button
                        key={track}
                        type="button"
                        onClick={() => setTrnTrack(track)}
                        className={`p-4 text-left border transition-colors cursor-pointer ${
                          selected
                            ? 'border-[#0D2444] bg-[#0D2444] text-white'
                            : 'border-[#CBD5E1] bg-white text-[#0D2444] hover:border-[#0D2444]'
                        }`}
                      >
                        <div className="text-sm font-semibold">{track}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Conditional Training Specs Block */}
              {showTrainingBlock && (
                <div className="p-5 sm:p-6 bg-[#F4F6F9] border border-[#CBD5E1] space-y-5">
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#CBD5E1]">
                    <h3 className="font-display text-base font-bold text-[#0D2444]">
                      Technical Training Program Specifications
                    </h3>
                    <span className="tabular-nums-mono text-[11px] font-bold text-[#CC4E14] uppercase">
                      100% Hardware Supplied
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="trn-domain"
                        className="block text-xs font-semibold text-[#0D2444]"
                      >
                        Training Domain
                      </label>
                      <select
                        id="trn-domain"
                        value={trnDomain}
                        onChange={(e) => setTrnDomain(e.target.value)}
                        className={inputBase}
                      >
                        <option value="UAV Systems & Drone Engineering">
                          UAV Systems &amp; Drone Engineering
                        </option>
                        <option value="Industrial 3D Printing & DfAM">
                          Industrial 3D Printing &amp; DfAM
                        </option>
                        <option value="Combined UAV Systems + 3D Printing">
                          Combined UAV Systems + 3D Printing
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="trn-duration"
                        className="block text-xs font-semibold text-[#0D2444]"
                      >
                        Program Duration (2-Day to 2-Week Bootcamps)
                      </label>
                      <select
                        id="trn-duration"
                        value={trnDuration}
                        onChange={(e) => setTrnDuration(e.target.value)}
                        className={inputBase}
                      >
                        <option value="2-Day Module">2-Day Module</option>
                        <option value="3–5 Day Hands-On Module">3–5 Day Hands-On Module</option>
                        <option value="1-Week Technical Bootcamp">1-Week Technical Bootcamp</option>
                        <option value="2-Week Intensive Bootcamp">2-Week Intensive Bootcamp</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="trn-batch"
                        className="block text-xs font-semibold text-[#0D2444]"
                      >
                        Cohort Level &amp; Batch Size
                      </label>
                      <input
                        id="trn-batch"
                        type="text"
                        value={trnBatchInfo}
                        onChange={(e) => setTrnBatchInfo(e.target.value)}
                        placeholder="e.g., Basic / Advanced Track, 40 participants"
                        className={inputBase}
                      />
                    </div>

                    <div>
                      <span className="block text-xs font-semibold text-[#0D2444]">
                        Delivery Mode
                      </span>
                      <div className="mt-2 grid grid-cols-2 gap-2.5">
                        {(
                          ['On-Campus Mobile Equipment', 'Bhilai Facility'] as const
                        ).map((mode) => (
                          <label
                            key={mode}
                            className={`flex items-center gap-2 px-3 py-2.5 border text-xs font-medium cursor-pointer ${
                              trnDeliveryMode === mode
                                ? 'border-[#0D2444] bg-white text-[#0D2444]'
                                : 'border-[#CBD5E1] bg-white/60 text-[#475569]'
                            }`}
                          >
                            <input
                              type="radio"
                              name="trn-delivery-mode"
                              checked={trnDeliveryMode === mode}
                              onChange={() => setTrnDeliveryMode(mode)}
                              className="h-3.5 w-3.5 accent-[#0D2444]"
                            />
                            <span className="truncate">{mode}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Conditional Turnkey Lab Specs Block */}
              {showLabBlock && (
                <div className="p-5 sm:p-6 bg-[#F4F6F9] border border-[#CBD5E1] space-y-5">
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#CBD5E1]">
                    <h3 className="font-display text-base font-bold text-[#0D2444]">
                      Turnkey Lab Setup Consultancy Specifications
                    </h3>
                    <span className="tabular-nums-mono text-[11px] font-bold text-[#0D2444] uppercase">
                      GeM / Institutional Ready
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="lab-type"
                        className="block text-xs font-semibold text-[#0D2444]"
                      >
                        Lab Type
                      </label>
                      <select
                        id="lab-type"
                        value={labType}
                        onChange={(e) => setLabType(e.target.value)}
                        className={inputBase}
                      >
                        <option value="Complete Drone Lab with Repair Tools">
                          Complete Drone Lab with Repair Tools
                        </option>
                        <option value="Complete 3D Printing Lab">Complete 3D Printing Lab</option>
                        <option value="Integrated Drone + 3D Printing Lab">
                          Integrated Drone + 3D Printing Lab
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="lab-space"
                        className="block text-xs font-semibold text-[#0D2444]"
                      >
                        Available Floor Space &amp; Batch Capacity
                      </label>
                      <input
                        id="lab-space"
                        type="text"
                        value={labSpaceCapacity}
                        onChange={(e) => setLabSpaceCapacity(e.target.value)}
                        placeholder="e.g., 800 sq.ft lab room, 30 students per batch"
                        className={inputBase}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="lab-procurement"
                        className="block text-xs font-semibold text-[#0D2444]"
                      >
                        Procurement Route
                      </label>
                      <select
                        id="lab-procurement"
                        value={labProcurement}
                        onChange={(e) => setLabProcurement(e.target.value)}
                        className={inputBase}
                      >
                        <option value="GeM (Government e-Marketplace)">
                          GeM (Government e-Marketplace)
                        </option>
                        <option value="Institutional PO">Institutional PO</option>
                        <option value="Direct Work Order">Direct Work Order</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="lab-timeline"
                        className="block text-xs font-semibold text-[#0D2444]"
                      >
                        Target Commissioning Timeline
                      </label>
                      <input
                        id="lab-timeline"
                        type="text"
                        value={labTimeline}
                        onChange={(e) => setLabTimeline(e.target.value)}
                        placeholder="e.g., Next academic semester / Q2"
                        className={inputBase}
                      />
                    </div>
                  </div>
                </div>
              )}

              <div className="pt-3 flex flex-wrap items-center justify-between gap-4">
                <span className="tabular-nums-mono text-[11px] text-[#475569]">
                  Direct Desk: {COMPANY_CONTACT.email} · {COMPANY_CONTACT.phoneDisplay}
                </span>
                <button
                  type="submit"
                  className="px-6 py-3 text-sm font-semibold text-white bg-[#0D2444] hover:bg-[#091A32] transition-colors cursor-pointer"
                >
                  Compile Training / Lab Dispatch Summary
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Monospace Dispatch Preview Card */}
        {dispatchPreview && (
          <div
            ref={previewRef}
            className="mt-8 bg-white border border-[#0D2444] shadow-sm"
            aria-live="polite"
          >
            <div className="px-6 py-4 bg-[#0D2444] text-white flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="tabular-nums-mono text-[11px] font-bold text-[#FFF4EE] uppercase">
                  Dispatch Ready · {dispatchPreview.referenceId}
                </div>
                <h3 className="font-display text-base sm:text-lg font-bold">
                  Structured Technical Inquiry Preview
                </h3>
              </div>
              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-colors cursor-pointer"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Text'}</span>
              </button>
            </div>

            <div className="p-6">
              <pre className="tabular-nums-mono text-xs leading-relaxed text-[#1E293B] bg-[#F4F6F9] border border-[#CBD5E1] p-4 sm:p-5 overflow-x-auto whitespace-pre-wrap">
                {dispatchPreview.body}
              </pre>

              {dispatchPreview.hasAttachments && (
                <p className="mt-3 text-xs text-[#475569]">
                  Note: Your queued CAD/2D filenames are listed above. Please attach the selected
                  files directly in your Email client or WhatsApp thread when sending.
                </p>
              )}

              <div className="mt-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href={mailtoHref}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs sm:text-sm font-semibold text-white bg-[#CC4E14] hover:bg-[#B0410E] transition-colors whitespace-nowrap"
                >
                  <Mail className="h-4 w-4 shrink-0" />
                  <span>Send via Email ({COMPANY_CONTACT.email})</span>
                </a>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs sm:text-sm font-semibold text-[#0D2444] bg-white hover:bg-[#F4F6F9] border border-[#0D2444] transition-colors whitespace-nowrap"
                >
                  <MessageSquare className="h-4 w-4 shrink-0" />
                  <span>Send via WhatsApp ({COMPANY_CONTACT.phoneDisplay})</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
