import React, { useState } from 'react';
import { BROTHERS_DATA } from '../data/brothersData';
import { Brother } from '../types/cowboy';
import { westernAudio } from '../services/westernAudio';

interface BrothersGalleryProps {
  onSelectBrotherForPosse?: (brotherName: string) => void;
}

export const BrothersGallery: React.FC<BrothersGalleryProps> = ({ onSelectBrotherForPosse }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeModalBrother, setActiveModalBrother] = useState<Brother | null>(null);

  const categories = [
    { id: 'all', label: 'All 7 Brothers' },
    { id: 'music', label: 'Music & Balladry' },
    { id: 'hunting', label: 'Range & Law' },
    { id: 'rodeo', label: 'Rodeo & Broncs' },
    { id: 'tracking', label: 'Hunting & Tracking' },
    { id: 'smithing', label: 'Forge & Leather' },
    { id: 'saloon', label: 'Saloon & Cards' },
    { id: 'astronomy', label: 'Desert Astronomy' },
  ];

  const filteredBrothers = selectedCategory === 'all'
    ? BROTHERS_DATA
    : BROTHERS_DATA.filter(b => b.lifestyleCategory === selectedCategory);

  const handleDownloadPortrait = (brother: Brother, e: React.MouseEvent) => {
    e.stopPropagation();
    const link = document.createElement('a');
    link.href = brother.image;
    link.download = `${brother.id}-lonewolf-ranch-portrait.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePlayBrotherSound = (brother: Brother, e: React.MouseEvent) => {
    e.stopPropagation();
    if (brother.lifestyleCategory === 'music') {
      westernAudio.triggerSoundEffect('guitar_strum');
    } else if (brother.lifestyleCategory === 'rodeo') {
      westernAudio.triggerSoundEffect('yeehaw');
    } else if (brother.lifestyleCategory === 'hunting' || brother.lifestyleCategory === 'tracking') {
      westernAudio.triggerSoundEffect('rifle');
    } else {
      westernAudio.triggerSoundEffect('spurs');
    }
  };

  return (
    <section id="brothers" className="w-full py-20 bg-[#0f0b08] text-[#f5eedf] border-b border-[#331f13]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="flex items-center justify-center gap-2 text-xs md:text-sm font-medium text-[#d97706] mb-3 tracking-widest uppercase">
            <span>Bloodline of the Arizona Frontier</span>
            <span aria-hidden="true" className="text-[#8c6b4e]">·</span>
            <span>The Lone Wolf Brotherhood</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight western-header text-[#fffaf0] mb-4 [text-wrap:balance]">
            Seven Brothers, Seven Steeds, One Creed
          </h2>
          <p className="text-base md:text-lg text-[#bfad97] font-light leading-relaxed">
            Raised in the rough shadow of the Superstition Mountains, each brother carved his own distinct frontier trade—from soulful midnight guitar picking to taming untamed buckskins.
          </p>
        </div>

        {/* Category Filters (Clean Segmented Tabs) */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-12 scrollbar-none">
          <div className="inline-flex items-center gap-1.5 p-1.5 bg-[#1a110a] border border-[#3b2416] rounded-lg">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 text-xs md:text-sm font-medium rounded transition-all whitespace-nowrap shrink-0 ${
                  selectedCategory === cat.id
                    ? 'bg-[#d97706] text-[#140b05] font-semibold shadow'
                    : 'text-[#c4b5a2] hover:text-[#f5eedf] hover:bg-[#2c1a10]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* 7 Brothers Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredBrothers.map((brother) => (
            <div
              key={brother.id}
              onClick={() => setActiveModalBrother(brother)}
              className="group cursor-pointer bg-[#18110b] border border-[#382417] hover:border-[#d97706] rounded-xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-black/60 flex flex-col justify-between"
            >
              {/* Card Portrait */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#24170f]">
                <img
                  src={brother.image}
                  alt={`${brother.name} with ${brother.horse.name}`}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#18110b] via-transparent to-black/20" />

                {/* Brother Badge (Unboxed text metadata) */}
                <div className="absolute top-3 left-3 bg-[#120a06]/85 backdrop-blur-sm border border-[#4d301c] px-3 py-1 rounded text-xs text-[#d97706] font-medium tracking-wider uppercase">
                  Brother #{brother.number}
                </div>

                {/* Quick Action Overlay */}
                <div className="absolute top-3 right-3 flex items-center gap-1.5 opacity-90 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={(e) => handlePlayBrotherSound(brother, e)}
                    title="Play brother's frontier sound"
                    className="w-8 h-8 rounded-full bg-[#1e130c]/90 border border-[#523320] text-[#f5eedf] hover:text-[#d97706] hover:border-[#d97706] flex items-center justify-center text-xs transition-colors"
                  >
                    ♪
                  </button>
                  <button
                    onClick={(e) => handleDownloadPortrait(brother, e)}
                    title="Download high-res portrait"
                    className="w-8 h-8 rounded-full bg-[#1e130c]/90 border border-[#523320] text-[#f5eedf] hover:text-[#d97706] hover:border-[#d97706] flex items-center justify-center text-xs transition-colors"
                  >
                    ↓
                  </button>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  {/* Name and Moniker */}
                  <div className="mb-3">
                    <h3 className="text-xl font-bold western-header text-[#fffaf0] group-hover:text-[#d97706] transition-colors">
                      {brother.name}
                    </h3>
                    <div className="text-xs italic text-[#d97706] tracking-wide western-script">
                      “{brother.moniker}”
                    </div>
                  </div>

                  {/* Lifestyle & Passion */}
                  <div className="text-xs text-[#a89582] mb-4">
                    <span className="text-[#f5eedf] font-medium">Frontier Lifestyle:</span> {brother.lifestyle}
                  </div>

                  {/* Special Horse Feature Box */}
                  <div className="bg-[#22160e] border border-[#3f2819] rounded-lg p-3.5 mb-4">
                    <div className="flex items-center justify-between text-xs font-semibold text-[#f5eedf] mb-1">
                      <span className="flex items-center gap-1.5 text-[#d97706]">
                        <span>🐎</span>
                        <span>{brother.horse.name}</span>
                      </span>
                      <span className="text-[#998572] font-normal text-[11px]">{brother.horse.breed}</span>
                    </div>
                    <p className="text-xs text-[#c4b5a2] line-clamp-2">
                      {brother.horse.temperament}
                    </p>
                  </div>

                  {/* Campfire Quote */}
                  <blockquote className="text-xs italic text-[#b5a38f] border-l border-[#d97706]/40 pl-3 mb-4 leading-relaxed font-light">
                    {brother.quote}
                  </blockquote>
                </div>

                {/* Footer details */}
                <div className="pt-3 border-t border-[#2e1d12] flex items-center justify-between text-xs text-[#9d8975]">
                  <span>Duty: {brother.role}</span>
                  <span className="text-[#d97706] group-hover:translate-x-1 transition-transform">
                    Explore Lore →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Full Brother Lore & Download Modal */}
      {activeModalBrother && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setActiveModalBrother(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#17100b] border border-[#523320] rounded-2xl p-6 md:p-8 text-[#f5eedf] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setActiveModalBrother(null)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#26170e] text-[#f5eedf] hover:bg-[#3d2417] flex items-center justify-center text-sm font-bold border border-[#4d2f1b] transition-colors"
            >
              ✕
            </button>

            {/* Modal Header */}
            <div className="flex flex-col md:flex-row gap-6 mb-8">
              <div className="w-full md:w-5/12 aspect-[3/4] rounded-xl overflow-hidden bg-[#24170f] relative shrink-0">
                <img
                  src={activeModalBrother.image}
                  alt={activeModalBrother.name}
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                />
                <button
                  onClick={(e) => handleDownloadPortrait(activeModalBrother, e)}
                  className="absolute bottom-3 right-3 px-3 py-1.5 text-xs font-semibold bg-[#d97706] text-[#120a06] rounded shadow hover:bg-amber-400 transition-colors"
                >
                  Download Portrait (HD)
                </button>
              </div>

              <div className="flex-1">
                <div className="text-xs uppercase tracking-widest text-[#d97706] mb-1">
                  Brother #{activeModalBrother.number} of Lone Wolf Ranch
                </div>
                <h3 className="text-2xl md:text-3xl font-bold western-header text-[#fffaf0] mb-1">
                  {activeModalBrother.name}
                </h3>
                <div className="text-sm italic text-[#d97706] mb-4 western-script">
                  “{activeModalBrother.moniker}”
                </div>

                <p className="text-sm text-[#cbbdb0] mb-4 leading-relaxed font-light">
                  {activeModalBrother.backstory}
                </p>

                {/* Brother Stats Grid */}
                <div className="grid grid-cols-2 gap-3 text-xs bg-[#22160e] p-3.5 rounded-lg border border-[#3f2819] mb-4">
                  <div>
                    <span className="text-[#8f7a68] block">Horsemanship:</span>
                    <span className="font-semibold text-[#f5eedf]">{activeModalBrother.stats.riding}/100</span>
                  </div>
                  <div>
                    <span className="text-[#8f7a68] block">Frontier Grit:</span>
                    <span className="font-semibold text-[#f5eedf]">{activeModalBrother.stats.grit}/100</span>
                  </div>
                  <div>
                    <span className="text-[#8f7a68] block">Marksmanship:</span>
                    <span className="font-semibold text-[#f5eedf]">{activeModalBrother.stats.marksmanship}/100</span>
                  </div>
                  <div>
                    <span className="text-[#8f7a68] block">Campfire Charm:</span>
                    <span className="font-semibold text-[#f5eedf]">{activeModalBrother.stats.charms}/100</span>
                  </div>
                </div>

                {onSelectBrotherForPosse && (
                  <button
                    onClick={() => {
                      onSelectBrotherForPosse(activeModalBrother.name);
                      setActiveModalBrother(null);
                    }}
                    className="w-full py-2.5 px-4 text-xs font-semibold bg-[#2e1d13] border border-[#5c371f] hover:border-[#d97706] hover:bg-[#3d2417] text-[#f5eedf] rounded transition-all text-center"
                  >
                    Pick {activeModalBrother.name.split(' ')[0]} as Your Favorite Brother in Posse Club
                  </button>
                )}
              </div>
            </div>

            {/* Special Horse Deep Dive */}
            <div className="mb-6 bg-[#1f150e] border border-[#3e2718] rounded-xl p-5">
              <div className="flex items-center justify-between mb-3 border-b border-[#331f13] pb-2">
                <div className="flex items-center gap-2">
                  <span className="text-xl">🐎</span>
                  <span className="text-base font-bold text-[#f5eedf] western-header">
                    Special Horse: {activeModalBrother.horse.name}
                  </span>
                </div>
                <span className="text-xs text-[#d97706] font-medium">{activeModalBrother.horse.breed}</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-[#c4b5a2] mb-3">
                <div>
                  <strong className="text-[#f5eedf] block mb-0.5">Coat & Markings:</strong>
                  {activeModalBrother.horse.color}
                </div>
                <div>
                  <strong className="text-[#f5eedf] block mb-0.5">Signature Saddle & Tack:</strong>
                  {activeModalBrother.horse.signatureGear}
                </div>
              </div>
              <div className="text-xs text-[#d8c8b4] bg-[#291b12] p-3 rounded border border-[#472c1c]">
                <strong className="text-[#d97706] block mb-1">The Bloodline Bond:</strong>
                {activeModalBrother.horse.specialBond}
              </div>
            </div>

            {/* Style & Wardrobe */}
            <div className="bg-[#1f150e] border border-[#3e2718] rounded-xl p-5 text-xs text-[#c4b5a2]">
              <h4 className="text-sm font-bold text-[#f5eedf] western-header mb-3">
                Frontier Wardrobe & Heirloom Gear
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <strong className="text-[#f5eedf] block mb-0.5">Frontier Hat:</strong>
                  {activeModalBrother.style.hat}
                </div>
                <div>
                  <strong className="text-[#f5eedf] block mb-0.5">Coat / Vest:</strong>
                  {activeModalBrother.style.outerwear}
                </div>
                <div>
                  <strong className="text-[#f5eedf] block mb-0.5">Riding Boots:</strong>
                  {activeModalBrother.style.boots}
                </div>
                <div>
                  <strong className="text-[#f5eedf] block mb-0.5">Signature Heirloom:</strong>
                  {activeModalBrother.style.signatureItem}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
