import React from 'react';
import { useAuth } from '../context/AuthContext';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  isPlayingMusic: boolean;
  onToggleMusic: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  isPlayingMusic,
  onToggleMusic,
}) => {
  const { user, isLoggedIn, openAuthModal, signOut } = useAuth();

  return (
    <header className="sticky top-0 z-50 bg-[#120c08]/95 backdrop-blur-md border-b border-[#3d2719] px-4 md:px-8 py-3 flex items-center justify-between gap-6 transition-colors">
      {/* Zone 1: Single text element wordmark */}
      <a
        href="#hero"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('hero');
        }}
        className="text-lg md:text-xl font-bold tracking-wider text-[#f5eedf] hover:text-[#d97706] transition-colors whitespace-nowrap shrink-0 western-header"
      >
        LONE WOLF RANCH
      </a>

      {/* Zone 2: Concise single-line navigation links */}
      <nav className="hidden xl:flex items-center gap-5 text-xs font-medium text-[#c4b5a2]">
        <button
          onClick={() => onNavigate('brothers')}
          className={`hover:text-[#f5eedf] transition-colors whitespace-nowrap shrink-0 ${
            activeSection === 'brothers' ? 'text-[#d97706] font-semibold' : ''
          }`}
        >
          The 7 Brothers
        </button>
        <button
          onClick={() => onNavigate('matriarch')}
          className={`hover:text-[#f5eedf] transition-colors whitespace-nowrap shrink-0 ${
            activeSection === 'matriarch' ? 'text-[#d97706] font-semibold' : ''
          }`}
        >
          The Mother (Silver Fox)
        </button>
        <button
          onClick={() => onNavigate('cabin')}
          className={`hover:text-[#f5eedf] transition-colors whitespace-nowrap shrink-0 ${
            activeSection === 'cabin' ? 'text-[#d97706] font-semibold' : ''
          }`}
        >
          The Cabin
        </button>
        <button
          onClick={() => onNavigate('horses')}
          className={`hover:text-[#f5eedf] transition-colors whitespace-nowrap shrink-0 ${
            activeSection === 'horses' ? 'text-[#d97706] font-semibold' : ''
          }`}
        >
          Heritage Steeds
        </button>
        <button
          onClick={() => onNavigate('storybook')}
          className={`hover:text-[#f5eedf] transition-colors whitespace-nowrap shrink-0 ${
            activeSection === 'storybook' ? 'text-[#d97706] font-semibold' : ''
          }`}
        >
          Ranch Book (PDF)
        </button>
        <button
          onClick={() => onNavigate('gallery')}
          className={`hover:text-[#f5eedf] transition-colors whitespace-nowrap shrink-0 ${
            activeSection === 'gallery' ? 'text-[#d97706] font-semibold' : ''
          }`}
        >
          Photo Gallery
        </button>
        <button
          onClick={() => onNavigate('location')}
          className={`hover:text-[#f5eedf] transition-colors whitespace-nowrap shrink-0 ${
            activeSection === 'location' ? 'text-[#d97706] font-semibold' : ''
          }`}
        >
          Phoenix Ranch
        </button>
        <button
          onClick={() => onNavigate('ai-maker')}
          className={`hover:text-[#f5eedf] transition-colors whitespace-nowrap shrink-0 ${
            activeSection === 'ai-maker' ? 'text-[#d97706] font-semibold' : ''
          }`}
        >
          Create Cowboy
        </button>
        <button
          onClick={() => onNavigate('campfire-voice')}
          className={`hover:text-[#f5eedf] transition-colors whitespace-nowrap shrink-0 ${
            activeSection === 'campfire-voice' ? 'text-[#d97706] font-semibold' : ''
          }`}
        >
          Campfire Voice
        </button>
      </nav>

      {/* Zone 3: Primary Action & User Session State */}
      <div className="flex items-center gap-2.5 shrink-0">
        <button
          onClick={onToggleMusic}
          title={isPlayingMusic ? 'Pause Western Music' : 'Play Western Lifestyle Music'}
          className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-[#f5eedf] bg-[#22140d] border border-[#442c1b] rounded hover:border-[#d97706] transition-colors whitespace-nowrap shrink-0"
        >
          <span className={`inline-block w-2 h-2 rounded-full ${isPlayingMusic ? 'bg-amber-400 animate-pulse' : 'bg-stone-500'}`} />
          <span>{isPlayingMusic ? 'Music On' : 'Frontier Tunes'}</span>
        </button>

        {isLoggedIn && user ? (
          <div className="flex items-center gap-2">
            <div className="hidden md:flex flex-col text-right">
              <span className="text-xs font-bold text-[#d97706] font-mono leading-none">
                @{user.cowboyUsername}
              </span>
              <span className="text-[10px] text-[#8f7a68] truncate max-w-[120px]">
                🐎 {user.comfortHorse?.name || 'Companion Steed'}
              </span>
            </div>

            <button
              onClick={signOut}
              className="px-2.5 py-1.5 text-xs text-[#a89582] hover:text-[#f5eedf] bg-[#22140d] border border-[#3e2718] rounded transition-colors whitespace-nowrap shrink-0"
              title="Sign out of ranch session"
            >
              Sign Out
            </button>
          </div>
        ) : (
          <button
            onClick={openAuthModal}
            className="px-3 py-1.5 text-xs font-semibold text-[#f5eedf] bg-[#2a1a11] border border-[#523320] hover:border-[#d97706] rounded transition-colors whitespace-nowrap shrink-0"
          >
            Mail Sign-In
          </button>
        )}

        <button
          onClick={() => onNavigate('posse-club')}
          className="px-3.5 py-1.5 text-xs font-semibold text-[#140b05] bg-gradient-to-r from-[#d97706] to-[#b45309] rounded hover:from-[#f59e0b] hover:to-[#d97706] shadow transition-all whitespace-nowrap shrink-0 western-header"
        >
          Join Posse
        </button>
      </div>
    </header>
  );
};
