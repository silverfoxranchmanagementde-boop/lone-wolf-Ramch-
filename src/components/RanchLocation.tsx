import React, { useState } from 'react';
import { westernAudio } from '../services/westernAudio';

export const RanchLocation: React.FC = () => {
  const [selectedPoint, setSelectedPoint] = useState<string>('cabin');

  const pointsOfInterest = [
    {
      id: 'cabin',
      name: 'The Lone Wolf Cabin & Great Hearth',
      type: 'Headquarters',
      x: '46%',
      y: '48%',
      description: 'The master log cabin built from ponderosa pine logs and Superstition river granite. Where Eleanor and the seven brothers gather by the mesquite fireplace.',
    },
    {
      id: 'corrals',
      name: 'Apache Dust Rodeo Arena & Corrals',
      type: 'Equine Training',
      x: '68%',
      y: '35%',
      description: 'The 200-foot sandy round-pen where Travis Lone-Wolf breaks wild mustangs and practices 60-foot riata trick-roping beneath the Arizona flag.',
    },
    {
      id: 'forge',
      name: 'Colton’s Blacksmith Forge & Anvil',
      type: 'Artisan Armory',
      x: '38%',
      y: '58%',
      description: 'A stone workshop echoing with the clang of the 300-pound Peter Wright anvil. Where custom spurs, branding irons, and hand-tooled saddles are crafted.',
    },
    {
      id: 'stargazer',
      name: 'Beau’s Stargazer Ridge & Telescope Post',
      type: 'Night Observation',
      x: '25%',
      y: '22%',
      description: 'An elevated granite ridge offering an unobstructed 360-degree vista of the Phoenix Sonoran sky, Milky Way constellation arms, and night cattle watch.',
    },
    {
      id: 'gate',
      name: 'The Historic Cedar Timber Ranch Gate',
      type: 'Entrance',
      x: '82%',
      y: '75%',
      description: 'The carved timber portal welcoming weary trail riders into the ranch with the iconic Superstition mountain cliffs towering in the golden hour background.',
    },
  ];

  const currentPoint = pointsOfInterest.find((p) => p.id === selectedPoint) || pointsOfInterest[0];

  return (
    <section id="location" className="w-full py-20 bg-[#0d0906] text-[#f5eedf] border-b border-[#382417]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="flex items-center justify-center gap-2 text-xs md:text-sm font-medium text-[#d97706] mb-3 tracking-widest uppercase">
            <span>Maricopa County · Superstition Foothills</span>
            <span aria-hidden="true" className="text-[#8c6b4e]">·</span>
            <span>33.4484° N, 111.5369° W</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight western-header text-[#fffaf0] mb-4 [text-wrap:balance]">
            Ranch Grounds in Phoenix, Arizona
          </h2>
          <p className="text-base md:text-lg text-[#bfad97] font-light leading-relaxed">
            Spanning twelve-thousand acres of untamed saguaro desert, rocky arroyos, and red sandstone mesas on the eastern frontier of the Greater Phoenix desert valley.
          </p>
        </div>

        {/* 2-Column Layout: Interactive Grounds Map vs Ranch Fact Sheet */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          {/* Interactive Illustrated Grounds Map */}
          <div className="lg:col-span-8 bg-[#160f0a] border border-[#3e2718] rounded-2xl p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs uppercase tracking-widest text-[#d97706] font-semibold">
                Interactive Sonoran Ranch Grounds Map
              </span>
              <span className="text-[11px] font-mono text-[#8f7a68]">
                Elevation: 2,140 ft · Maricopa Range
              </span>
            </div>

            {/* Stylized Illustrated Desert Map Area */}
            <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-gradient-to-br from-[#2a170b] via-[#1a0f07] to-[#120a05] border border-[#4d2f1b] p-4 flex items-center justify-center">
              {/* Background mountain silhouette */}
              <div
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                  backgroundImage: `radial-gradient(#c28243 1px, transparent 1px)`,
                  backgroundSize: '24px 24px',
                }}
              />

              {/* Desert Contours SVG */}
              <svg className="absolute inset-0 w-full h-full opacity-35" viewBox="0 0 800 500" fill="none">
                <path d="M 0 350 Q 200 300 400 380 T 800 320" stroke="#8c532b" strokeWidth="2" strokeDasharray="6 6" />
                <path d="M 100 120 Q 300 180 500 100 T 750 160" stroke="#d97706" strokeWidth="1.5" strokeDasharray="4 4" />
                {/* Saguaro motifs */}
                <text x="70" y="280" fill="#657b4e" fontSize="24">🌵</text>
                <text x="320" y="420" fill="#657b4e" fontSize="20">🌵</text>
                <text x="720" y="240" fill="#657b4e" fontSize="26">🌵</text>
                <text x="180" y="160" fill="#657b4e" fontSize="22">🌵</text>
              </svg>

              {/* Clickable Map Markers */}
              {pointsOfInterest.map((point) => (
                <button
                  key={point.id}
                  onClick={() => {
                    setSelectedPoint(point.id);
                    westernAudio.triggerSoundEffect('spurs');
                  }}
                  style={{ top: point.y, left: point.x }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 p-2 rounded-full border-2 transition-all flex items-center justify-center group ${
                    selectedPoint === point.id
                      ? 'bg-[#d97706] text-[#140b05] border-[#fffaf0] scale-125 z-30 shadow-lg shadow-amber-900/50'
                      : 'bg-[#22140c] text-[#f5eedf] border-[#8c532b] hover:border-[#d97706] z-20'
                  }`}
                  title={point.name}
                >
                  <span className="text-xs font-bold leading-none">
                    {point.id === 'cabin' ? '🏠' : point.id === 'corrals' ? '🐎' : point.id === 'forge' ? '⚒' : point.id === 'stargazer' ? '🔭' : '🚪'}
                  </span>
                  <span className="hidden md:group-hover:inline-block absolute bottom-full mb-2 bg-[#120a06] text-white text-[10px] px-2 py-0.5 rounded border border-[#4d301c] whitespace-nowrap z-40">
                    {point.name}
                  </span>
                </button>
              ))}

              <div className="absolute bottom-4 left-4 bg-[#120a06]/85 backdrop-blur-sm border border-[#442c1b] px-3 py-1.5 rounded text-[11px] text-[#c4b5a2]">
                Tip: Click any marker to inspect landmark lore
              </div>
            </div>

            {/* Selected Landmark Card */}
            <div className="mt-4 bg-[#1f140d] border border-[#3f2819] rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-[#d97706] font-semibold block">
                  {currentPoint.type}
                </span>
                <h4 className="text-base font-bold text-[#f5eedf] western-header">
                  {currentPoint.name}
                </h4>
                <p className="text-xs text-[#b8a692] mt-1 font-light leading-relaxed">
                  {currentPoint.description}
                </p>
              </div>
              <button
                onClick={() => westernAudio.triggerSoundEffect('spurs')}
                className="px-4 py-2 text-xs font-semibold bg-[#2a1a11] hover:bg-[#382317] border border-[#52331f] text-[#d97706] rounded-lg shrink-0 transition-colors"
              >
                Inspect Sector ⟳
              </button>
            </div>
          </div>

          {/* Right Column: Sonoran Climate, Coordinates & Visiting Etiquette */}
          <div className="lg:col-span-4 space-y-6">
            {/* Live Climate / Trail Conditions */}
            <div className="bg-[#160f0a] border border-[#3e2718] rounded-2xl p-6 shadow-xl">
              <span className="text-xs uppercase tracking-widest text-[#d97706] font-semibold block mb-2">
                Sonoran Desert Weather
              </span>
              <h4 className="text-xl font-bold western-header text-[#fffaf0] mb-4">
                Phoenix Desert Station
              </h4>

              <div className="grid grid-cols-2 gap-3 text-xs mb-4">
                <div className="bg-[#1f140d] p-3 rounded-lg border border-[#362114]">
                  <span className="text-[#8f7a68] block">Temperature:</span>
                  <span className="text-lg font-bold text-[#f5eedf] font-mono">74°F</span>
                </div>
                <div className="bg-[#1f140d] p-3 rounded-lg border border-[#362114]">
                  <span className="text-[#8f7a68] block">Humidity:</span>
                  <span className="text-lg font-bold text-[#d97706] font-mono">18%</span>
                </div>
                <div className="bg-[#1f140d] p-3 rounded-lg border border-[#362114]">
                  <span className="text-[#8f7a68] block">Golden Hour Dusk:</span>
                  <span className="text-sm font-bold text-[#f5eedf] font-mono">5:38 PM</span>
                </div>
                <div className="bg-[#1f140d] p-3 rounded-lg border border-[#362114]">
                  <span className="text-[#8f7a68] block">Night Starlight:</span>
                  <span className="text-sm font-bold text-amber-400">Class 2 Dark</span>
                </div>
              </div>

              <p className="text-xs text-[#a89582] leading-relaxed font-light">
                Optimal riding conditions through late spring. Riders are reminded to carry two canteens of spring water per steed when venturing beyond Saguaro Ridge.
              </p>
            </div>

            {/* Frontier Travel & Access */}
            <div className="bg-[#160f0a] border border-[#3e2718] rounded-2xl p-6 shadow-xl text-xs text-[#c4b5a2] space-y-3">
              <span className="text-xs uppercase tracking-widest text-[#d97706] font-semibold block">
                Frontier Trail Access
              </span>
              <div>
                <strong className="text-[#f5eedf] block mb-0.5">Physical Address:</strong>
                Lone Wolf Ranch Trailhead, Route 88 (Apache Trail), Superstition Wilderness Edge, Phoenix, AZ 85119
              </div>
              <div>
                <strong className="text-[#f5eedf] block mb-0.5">Horseback Trail Rides:</strong>
                Guided morning rides led by Wyatt and Travis Lone-Wolf depart daily at 7:00 AM from the cedar gates.
              </div>
              <div className="pt-3 border-t border-[#2e1d12] text-[11px] text-[#8f7a68]">
                Licensed under the Arizona Territorial Livestock & Heritage Preservation Registry.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
