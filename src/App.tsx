import React, { useState, useEffect } from 'react';
import { AuthProvider } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BrothersGallery } from './components/BrothersGallery';
import { MatriarchMother } from './components/MatriarchMother';
import { CabinTour } from './components/CabinTour';
import { HorsesHeritage } from './components/HorsesHeritage';
import { StorybookSection } from './components/StorybookSection';
import { DownloadableGallery } from './components/DownloadableGallery';
import { RanchLocation } from './components/RanchLocation';
import { AICowboyMaker } from './components/AICowboyMaker';
import { CampfireVoiceRecorder } from './components/CampfireVoiceRecorder';
import { FanRegistration } from './components/FanRegistration';
import { WesternMusicPlayer } from './components/WesternMusicPlayer';
import { AuthModal } from './components/AuthModal';
import { westernAudio } from './services/westernAudio';

function AppContent() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [possePreselectedBrother, setPossePreselectedBrother] = useState<string | undefined>();

  useEffect(() => {
    const unsubscribe = westernAudio.subscribe((state) => {
      setIsPlayingMusic(state.isPlaying);
    });
    return unsubscribe;
  }, []);

  const handleToggleMusic = () => {
    westernAudio.togglePlay();
  };

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const elem = document.getElementById(sectionId);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectBrotherForPosse = (brotherName: string) => {
    setPossePreselectedBrother(brotherName);
    scrollToSection('posse-club');
  };

  return (
    <div className="min-h-screen bg-[#0d0a07] text-[#f5eedf] flex flex-col selection:bg-[#d97706] selection:text-[#140b05] pb-24">
      {/* Top Bar Navigation */}
      <Navbar
        activeSection={activeSection}
        onNavigate={scrollToSection}
        isPlayingMusic={isPlayingMusic}
        onToggleMusic={handleToggleMusic}
      />

      <main className="flex-1 w-full">
        {/* Hero Section with Phoenix Arizona Ranch Gate */}
        <HeroSection
          onExploreBrothers={() => scrollToSection('brothers')}
          onExploreCabin={() => scrollToSection('cabin')}
          onOpenPosse={() => scrollToSection('posse-club')}
          onPlayMusic={handleToggleMusic}
          isPlayingMusic={isPlayingMusic}
        />

        {/* The 7 Lone Wolf Brothers & Special Horses */}
        <BrothersGallery onSelectBrotherForPosse={handleSelectBrotherForPosse} />

        {/* The Mother: Eleanor "The Silver Fox" (Othello Cowboy Literature & Fine Art Oil Painting) */}
        <MatriarchMother />

        {/* The Lone Wolf Cowboy Cabin & Bunkhouse Experience */}
        <CabinTour />

        {/* Heritage Steeds Collection & Bloodlines */}
        <HorsesHeritage />

        {/* The Chronicles of Lone Wolf Ranch: Downloadable Storybook (PDF) */}
        <StorybookSection />

        {/* Downloadable High-Res Photo Gallery */}
        <DownloadableGallery />

        {/* Phoenix, Arizona Ranch Location & Grounds Map */}
        <RanchLocation />

        {/* AI Cowboy Creator (Gemini 4 Carbon High Thinking) */}
        <AICowboyMaker />

        {/* Campfire Voice Dispatch & Audio Transcription (Gemini 3.5 Transcribe) */}
        <CampfireVoiceRecorder />

        {/* Lone Wolf Posse Fan Registration Club & Live Member Wall */}
        <FanRegistration preselectedBrother={possePreselectedBrother} />
      </main>

      {/* Quiet Western Footer */}
      <footer className="w-full bg-[#0a0705] border-t border-[#26170e] py-12 px-6 md:px-12 text-xs text-[#8f7a68]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-1">
            <span className="font-bold text-[#f5eedf] western-header tracking-wider text-sm">
              LONE WOLF WESTERN RANCH · EST. 1887
            </span>
            <span>
              Route 88, Superstition Mountain Foothills · Phoenix, Arizona 85119
            </span>
          </div>

          <div className="flex items-center gap-6 text-[#bda893]">
            <button onClick={() => scrollToSection('brothers')} className="hover:text-[#f5eedf]">
              The 7 Brothers
            </button>
            <button onClick={() => scrollToSection('cabin')} className="hover:text-[#f5eedf]">
              The Cabin
            </button>
            <button onClick={() => scrollToSection('storybook')} className="hover:text-[#f5eedf]">
              Ranch Book (PDF)
            </button>
            <button onClick={() => scrollToSection('posse-club')} className="hover:text-[#f5eedf]">
              Posse Registry
            </button>
          </div>

          <div className="text-center md:text-right text-[11px] text-[#6b5847]">
            © 1887–2026 Lone Wolf Ranch Management. All Frontier Rights Reserved.
          </div>
        </div>
      </footer>

      {/* Sticky Bottom Western Music & Atmosphere Player */}
      <WesternMusicPlayer
        onTogglePlay={handleToggleMusic}
        isPlaying={isPlayingMusic}
      />

      {/* Sign-In, Cowboy Username & AI Comfort Horse Setup Modal */}
      <AuthModal />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
