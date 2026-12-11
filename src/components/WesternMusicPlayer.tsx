import React, { useState, useEffect } from 'react';
import { westernAudio } from '../services/westernAudio';

interface WesternMusicPlayerProps {
  onTogglePlay: () => void;
  isPlaying: boolean;
}

export const WesternMusicPlayer: React.FC<WesternMusicPlayerProps> = ({ onTogglePlay, isPlaying }) => {
  const [currentTrackName, setCurrentTrackName] = useState(westernAudio.tracks[0].title);
  const [trackIndex, setTrackIndex] = useState(0);
  const [isCampfire, setIsCampfire] = useState(false);
  const [isWind, setIsWind] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const unsubscribe = westernAudio.subscribe((state) => {
      setCurrentTrackName(state.trackName);
      setTrackIndex(state.currentTrackIndex);
    });
    return unsubscribe;
  }, []);

  const handleNext = () => {
    westernAudio.nextTrack();
  };

  const handlePrev = () => {
    westernAudio.prevTrack();
  };

  const handleToggleCampfire = () => {
    const state = westernAudio.toggleCampfire();
    setIsCampfire(state);
  };

  const handleToggleWind = () => {
    const state = westernAudio.toggleWind();
    setIsWind(state);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    westernAudio.setVolume(val);
  };

  const handleSoundboard = (effect: 'spurs' | 'horse' | 'rifle' | 'yeehaw' | 'guitar_strum') => {
    westernAudio.triggerSoundEffect(effect);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#140c07]/95 backdrop-blur-md border-t border-[#442c1c] text-[#f5eedf] shadow-2xl transition-all">
      {/* Soundboard Bar (Collapsible Drawer) */}
      {isExpanded && (
        <div className="max-w-7xl mx-auto px-6 py-3 border-b border-[#2e1d12] flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2">
            <span className="text-[#d97706] font-semibold uppercase tracking-wider text-[11px]">
              Cowboy Soundboard:
            </span>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => handleSoundboard('horse')}
                className="px-2.5 py-1 bg-[#22140d] border border-[#3e2718] hover:border-[#d97706] rounded text-[#f5eedf] transition-colors"
              >
                🐎 Whinny
              </button>
              <button
                onClick={() => handleSoundboard('yeehaw')}
                className="px-2.5 py-1 bg-[#22140d] border border-[#3e2718] hover:border-[#d97706] rounded text-[#f5eedf] transition-colors"
              >
                🤠 “Yee-Haw!”
              </button>
              <button
                onClick={() => handleSoundboard('spurs')}
                className="px-2.5 py-1 bg-[#22140d] border border-[#3e2718] hover:border-[#d97706] rounded text-[#f5eedf] transition-colors"
              >
                🔔 Jingle Spurs
              </button>
              <button
                onClick={() => handleSoundboard('rifle')}
                className="px-2.5 py-1 bg-[#22140d] border border-[#3e2718] hover:border-[#d97706] rounded text-[#f5eedf] transition-colors"
              >
                🔫 Winchester Cock
              </button>
              <button
                onClick={() => handleSoundboard('guitar_strum')}
                className="px-2.5 py-1 bg-[#22140d] border border-[#3e2718] hover:border-[#d97706] rounded text-[#f5eedf] transition-colors"
              >
                🎸 Acoustic Chords
              </button>
            </div>
          </div>

          {/* Ambient Layer Toggles */}
          <div className="flex items-center gap-2">
            <span className="text-[#a89582] text-[11px]">Atmosphere:</span>
            <button
              onClick={handleToggleCampfire}
              className={`px-2.5 py-1 rounded text-xs transition-colors border ${
                isCampfire
                  ? 'bg-[#d97706] text-[#140b05] border-[#f59e0b]'
                  : 'bg-[#22140d] border-[#3e2718] text-[#c4b5a2]'
              }`}
            >
              🔥 Hearth Fire
            </button>
            <button
              onClick={handleToggleWind}
              className={`px-2.5 py-1 rounded text-xs transition-colors border ${
                isWind
                  ? 'bg-[#d97706] text-[#140b05] border-[#f59e0b]'
                  : 'bg-[#22140d] border-[#3e2718] text-[#c4b5a2]'
              }`}
            >
              💨 Night Wind
            </button>
          </div>
        </div>
      )}

      {/* Main Music Control Strip */}
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between gap-4">
        {/* Track Info & Visualizer */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-lg bg-[#25170f] border border-[#4d301c] flex items-center justify-center shrink-0 text-amber-500 text-lg">
            {isPlaying ? '♬' : '♩'}
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-[#fffaf0] truncate western-header">
                {currentTrackName}
              </span>
              {isPlaying && (
                <span className="hidden sm:inline-flex items-center gap-0.5 h-3">
                  <span className="w-1 h-2 bg-[#d97706] animate-pulse" />
                  <span className="w-1 h-3 bg-amber-400 animate-pulse delay-75" />
                  <span className="w-1 h-1.5 bg-[#d97706] animate-pulse delay-150" />
                </span>
              )}
            </div>
            <div className="text-[11px] text-[#a89582] truncate">
              {westernAudio.tracks[trackIndex]?.style} · {westernAudio.tracks[trackIndex]?.brother}
            </div>
          </div>
        </div>

        {/* Transport Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handlePrev}
            className="w-8 h-8 rounded-full bg-[#20140d] hover:bg-[#321f14] border border-[#3e2718] flex items-center justify-center text-xs transition-colors"
            title="Previous western ballad"
          >
            ◀
          </button>

          <button
            onClick={onTogglePlay}
            className="px-4 py-1.5 rounded-lg font-bold text-xs bg-gradient-to-r from-[#d97706] to-[#b45309] hover:from-[#f59e0b] hover:to-[#d97706] text-[#140b05] shadow transition-all western-header flex items-center gap-1.5"
          >
            <span>{isPlaying ? '❚❚ Pause' : '▶ Play Lifestyle Music'}</span>
          </button>

          <button
            onClick={handleNext}
            className="w-8 h-8 rounded-full bg-[#20140d] hover:bg-[#321f14] border border-[#3e2718] flex items-center justify-center text-xs transition-colors"
            title="Next western ballad"
          >
            ▶
          </button>
        </div>

        {/* Volume & Drawer Toggles */}
        <div className="hidden md:flex items-center gap-4 shrink-0">
          <div className="flex items-center gap-2 text-xs text-[#8f7a68]">
            <span>🔈</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={handleVolumeChange}
              className="w-20 accent-[#d97706] h-1.5 bg-[#25170f] rounded-lg cursor-pointer"
            />
          </div>

          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-xs px-2.5 py-1 rounded border border-[#3e2718] hover:border-[#d97706] text-[#c4b5a2] hover:text-[#f5eedf] transition-colors"
          >
            {isExpanded ? 'Hide Soundboard ▾' : 'Soundboard & Campfire ▴'}
          </button>
        </div>
      </div>
    </div>
  );
};
