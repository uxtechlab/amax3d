import { useState } from 'react';
import { ConversionTab, EngagementTrackOption } from './data/amaxData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { InfrastructureSection } from './components/InfrastructureSection';
import { Segment1Section } from './components/Segment1Section';
import { Segment2Section } from './components/Segment2Section';
import { FounderCredibilitySection } from './components/FounderCredibilitySection';
import { ConversionDeskSection } from './components/ConversionDeskSection';
import { Footer } from './components/Footer';

export default function App() {
  const [conversionTab, setConversionTab] = useState<ConversionTab>('rfq');
  const [presetTrack, setPresetTrack] = useState<EngagementTrackOption | undefined>(undefined);

  const handleSelectConversion = (tab: ConversionTab, track?: EngagementTrackOption) => {
    setConversionTab(tab);
    if (track) {
      setPresetTrack(track);
    }
    const target = document.getElementById('conversion');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1E293B]">
      <Navbar onSelectConversion={(tab) => handleSelectConversion(tab)} />

      <main className="flex-1">
        <HeroSection onRequestQuote={(tab) => handleSelectConversion(tab)} />
        <InfrastructureSection />
        <Segment1Section onRequestRfq={(tab) => handleSelectConversion(tab)} />
        <Segment2Section
          onSelectTrainingTrack={(tab, track) => handleSelectConversion(tab, track)}
        />
        <FounderCredibilitySection />
        <ConversionDeskSection
          activeTab={conversionTab}
          onTabChange={setConversionTab}
          presetTrack={presetTrack}
        />
      </main>

      <Footer onSelectConversion={(tab) => handleSelectConversion(tab)} />
    </div>
  );
}
