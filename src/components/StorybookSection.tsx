import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { generateRanchStorybookPdf } from '../services/ranchBookPdf';
import { westernAudio } from '../services/westernAudio';

export const StorybookSection: React.FC = () => {
  const { user, isLoggedIn, openAuthModal } = useAuth();
  const [downloading, setDownloading] = useState(false);
  const [activeChapterIndex, setActiveChapterIndex] = useState(0);

  const chapters = [
    {
      num: 'Chapter I',
      title: 'Eleanor “The Silver Fox” Lone-Wolf',
      subtitle: 'The Matriarch Who Forged Seven Lions',
      excerpt: '“When the fever took the Old Wrangler, seven babes wept in the wagon dust. Yet did Eleanor strap her father’s engraved Colt across her apron and declare unto the Sonoran silence: ‘Thou shalt not swallow mine own.’ For thirty-four winters she ruled the rimrocks, unbending as iron.”',
    },
    {
      num: 'Chapter II',
      title: 'Wyatt Lone-Wolf & Midnight Diablo',
      subtitle: 'The Outlaw King & Range Boss',
      excerpt: '“A man who cannot hold his horse in a Sonoran dust squall has no business holding the reins of his own destiny. Wyatt carved the brand into the red clay with three-thousand head of cattle behind him.”',
    },
    {
      num: 'Chapter III',
      title: 'Jesse Lone-Wolf & Golden Sundown',
      subtitle: 'The Six-String Balladeer & Campfire Soul',
      excerpt: '“The wind through the saguaro pines has a melody older than any hymnbook. Jesse sits upon the cedar porch floorboards by lantern light, picking his 1942 mahogany acoustic until the night calms down.”',
    },
    {
      num: 'Chapter IV',
      title: 'Travis Lone-Wolf & Buckskin Apache Dust',
      subtitle: 'The Bronco Whisperer & Arena Legend',
      excerpt: '“Ain’t a horse that can’t be rode, and ain’t a cowboy that can’t be throwed. Travis spent forty hours in the corral dust talking softly until the wild Cerbat mustang rested his muzzle on his shoulder.”',
    },
    {
      num: 'Chapter V',
      title: 'Dallas, Colton, Levi, & Beau',
      subtitle: 'The Scout, The Anvil Master, The Gambler, & The Stargazer',
      excerpt: '“From Colton’s anvil striking at midnight to Beau’s telescope mapping the Milky Way constellations, the Lone Wolf brothers stand as one shield against the desert night.”',
    },
  ];

  const handleDownloadPdf = () => {
    if (!isLoggedIn) {
      openAuthModal();
      return;
    }

    setDownloading(true);
    westernAudio.triggerSoundEffect('spurs');

    setTimeout(() => {
      try {
        generateRanchStorybookPdf(user);
      } catch (err) {
        console.error('Failed to generate PDF:', err);
      } finally {
        setDownloading(false);
      }
    }, 400);
  };

  return (
    <section id="storybook" className="w-full py-20 bg-[#100a06] text-[#f5eedf] border-b border-[#382417]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="flex items-center justify-center gap-2 text-xs md:text-sm font-medium text-[#d97706] mb-3 tracking-widest uppercase">
            <span>Official Ranch Literary Archive</span>
            <span aria-hidden="true" className="text-[#8c6b4e]">·</span>
            <span>Downloadable Storybook (PDF)</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight western-header text-[#fffaf0] mb-4 [text-wrap:balance]">
            The Chronicles of Lone Wolf Ranch
          </h2>
          <p className="text-base md:text-lg text-[#bfad97] font-light leading-relaxed">
            The complete written saga of Eleanor “The Silver Fox” and her seven sons, bound into an archival edition PDF dedicated in your personal cowboy username and companion steed.
          </p>
        </div>

        {/* Book Presentation Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
          {/* Left: Leather Book Cover Mockup */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center bg-[#170e08] border-2 border-[#472c1c] rounded-2xl p-8 shadow-2xl relative">
            <div className="w-full max-w-sm aspect-[3/4] bg-gradient-to-br from-[#331c10] via-[#24130a] to-[#160a05] border-4 border-[#8c532b] rounded-xl p-6 flex flex-col justify-between text-center shadow-2xl relative overflow-hidden">
              {/* Embossed gold border */}
              <div className="border border-[#d97706]/70 rounded-lg p-4 h-full flex flex-col justify-between bg-black/20">
                <div>
                  <div className="text-[10px] tracking-widest text-[#d97706] font-mono uppercase mb-2">
                    LONE WOLF RANCH · PHOENIX AZ
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold western-header text-[#fffaf0] leading-tight mb-2">
                    THE CHRONICLES OF LONE WOLF RANCH
                  </h3>
                  <div className="text-xs italic text-[#d8c8b4] font-serif">
                    The Seven Brothers, Their Steeds, & The Silver Fox
                  </div>
                </div>

                {/* Center Seal */}
                <div className="w-16 h-16 rounded-full border-2 border-[#d97706] bg-[#5c2410] text-[#fffaf0] mx-auto flex items-center justify-center font-bold text-xs shadow-lg">
                  LONE<br />WOLF
                </div>

                <div>
                  {isLoggedIn && user ? (
                    <div className="text-[11px] text-[#d97706] font-mono border-t border-[#4d2f1b] pt-2">
                      Inscribed to @{user.cowboyUsername}
                      <br />
                      <span className="text-[#a89582] text-[10px]">
                        With Comfort Steed: {user.comfortHorse.name}
                      </span>
                    </div>
                  ) : (
                    <div className="text-[10px] text-[#917d6b] uppercase tracking-wider border-t border-[#3d2415] pt-2">
                      Territorial Archive Edition · Est. 1887
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Quick Action Button under book */}
            <div className="w-full max-w-sm mt-6">
              <button
                onClick={handleDownloadPdf}
                disabled={downloading}
                className="w-full py-3.5 px-6 font-bold text-xs md:text-sm text-[#140b05] bg-gradient-to-r from-[#d97706] to-[#b45309] hover:from-[#f59e0b] hover:to-[#d97706] rounded-lg shadow-lg hover:shadow-amber-900/40 transition-all flex items-center justify-center gap-2 western-header cursor-pointer"
              >
                <span>📥</span>
                <span>
                  {downloading
                    ? 'Inscribing & Generating PDF...'
                    : isLoggedIn
                    ? 'Download Storybook (PDF)'
                    : 'Sign In via Email to Download PDF'}
                </span>
              </button>
            </div>
          </div>

          {/* Right: Chapter Excerpts & Reader Showcase */}
          <div className="lg:col-span-7 bg-[#17100b] border border-[#3e2718] rounded-2xl p-6 md:p-8 shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#301d12]">
                <span className="text-xs uppercase tracking-widest text-[#d97706] font-semibold">
                  Inside the 10-Chapter Book
                </span>
                <span className="text-[11px] text-[#8f7a68] font-mono">
                  Full Literary Edition
                </span>
              </div>

              {/* Chapter navigation tabs */}
              <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 scrollbar-none">
                {chapters.map((ch, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveChapterIndex(idx)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-all whitespace-nowrap shrink-0 ${
                      activeChapterIndex === idx
                        ? 'bg-[#d97706] text-[#140b05] font-semibold border-[#f59e0b]'
                        : 'bg-[#20150d] text-[#c4b5a2] border-[#382315] hover:border-[#4d2f1b]'
                    }`}
                  >
                    {ch.num}
                  </button>
                ))}
              </div>

              {/* Active Chapter Reading Box */}
              <div className="bg-[#20150e] border border-[#3e2718] rounded-xl p-5 mb-6">
                <span className="text-[10px] uppercase font-mono tracking-widest text-[#d97706] block mb-1">
                  {chapters[activeChapterIndex].num} · Excerpt
                </span>
                <h4 className="text-xl font-bold western-header text-[#fffaf0] mb-1">
                  {chapters[activeChapterIndex].title}
                </h4>
                <div className="text-xs italic text-[#d97706] mb-3 western-script">
                  {chapters[activeChapterIndex].subtitle}
                </div>
                <p className="text-xs md:text-sm text-[#cbbdb0] font-serif leading-relaxed italic bg-[#150d08] p-4 rounded-lg border border-[#2e1d12]">
                  {chapters[activeChapterIndex].excerpt}
                </p>
              </div>

              {/* User AI Comfort Horse Companion Box */}
              {isLoggedIn && user?.comfortHorse && (
                <div className="bg-[#24170f] border border-[#4d301c] rounded-xl p-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🐎</span>
                    <div>
                      <div className="text-xs font-bold text-[#f5eedf] western-header">
                        Your AI Comfort Horse: {user.comfortHorse.name}
                      </div>
                      <div className="text-[11px] text-[#d97706]">
                        {user.comfortHorse.breed} · Comfort Guide
                      </div>
                      <div className="text-[11px] text-[#a89582] italic font-serif mt-0.5">
                        {user.comfortHorse.comfortMessage}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs text-[#8f7a68] font-mono shrink-0">
                    Active in PDF ✓
                  </span>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-[#2e1d12] mt-6 flex items-center justify-between text-xs text-[#8f7a68]">
              <span>Official Release: Phoenix, Arizona (Est. 1887)</span>
              <button
                onClick={() => westernAudio.triggerSoundEffect('spurs')}
                className="text-[#d97706] hover:underline"
              >
                Inspect Archival Seals ⟳
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
