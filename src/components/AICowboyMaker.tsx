import React, { useState, useRef } from 'react';
import { GeneratedCowboy } from '../types/cowboy';
import { westernAudio } from '../services/westernAudio';

export const AICowboyMaker: React.FC = () => {
  const [name, setName] = useState('');
  const [archetype, setArchetype] = useState('Frontier Drifter & Scout');
  const [lifestyle, setLifestyle] = useState('Porch Picking, Songwriting & Wild Mustang Gentling');
  const [horseName, setHorseName] = useState('');
  const [horseBreed, setHorseBreed] = useState('Sonoran Dun Mustang');
  const [weaponOrTool, setWeaponOrTool] = useState('Engraved Winchester 1873 & Silver Spurs');
  const [customTrait, setCustomTrait] = useState('Surviving a 3-day sandstorm in the Superstition canyons');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cowboy, setCowboy] = useState<GeneratedCowboy | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const archetypes = [
    'Frontier Drifter & Scout',
    'High-Plains Outlaw with a Heart of Gold',
    'Range Marshal & Frontier Lawman',
    'Campfire Balladeer & Songwriter',
    'Wild Bronc Peeler & Rodeo Star',
    'Desert Blacksmith & Gun Artisan',
    'Saloon Gambler & Cattle Trader',
    'Desert Stargazer & Wilderness Poet',
  ];

  const horseBreeds = [
    'Sonoran Dun Mustang',
    'American Quarter Horse',
    'Spotted Appaloosa Warhorse',
    'Golden Palomino Steed',
    'Thoroughbred Desert Cross',
    'Belgian-Quarter Draft Cross',
    'Spanish Andalusian Mare',
  ];

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch('/api/gemini/create-cowboy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim() || undefined,
          archetype,
          lifestyle,
          horseName: horseName.trim() || undefined,
          horseBreed,
          weaponOrTool,
          customTrait,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to craft cowboy with Gemini.');
      }

      westernAudio.triggerSoundEffect('rifle');
      setCowboy(data.cowboy);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'The Gemini AI telegraph line could not complete the creation.');
    } finally {
      setLoading(false);
    }
  };

  // Download Generated Poster
  const handleDownloadPoster = () => {
    if (!cowboy || !canvasRef.current) return;
    const canvas = canvasRef.current;
    canvas.width = 1000;
    canvas.height = 1400;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Vintage Wanted / Posse Parchment Background
    const bgGrad = ctx.createLinearGradient(0, 0, 1000, 1400);
    bgGrad.addColorStop(0, '#f7f1e1');
    bgGrad.addColorStop(0.5, '#eee1c7');
    bgGrad.addColorStop(1, '#e2cfad');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 1000, 1400);

    // Weathered woodcut borders
    ctx.strokeStyle = '#382215';
    ctx.lineWidth = 16;
    ctx.strokeRect(28, 28, 944, 1344);

    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 3;
    ctx.strokeRect(42, 42, 916, 1316);

    // Header
    ctx.textAlign = 'center';
    ctx.fillStyle = '#22150e';
    ctx.font = 'bold 32px "Cinzel", Georgia, serif';
    ctx.fillText('LONE WOLF WESTERN RANCH', 500, 110);

    ctx.fillStyle = '#8c4e1f';
    ctx.font = 'bold 16px "Cinzel", sans-serif';
    ctx.fillText('OFFICIAL COWBOY COMMISSION · PHOENIX, ARIZONA', 500, 145);

    // Divider
    ctx.strokeStyle = '#8c4e1f';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(150, 170);
    ctx.lineTo(850, 170);
    ctx.stroke();

    // Name & Moniker
    ctx.fillStyle = '#1c100a';
    ctx.font = 'bold 52px "Cinzel", Georgia, serif';
    ctx.fillText(cowboy.name.toUpperCase(), 500, 240);

    ctx.fillStyle = '#d97706';
    ctx.font = 'italic bold 28px "Playfair Display", serif';
    ctx.fillText(`“${cowboy.moniker}”`, 500, 290);

    // Archetype & Lifestyle
    ctx.fillStyle = '#3d2516';
    ctx.font = '18px "Outfit", sans-serif';
    ctx.fillText(`${cowboy.archetype} · ${cowboy.lifestyle}`, 500, 335);

    // Center Image Placeholder / Motif
    ctx.fillStyle = '#1f130b';
    ctx.fillRect(200, 370, 600, 320);
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 2;
    ctx.strokeRect(200, 370, 600, 320);

    ctx.fillStyle = '#f5eedf';
    ctx.font = 'italic 22px "Playfair Display", serif';
    ctx.fillText(`Steed: ${cowboy.horse.name} (${cowboy.horse.breed})`, 500, 480);
    ctx.font = '16px "Outfit", sans-serif';
    ctx.fillStyle = '#d97706';
    ctx.fillText(`Coat: ${cowboy.horse.coatColor} · ${cowboy.horse.temperament}`, 500, 520);
    ctx.fillStyle = '#cbbdb0';
    ctx.font = 'italic 15px "Playfair Display", serif';
    ctx.fillText(`“${cowboy.horse.specialBond}”`, 500, 560);

    // Lore Box
    ctx.textAlign = 'left';
    ctx.fillStyle = '#1c100a';
    ctx.font = 'bold 20px "Cinzel", serif';
    ctx.fillText('FRONTIER RECORD & LEGEND:', 120, 750);

    ctx.fillStyle = '#331f13';
    ctx.font = '17px "Outfit", sans-serif';
    const words = cowboy.legendaryBackstory.split(' ');
    let line = '';
    let y = 785;
    for (const w of words) {
      const testLine = line + w + ' ';
      if (testLine.length > 70) {
        ctx.fillText(line, 120, y);
        line = w + ' ';
        y += 28;
      } else {
        line = testLine;
      }
    }
    ctx.fillText(line, 120, y);

    // Gear & Heirloom Section
    y += 50;
    ctx.fillStyle = '#1c100a';
    ctx.font = 'bold 20px "Cinzel", serif';
    ctx.fillText('SIGNATURE GEAR & ATTIRE:', 120, y);

    y += 32;
    ctx.fillStyle = '#331f13';
    ctx.font = '16px "Outfit", sans-serif';
    ctx.fillText(`Hat: ${cowboy.wardrobeAndGear.hat}`, 120, y);
    y += 26;
    ctx.fillText(`Outerwear: ${cowboy.wardrobeAndGear.coatOrVest}`, 120, y);
    y += 26;
    ctx.fillText(`Boots & Tool: ${cowboy.wardrobeAndGear.boots} · ${cowboy.wardrobeAndGear.signatureTool}`, 120, y);

    // Campfire Quote
    y += 60;
    ctx.textAlign = 'center';
    ctx.fillStyle = '#d97706';
    ctx.font = 'italic bold 22px "Playfair Display", serif';
    ctx.fillText(`“${cowboy.campfireQuote}”`, 500, y);

    // Footer
    y += 50;
    ctx.fillStyle = '#6b472e';
    ctx.font = '14px "Cinzel", sans-serif';
    ctx.fillText(`Allied Brother: ${cowboy.brotherSynergy} · Desert Secret: ${cowboy.desertSurvivalSecret}`, 500, y);

    ctx.fillText('CERTIFIED BY LONE WOLF RANCH · SUPERSTITION MTNS, PHOENIX AZ', 500, 1310);

    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `${cowboy.name.replace(/\s+/g, '-').toLowerCase()}-lone-wolf-poster.png`;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="ai-maker" className="w-full py-20 bg-[#0c0906] text-[#f5eedf] border-b border-[#331f13]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="flex items-center justify-center gap-2 text-xs md:text-sm font-medium text-[#d97706] mb-3 tracking-widest uppercase">
            <span>Powered by Gemini 4 Carbon</span>
            <span aria-hidden="true" className="text-[#8c6b4e]">·</span>
            <span>Thinking Mode (Level: HIGH)</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight western-header text-[#fffaf0] mb-4 [text-wrap:balance]">
            Create Your Own Lone Wolf Cowboy
          </h2>
          <p className="text-base md:text-lg text-[#bfad97] font-light leading-relaxed">
            Harness deep frontier intelligence to forge a legendary custom cowboy or cowgirl with rich backstory, a loyal companion steed, signature heirloom gear, and a downloadable commission poster.
          </p>
        </div>

        {/* 2-Column Interface: Inputs & Controls vs Generated Cowboy Poster */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          {/* Creator Form */}
          <div className="lg:col-span-5 bg-[#17100b] border border-[#3e2718] rounded-2xl p-6 md:p-8 shadow-xl">
            <h3 className="text-xl font-bold western-header text-[#fffaf0] mb-2">
              Cowboy Customizer
            </h3>
            <p className="text-xs text-[#a89582] mb-6">
              Specify your character’s frontier details or leave empty for the AI scribe to invent legendary folklore.
            </p>

            {error && (
              <div className="mb-6 p-3 bg-red-950/60 border border-red-800 rounded-lg text-xs text-red-200">
                {error}
              </div>
            )}

            <form onSubmit={handleGenerate} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-[#f5eedf] uppercase tracking-wider mb-1.5">
                  Cowboy / Cowgirl Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Cole 'Rattlesnake' Tanner"
                  className="w-full bg-[#110a06] border border-[#3e2718] focus:border-[#d97706] rounded-lg px-3.5 py-2.5 text-sm text-[#f5eedf] placeholder-[#6b5543] outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#f5eedf] uppercase tracking-wider mb-1.5">
                  Frontier Archetype
                </label>
                <select
                  value={archetype}
                  onChange={(e) => setArchetype(e.target.value)}
                  className="w-full bg-[#110a06] border border-[#3e2718] focus:border-[#d97706] rounded-lg px-3.5 py-2.5 text-sm text-[#f5eedf] outline-none cursor-pointer"
                >
                  {archetypes.map((a) => (
                    <option key={a} value={a} className="bg-[#1a110a]">
                      {a}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-[#f5eedf] uppercase tracking-wider mb-1.5">
                  Lifestyle Passion & Calling
                </label>
                <input
                  type="text"
                  value={lifestyle}
                  onChange={(e) => setLifestyle(e.target.value)}
                  placeholder="e.g. Fiddle playing, hunting wild elk, high-stakes poker"
                  className="w-full bg-[#110a06] border border-[#3e2718] focus:border-[#d97706] rounded-lg px-3.5 py-2.5 text-sm text-[#f5eedf] placeholder-[#6b5543] outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#f5eedf] uppercase tracking-wider mb-1.5">
                    Horse Name
                  </label>
                  <input
                    type="text"
                    value={horseName}
                    onChange={(e) => setHorseName(e.target.value)}
                    placeholder="e.g. Thunderfoot"
                    className="w-full bg-[#110a06] border border-[#3e2718] focus:border-[#d97706] rounded-lg px-3.5 py-2.5 text-sm text-[#f5eedf] placeholder-[#6b5543] outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#f5eedf] uppercase tracking-wider mb-1.5">
                    Horse Breed
                  </label>
                  <select
                    value={horseBreed}
                    onChange={(e) => setHorseBreed(e.target.value)}
                    className="w-full bg-[#110a06] border border-[#3e2718] focus:border-[#d97706] rounded-lg px-3.5 py-2.5 text-sm text-[#f5eedf] outline-none cursor-pointer"
                  >
                    {horseBreeds.map((hb) => (
                      <option key={hb} value={hb} className="bg-[#1a110a]">
                        {hb}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#f5eedf] uppercase tracking-wider mb-1.5">
                  Signature Tool or Firearm
                </label>
                <input
                  type="text"
                  value={weaponOrTool}
                  onChange={(e) => setWeaponOrTool(e.target.value)}
                  placeholder="e.g. 1873 Winchester .44-40 or Hand-forged spurs"
                  className="w-full bg-[#110a06] border border-[#3e2718] focus:border-[#d97706] rounded-lg px-3.5 py-2.5 text-sm text-[#f5eedf] placeholder-[#6b5543] outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#f5eedf] uppercase tracking-wider mb-1.5">
                  Special Arizona Feat / Trait
                </label>
                <input
                  type="text"
                  value={customTrait}
                  onChange={(e) => setCustomTrait(e.target.value)}
                  placeholder="e.g. Can find water beneath dry arroyo stone"
                  className="w-full bg-[#110a06] border border-[#3e2718] focus:border-[#d97706] rounded-lg px-3.5 py-2.5 text-sm text-[#f5eedf] placeholder-[#6b5543] outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-4 py-3.5 px-6 font-bold text-sm text-[#140b05] bg-gradient-to-r from-[#d97706] to-[#b45309] hover:from-[#f59e0b] hover:to-[#d97706] rounded-lg shadow-lg hover:shadow-amber-900/40 transition-all western-header cursor-pointer"
              >
                {loading ? 'Thinking with Gemini 4 Carbon...' : 'Forge Cowboy Character with AI'}
              </button>
            </form>
          </div>

          {/* Result: Generated Cowboy Showcase */}
          <div className="lg:col-span-7 bg-[#17100b] border border-[#3e2718] rounded-2xl p-6 md:p-8 shadow-xl flex flex-col justify-between">
            {loading ? (
              <div className="flex flex-col items-center justify-center min-h-[460px] text-center p-8">
                <div className="w-16 h-16 rounded-full border-4 border-[#3e2718] border-t-[#d97706] animate-spin mb-6" />
                <h4 className="text-lg font-bold text-[#f5eedf] western-header mb-2">
                  Gemini 4 Carbon Thinking in Progress
                </h4>
                <div className="text-xs text-[#d97706] font-mono mb-4">
                  ThinkingLevel.HIGH · Unbounded Tokens Active
                </div>
                <p className="text-xs text-[#9d8975] max-w-md leading-relaxed">
                  Reasoning over territorial Arizona records, horse pedigrees, Sonoran desert flora, and legendary Lone Wolf campfire lore...
                </p>
              </div>
            ) : cowboy ? (
              <div>
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-[#301d12]">
                  <div>
                    <span className="text-xs uppercase tracking-widest text-[#d97706] font-semibold block">
                      Commissioned for Lone Wolf Ranch
                    </span>
                    <h3 className="text-2xl md:text-3xl font-bold western-header text-[#fffaf0]">
                      {cowboy.name}
                    </h3>
                    <span className="text-sm italic text-[#d97706] western-script">
                      “{cowboy.moniker}”
                    </span>
                  </div>

                  <button
                    onClick={handleDownloadPoster}
                    className="px-4 py-2 text-xs font-semibold bg-[#d97706] text-[#140a04] hover:bg-amber-400 rounded-lg shadow transition-colors flex items-center gap-1.5 shrink-0"
                  >
                    <span>↓</span>
                    <span>Download Poster</span>
                  </button>
                </div>

                {/* Backstory */}
                <div className="bg-[#20150d] p-4 rounded-xl border border-[#3e2718] mb-4 text-xs text-[#cbbdb0] leading-relaxed">
                  <strong className="text-[#d97706] block mb-1 font-semibold uppercase tracking-wider text-[11px]">
                    Frontier Record & Legend:
                  </strong>
                  {cowboy.legendaryBackstory}
                </div>

                {/* Horse and Bond */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <div className="bg-[#20150d] p-4 rounded-xl border border-[#3e2718] text-xs">
                    <strong className="text-[#f5eedf] block mb-1">
                      🐎 Companion Horse: {cowboy.horse.name}
                    </strong>
                    <div className="text-[#d97706] mb-1">{cowboy.horse.breed} · {cowboy.horse.coatColor}</div>
                    <p className="text-[#a89582] text-[11px] leading-relaxed">
                      {cowboy.horse.specialBond}
                    </p>
                  </div>

                  <div className="bg-[#20150d] p-4 rounded-xl border border-[#3e2718] text-xs">
                    <strong className="text-[#f5eedf] block mb-1">
                      🤠 Attire & Signature Gear:
                    </strong>
                    <div className="text-[#c4b5a2] space-y-0.5 text-[11px]">
                      <div>• Hat: {cowboy.wardrobeAndGear.hat}</div>
                      <div>• Coat: {cowboy.wardrobeAndGear.coatOrVest}</div>
                      <div>• Tool: {cowboy.wardrobeAndGear.signatureTool}</div>
                    </div>
                  </div>
                </div>

                {/* Campfire Quote & Synergy */}
                <div className="bg-[#24170f] p-4 rounded-xl border border-[#4d301c] text-xs space-y-2 mb-4">
                  <div className="italic text-[#f5eedf] font-serif">
                    “{cowboy.campfireQuote}”
                  </div>
                  <div className="pt-2 border-t border-[#3b2416] flex justify-between text-[11px] text-[#8f7a68]">
                    <span>Rides Closest With: <strong className="text-[#d97706]">{cowboy.brotherSynergy}</strong></span>
                    <span>Desert Secret: <strong className="text-[#cbbdb0]">{cowboy.desertSurvivalSecret}</strong></span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center min-h-[460px] text-center p-8 text-[#9d8975]">
                <div className="text-4xl mb-4">🤠</div>
                <h4 className="text-base font-bold text-[#f5eedf] western-header mb-2">
                  No Cowboy Created Yet
                </h4>
                <p className="text-xs max-w-sm leading-relaxed">
                  Fill in your preferred frontier traits or leave them default, then click <strong className="text-[#d97706]">Forge Cowboy Character with AI</strong> to let Gemini 4 Carbon build your story.
                </p>
              </div>
            )}

            <canvas ref={canvasRef} className="hidden" />
          </div>
        </div>
      </div>
    </section>
  );
};
