import React, { useState } from 'react';
import { westernAudio } from '../services/westernAudio';

export const MatriarchMother: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'chronicle' | 'bloodline' | 'horse' | 'commandments'>('chronicle');

  const handlePlayMatriarchSound = () => {
    westernAudio.triggerSoundEffect('guitar_strum');
  };

  return (
    <section id="matriarch" className="w-full py-20 bg-[#0a0705] text-[#f5eedf] border-b border-[#382417] relative overflow-hidden">
      {/* Decorative ambient background lighting */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-96 h-96 bg-red-900/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header with Elevated Othello-Cowboy Vernacular */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2 text-xs md:text-sm font-medium text-[#d97706] mb-3 tracking-widest uppercase">
            <span>The Queen of the Superstitions</span>
            <span aria-hidden="true" className="text-[#8c6b4e]">·</span>
            <span>Matriarch of the 7 Lone Wolves</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight western-header text-[#fffaf0] mb-4 [text-wrap:balance]">
            Eleanor “The Silver Fox” Lone-Wolf
          </h2>
          <p className="text-base md:text-lg text-[#bfad97] font-light leading-relaxed italic western-script">
            “No mortal storm hath broken upon the Sonoran sand that could shake the iron in her spine.”
          </p>
        </div>

        {/* Masterpiece Showcase: Oil Painting Aesthetic Frame + Grand Dramatic Chronicle */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch mb-14">
          {/* Left: Gilded Oil Painting Heirloom Portrait Frame */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="w-full max-w-md p-4 bg-gradient-to-b from-[#2a1b11] via-[#1a0f08] to-[#120a05] border-4 border-[#8c5a2b] rounded-2xl shadow-2xl relative group">
              {/* Ornate Gold Leaf Filigree Border Effect */}
              <div className="border border-[#d97706]/60 rounded-xl p-3 bg-[#0d0704]">
                <div className="relative aspect-[3/4] w-full rounded-lg overflow-hidden bg-gradient-to-br from-[#26150b] via-[#1c0f08] to-[#120804] border border-[#52331f] flex flex-col justify-end p-6 text-center">
                  {/* Classical Oil Painting Canvas Texture Overlay */}
                  <div
                    className="absolute inset-0 opacity-40 mix-blend-overlay pointer-events-none"
                    style={{
                      backgroundImage: `radial-gradient(#c28243 1px, transparent 1px), radial-gradient(#613b19 1px, #0d0704 1px)`,
                      backgroundSize: '16px 16px',
                    }}
                  />

                  {/* Classical Painted Silhouette & Portrait Artwork */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative w-48 h-48 rounded-full border border-amber-600/30 flex items-center justify-center bg-radial from-amber-900/20 to-transparent">
                      {/* Stylized Classical Western Matriarch Iconography */}
                      <svg
                        viewBox="0 0 200 200"
                        className="w-40 h-40 text-[#e0b57e] opacity-90 drop-shadow-md"
                        fill="currentColor"
                      >
                        <path d="M100 25 C80 25 65 42 65 65 C65 78 72 90 82 98 C55 110 40 135 40 170 L160 170 C160 135 145 110 118 98 C128 90 135 78 135 65 C135 42 120 25 100 25 Z" opacity="0.85" />
                        <path d="M40 75 Q100 30 160 75 Q100 65 40 75 Z" fill="#99582a" />
                        <circle cx="100" cy="58" r="4" fill="#ffffff" />
                        <path d="M96 110 L104 110 L100 135 Z" fill="#d97706" />
                      </svg>
                    </div>
                  </div>

                  {/* Oil Paint Lighting Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d0704] via-[#0d0704]/40 to-transparent z-10" />

                  {/* Portrait Caption & Brass Plaque */}
                  <div className="relative z-20">
                    <span className="text-[11px] font-mono tracking-widest text-[#d97706] uppercase block mb-1">
                      Oil on Stretched Linen · Circa 1898
                    </span>
                    <h3 className="text-xl font-bold western-header text-[#fffaf0] mb-1">
                      Eleanor Lone-Wolf
                    </h3>
                    <p className="text-xs italic text-[#cbbdb0] font-serif mb-3">
                      “Sole Mistress of the Arizona Frontier”
                    </p>

                    <button
                      onClick={handlePlayMatriarchSound}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#2e1d13] border border-[#5c371f] hover:border-[#d97706] text-[#d97706] rounded-full transition-colors mx-auto"
                    >
                      <span>♫</span>
                      <span>Play Mother’s Lullaby</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Brass Nameplate under painting */}
              <div className="mt-3 bg-gradient-to-r from-[#8c5a2b] via-[#d97706] to-[#8c5a2b] p-0.5 rounded shadow">
                <div className="bg-[#1e120a] px-6 py-2 rounded text-center">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#f5eedf] font-mono block">
                    FOUNDING MATRIARCH · LONE WOLF RANCH
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Amplified Othello-Cowboy Literature & Chronicles */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-[#140d08] border border-[#382417] rounded-2xl p-6 md:p-8 shadow-xl">
            <div>
              {/* Literary Category Tabs */}
              <div className="flex items-center gap-2 border-b border-[#2e1c11] pb-4 mb-6 overflow-x-auto scrollbar-none">
                <button
                  onClick={() => setActiveTab('chronicle')}
                  className={`px-4 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 ${
                    activeTab === 'chronicle'
                      ? 'bg-[#d97706] text-[#140b05]'
                      : 'text-[#c4b5a2] hover:text-[#f5eedf]'
                  }`}
                >
                  The Epic Chronicle
                </button>
                <button
                  onClick={() => setActiveTab('bloodline')}
                  className={`px-4 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 ${
                    activeTab === 'bloodline'
                      ? 'bg-[#d97706] text-[#140b05]'
                      : 'text-[#c4b5a2] hover:text-[#f5eedf]'
                  }`}
                >
                  How She Forged The 7 Sons
                </button>
                <button
                  onClick={() => setActiveTab('horse')}
                  className={`px-4 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 ${
                    activeTab === 'horse'
                      ? 'bg-[#d97706] text-[#140b05]'
                      : 'text-[#c4b5a2] hover:text-[#f5eedf]'
                  }`}
                >
                  Her Steed: Silver Ghost
                </button>
                <button
                  onClick={() => setActiveTab('commandments')}
                  className={`px-4 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 ${
                    activeTab === 'commandments'
                      ? 'bg-[#d97706] text-[#140b05]'
                      : 'text-[#c4b5a2] hover:text-[#f5eedf]'
                  }`}
                >
                  Frontier Commandments
                </button>
              </div>

              {/* Tab 1: The Epic Chronicle (High Othello Cowboy Cadence) */}
              {activeTab === 'chronicle' && (
                <div className="space-y-4 text-sm text-[#d8c8b4] font-light leading-relaxed">
                  <div className="text-xs uppercase tracking-widest text-[#d97706] font-semibold">
                    Act I: The Salt River Trial
                  </div>
                  <p className="first-letter:text-4xl first-letter:font-bold first-letter:font-serif first-letter:text-[#d97706] first-letter:mr-2 first-letter:float-left">
                    When the fever took the Old Wrangler upon the banks of the Salt River, seven babes sat weeping in the buckboard wagon, their future as hollow as a picked skull in the July sun. Yet did Eleanor shed no brine for the vultures. Nay, she strapped her father’s engraved Colt Peacemaker across her skirt, took the reins of two unbroken mules, and declared unto the desert silence: <em className="text-[#fffaf0]">‘Thou shalt not swallow mine own.’</em>
                  </p>
                  <p>
                    For four-and-thirty winters, solitary as the North Star over Camelback Mountain, she governed the range. Rustlers feared her silhouette atop the granite ridges more than any federal badge. She was both priestess and fortress—anointed by gunpowder, desert sage, and the fierce mother-love that brooks no cowardice.
                  </p>
                  <blockquote className="border-l-2 border-[#d97706] pl-4 italic text-[#f5eedf] font-serif my-4">
                    “I birthed seven lions, sir; think you I shall suffer them to be ruled by jackals?”
                  </blockquote>
                </div>
              )}

              {/* Tab 2: How She Forged The 7 Sons */}
              {activeTab === 'bloodline' && (
                <div className="space-y-3 text-xs text-[#cbbdb0]">
                  <div className="text-xs uppercase tracking-widest text-[#d97706] font-semibold mb-2">
                    The Seven Seals of Eleanor
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="bg-[#1b120b] p-3 rounded-lg border border-[#382315]">
                      <strong className="text-[#d97706] block mb-0.5">To Wyatt (Eldest):</strong>
                      “She placed the ranch ledger and the heavy Winchester in his hands: <em className="italic">‘Rule with truth, Wyatt, or do not rule at all.’</em>”
                    </div>
                    <div className="bg-[#1b120b] p-3 rounded-lg border border-[#382315]">
                      <strong className="text-[#d97706] block mb-0.5">To Jesse (Musician):</strong>
                      “She gave him her grandmother’s mahogany guitar: <em className="italic">‘A weary heart without a song is a desert without water.’</em>”
                    </div>
                    <div className="bg-[#1b120b] p-3 rounded-lg border border-[#382315]">
                      <strong className="text-[#d97706] block mb-0.5">To Travis (Bronco):</strong>
                      “She stood beside the roundpen rails: <em className="italic">‘Conquer thyself first, lad; the mustang will follow.’</em>”
                    </div>
                    <div className="bg-[#1b120b] p-3 rounded-lg border border-[#382315]">
                      <strong className="text-[#d97706] block mb-0.5">To Dallas (Tracker):</strong>
                      “She sent him into the canyon with bow and flint: <em className="italic">‘Listen to the silent rock, Dallas; it hath never lied.’</em>”
                    </div>
                    <div className="bg-[#1b120b] p-3 rounded-lg border border-[#382315]">
                      <strong className="text-[#d97706] block mb-0.5">To Colton (Smith):</strong>
                      “She pumped the coal bellows: <em className="italic">‘Shape iron as you shape your honor—tempered in fire, true to the strike.’</em>”
                    </div>
                    <div className="bg-[#1b120b] p-3 rounded-lg border border-[#382315]">
                      <strong className="text-[#d97706] block mb-0.5">To Levi (Saloon) & Beau (Stars):</strong>
                      “She taught Levi how to spot a rogue by the twitch of an eyelid, and whispered to young Beau the sacred constellations of the Apache sky.”
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 3: Her Steed: Silver Ghost */}
              {activeTab === 'horse' && (
                <div className="space-y-4 text-xs text-[#c4b5a2]">
                  <div className="flex items-center justify-between pb-2 border-b border-[#2e1d12]">
                    <div className="text-sm font-bold text-[#f5eedf] western-header">
                      Silver Ghost · Andalusian Desert Mare
                    </div>
                    <span className="text-[#d97706] font-mono">16.1 hh · Pure Pearl White</span>
                  </div>
                  <p className="leading-relaxed">
                    Silver Ghost was foaled on the high Mexican plains, carrying the aristocratic carriage of Cordoba warhorses mingled with the ferocious endurance of wild Sonoran mustangs. She gallops with no sound upon dry arroyo stones and allows none but Eleanor to touch her velvet muzzle.
                  </p>
                  <div className="bg-[#20150e] p-3 rounded-lg border border-[#3e2718]">
                    <strong className="text-[#d97706] block mb-1">Eleanor’s Custom Side-Saddle:</strong>
                    Hand-carved English oak tree draped in midnight-blue velvet and tooled with Spanish silver bells that chime softly across the desert night.
                  </div>
                </div>
              )}

              {/* Tab 4: Frontier Commandments */}
              {activeTab === 'commandments' && (
                <div className="space-y-2.5 text-xs text-[#d8c8b4]">
                  <div className="text-xs uppercase tracking-widest text-[#d97706] font-semibold mb-2">
                    The Laws of Eleanor Lone-Wolf
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="text-[#d97706] font-bold font-mono">I.</span>
                    <span>No brother shall raise his hand against a brother, lest the desert disown him forever.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="text-[#d97706] font-bold font-mono">II.</span>
                    <span>Feed the traveler who knocks at midnight; but keep your six-gun dry beneath the apron.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="text-[#d97706] font-bold font-mono">III.</span>
                    <span>A horse eats before a man eats; a herd drinks before a cowboy drinks.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="text-[#d97706] font-bold font-mono">IV.</span>
                    <span>Forgive the fool once; but brand the thief upon his memory.</span>
                  </div>
                </div>
              )}
            </div>

            {/* Quote Strip at bottom */}
            <div className="pt-4 border-t border-[#2e1d12] mt-6 flex items-center justify-between text-xs text-[#9d8975]">
              <span className="italic font-serif text-[#d97706]">“The wolf pack fears no winter while the mother guards the den.”</span>
              <span className="font-mono text-[#8f7a68]">Phoenix, AZ Archives</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
