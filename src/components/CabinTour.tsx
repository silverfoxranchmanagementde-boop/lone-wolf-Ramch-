import React, { useState } from 'react';
import { CABIN_ROOMS } from '../data/brothersData';
import { westernAudio } from '../services/westernAudio';

export const CabinTour: React.FC = () => {
  const [viewMode, setViewMode] = useState<'exterior' | 'interior'>('interior');
  const [activeRoomIndex, setActiveRoomIndex] = useState(0);
  const [isFireCrackling, setIsFireCrackling] = useState(false);

  const activeRoom = CABIN_ROOMS[activeRoomIndex];

  const handleToggleFire = () => {
    const newState = westernAudio.toggleCampfire();
    setIsFireCrackling(newState);
  };

  return (
    <section id="cabin" className="w-full py-20 bg-[#0c0906] text-[#f5eedf] border-b border-[#331f13]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="flex items-center justify-center gap-2 text-xs md:text-sm font-medium text-[#d97706] mb-3 tracking-widest uppercase">
            <span>Ranch Headquarters · Phoenix, Arizona</span>
            <span aria-hidden="true" className="text-[#8c6b4e]">·</span>
            <span>Est. 1887</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight western-header text-[#fffaf0] mb-4 [text-wrap:balance]">
            The Lone Wolf Cowboy Cabin
          </h2>
          <p className="text-base md:text-lg text-[#bfad97] font-light leading-relaxed">
            Hewn from ponderosa pine logs and seven tons of Superstition Mountain granite. Here the brothers sleep on cedar bunks, hang their heavy saddles, tune acoustic guitars, and stoke the mesquite hearth fire.
          </p>
        </div>

        {/* View Switcher Controls (Interior vs Exterior) */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="inline-flex p-1 bg-[#1a110a] border border-[#3b2416] rounded-lg">
            <button
              onClick={() => setViewMode('interior')}
              className={`px-5 py-2 text-xs md:text-sm font-medium rounded transition-all ${
                viewMode === 'interior'
                  ? 'bg-[#d97706] text-[#140b05] font-semibold shadow'
                  : 'text-[#c4b5a2] hover:text-[#f5eedf]'
              }`}
            >
              Interior Bunkhouse & Hearth
            </button>
            <button
              onClick={() => setViewMode('exterior')}
              className={`px-5 py-2 text-xs md:text-sm font-medium rounded transition-all ${
                viewMode === 'exterior'
                  ? 'bg-[#d97706] text-[#140b05] font-semibold shadow'
                  : 'text-[#c4b5a2] hover:text-[#f5eedf]'
              }`}
            >
              Exterior Porch & Mountain Sunset
            </button>
          </div>

          <button
            onClick={handleToggleFire}
            className={`px-4 py-2 text-xs font-semibold rounded border transition-colors flex items-center gap-2 ${
              isFireCrackling
                ? 'bg-[#d97706] text-[#140b05] border-[#f59e0b]'
                : 'bg-[#22160e] text-[#d97706] border-[#4a2e1b] hover:border-[#d97706]'
            }`}
          >
            <span>🔥</span>
            <span>{isFireCrackling ? 'Hearth Fire Crackling' : 'Light Hearth Fire'}</span>
          </button>
        </div>

        {/* Hero Cabin Visual Presentation (2-column layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
          {/* Main Visual Display */}
          <div className="lg:col-span-8 relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#1e130c] border border-[#3f2819] shadow-2xl">
            <img
              src={
                viewMode === 'interior'
                  ? '/src/assets/images/cowboy_bunkhouse_interior_1796959732019.jpg'
                  : '/src/assets/images/lone_wolf_cabin_1796959732009.jpg'
              }
              alt={
                viewMode === 'interior'
                  ? 'Interior of Lone Wolf cowboy cabin bunkhouse with stone fireplace and saddles'
                  : 'Rustic exterior of Lone Wolf cowboy cabin in Phoenix Arizona desert at dusk'
              }
              className="w-full h-full object-cover transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

            {/* Inset Label */}
            <div className="absolute bottom-6 left-6 right-6">
              <span className="text-xs uppercase tracking-widest text-[#d97706] font-medium block mb-1">
                {viewMode === 'interior' ? 'Main Gathering Hall' : 'Frontier Porch & Coyote Draw'}
              </span>
              <h3 className="text-2xl md:text-3xl font-bold western-header text-[#fffaf0]">
                {viewMode === 'interior' ? 'The Great Hearth & Bunkhouse' : 'The Porch of the 7 Lone Wolves'}
              </h3>
            </div>
          </div>

          {/* Interactive Room Showcase Sidebar */}
          <div className="lg:col-span-4 flex flex-col justify-between bg-[#160f0a] border border-[#382417] rounded-2xl p-6">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#d97706] mb-4">
                Cabin Room Highlights
              </div>

              {/* Room Tabs */}
              <div className="space-y-2 mb-6">
                {CABIN_ROOMS.map((room, idx) => (
                  <button
                    key={room.id}
                    onClick={() => setActiveRoomIndex(idx)}
                    className={`w-full text-left p-3 rounded-lg border transition-all text-xs ${
                      activeRoomIndex === idx
                        ? 'bg-[#291a10] border-[#d97706] text-[#fffaf0]'
                        : 'bg-[#1b120c] border-[#301d12] text-[#c4b5a2] hover:border-[#4d2f1c]'
                    }`}
                  >
                    <div className="font-semibold text-sm western-header">{room.title}</div>
                    <div className="text-[11px] text-[#917d6a] truncate">{room.subtitle}</div>
                  </button>
                ))}
              </div>

              {/* Active Room Lore */}
              <div className="bg-[#20150d] p-4 rounded-xl border border-[#3d2719]">
                <h4 className="text-sm font-bold text-[#f5eedf] mb-1.5 western-header">
                  {activeRoom.title}
                </h4>
                <p className="text-xs text-[#c4b5a2] leading-relaxed mb-4 font-light">
                  {activeRoom.description}
                </p>

                <div className="space-y-1.5">
                  <span className="text-[11px] text-[#d97706] font-semibold uppercase tracking-wider block">
                    Authentic Relics:
                  </span>
                  <div className="grid grid-cols-1 gap-1 text-xs text-[#a89582]">
                    {activeRoom.featuredItems.map((item, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <span className="text-[#d97706]">✦</span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Quick action in sidebar */}
            <div className="pt-4 border-t border-[#2e1d12] mt-4 flex items-center justify-between text-xs text-[#8f7b68]">
              <span>Handcrafted in Phoenix, AZ</span>
              <button
                onClick={() => westernAudio.triggerSoundEffect('rifle')}
                className="text-[#d97706] hover:underline"
              >
                Inspect Winchester 1873
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
