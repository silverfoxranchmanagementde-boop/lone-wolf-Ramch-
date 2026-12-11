import React from 'react';

interface HeroSectionProps {
  onExploreBrothers: () => void;
  onExploreCabin: () => void;
  onOpenPosse: () => void;
  onPlayMusic: () => void;
  isPlayingMusic: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreBrothers,
  onExploreCabin,
  onOpenPosse,
  onPlayMusic,
  isPlayingMusic,
}) => {
  return (
    <section className="relative w-full bg-[#0d0a07] text-[#f5eedf] overflow-hidden border-b border-[#382316]">
      {/* Hero Visual Container */}
      <div className="relative w-full min-h-[640px] lg:min-h-[720px] flex items-center">
        {/* Background Image with Measured Scrim */}
        <div className="absolute inset-0 z-0">
          <img
            src="/src/assets/images/hero_lone_wolf_ranch_1796959731526.jpg"
            alt="Lone Wolf Western Ranch entrance gate in Phoenix Arizona at golden hour"
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d0a07] via-[#0d0a07]/65 to-[#0d0a07]/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0d0a07]/90 via-[#0d0a07]/50 to-transparent" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-20 lg:py-28 w-full">
          <div className="max-w-2xl">
            {/* Unboxed Metadata (Zero-Pill discipline) */}
            <div className="flex items-center gap-2 text-xs md:text-sm font-medium text-[#d97706] mb-4 tracking-wider uppercase">
              <span>Superstition Mountains Foothills</span>
              <span aria-hidden="true" className="text-[#8c6b4e]">·</span>
              <span>Phoenix, Arizona</span>
              <span aria-hidden="true" className="text-[#8c6b4e]">·</span>
              <span>Est. 1887</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight western-header text-[#fffaf0] mb-6 leading-tight [text-wrap:balance]">
              The 7 Brothers of Lone Wolf Ranch
            </h1>

            {/* Authentic Cowboy Storytelling Prose */}
            <p className="text-base sm:text-lg text-[#d8c8b4] mb-8 leading-relaxed font-light">
              Where the desert dust runs deep in your blood and the sunset sets the saguaro pines ablaze. Meet seven legendary cowboy brothers—each with his own champion horse, unmistakable frontier style, and lifelong passion from campfire balladry to wild bronc riding.
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={onExploreBrothers}
                className="px-6 py-3 text-sm md:text-base font-semibold text-[#140b05] bg-gradient-to-r from-[#d97706] to-[#b45309] rounded hover:from-[#f59e0b] hover:to-[#d97706] transition-all shadow-lg hover:shadow-amber-900/40 whitespace-nowrap shrink-0 western-header"
              >
                Meet The 7 Brothers
              </button>

              <button
                onClick={onExploreCabin}
                className="px-5 py-3 text-sm md:text-base font-medium text-[#f5eedf] bg-[#24170f]/90 border border-[#523320] rounded hover:bg-[#382316] hover:border-[#d97706] transition-all whitespace-nowrap shrink-0"
              >
                Tour The Cabin
              </button>

              <button
                onClick={onPlayMusic}
                className="px-4 py-3 text-sm font-medium text-[#c4b5a2] hover:text-[#f5eedf] flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
              >
                <span className="text-[#d97706]">♫</span>
                <span>{isPlayingMusic ? 'Mute Music' : 'Listen to Acoustic Ballads'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 4-Column Ranch Metrics Strip */}
      <div className="w-full bg-[#160e09] border-t border-[#2e1b10] px-6 py-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="border-r border-[#2a190f] last:border-r-0">
            <span className="block text-2xl md:text-3xl font-bold text-[#f5eedf] western-header tabular-nums">7</span>
            <span className="text-xs uppercase tracking-wider text-[#9d8975]">Cowboy Brothers</span>
          </div>
          <div className="border-r border-[#2a190f] last:border-r-0">
            <span className="block text-2xl md:text-3xl font-bold text-[#d97706] western-header tabular-nums">7</span>
            <span className="text-xs uppercase tracking-wider text-[#9d8975]">Special Horses</span>
          </div>
          <div className="border-r border-[#2a190f] last:border-r-0">
            <span className="block text-2xl md:text-3xl font-bold text-[#f5eedf] western-header tabular-nums">12,500</span>
            <span className="text-xs uppercase tracking-wider text-[#9d8975]">Sonoran Desert Acres</span>
          </div>
          <div>
            <span className="block text-2xl md:text-3xl font-bold text-[#d97706] western-header">The Lone Wolf</span>
            <span className="text-xs uppercase tracking-wider text-[#9d8975]">Historic Cabin & Bunkhouse</span>
          </div>
        </div>
      </div>
    </section>
  );
};
