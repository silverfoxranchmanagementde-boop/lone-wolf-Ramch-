import React, { useState, useEffect } from 'react';
import { useAuth, AIComfortHorse } from '../context/AuthContext';
import { westernAudio } from '../services/westernAudio';

const COMFORT_HORSE_OPTIONS: AIComfortHorse[] = [
  {
    name: 'Prairie Whisper',
    breed: 'Sonoran Gentle Palomino',
    color: 'Soft Golden Dun with flaxen mane',
    personality: 'Walks softly beside you, soothes anxious thoughts, and keeps a quiet, comforting pace.',
    comfortMessage: '“Take a slow, deep breath, partner. The desert sky is wide enough for all your worries.”',
  },
  {
    name: 'Thunderheart',
    breed: 'Stout Roan Quarter Horse',
    color: 'Red Roan with broad chest and kind dark eyes',
    personality: 'An unshakeable anchor who stands between you and any cold desert winds.',
    comfortMessage: '“I’ve carried heavy loads through harder canyons than this. We’ll get through it together.”',
  },
  {
    name: 'Desert Willow',
    breed: 'Gentle Buckskin Mare',
    color: 'Warm honey-amber with dark points',
    personality: 'Patient and nurturing, nuzzles your shoulder when you need a moment of peace.',
    comfortMessage: '“You don’t have to ride fast to ride proud. Go easy on yourself today.”',
  },
  {
    name: 'Starlight Echo',
    breed: 'Dappled Grey Paint Mare',
    color: 'Frost-silver and white with soft amber eyes',
    personality: 'A quiet guardian of the night watch who brings peace under starry skies.',
    comfortMessage: '“Even in the darkest midnight arroyo, dawn is already on its way.”',
  },
];

export const AuthModal: React.FC = () => {
  const {
    isAuthModalOpen,
    closeAuthModal,
    signInWithEmail,
    needsOnboarding,
    completeOnboarding,
  } = useAuth();

  const [emailInput, setEmailInput] = useState('');
  const [nameInput, setNameInput] = useState('');
  const [cowboyUsername, setCowboyUsername] = useState('');
  const [selectedHorseIndex, setSelectedHorseIndex] = useState(0);
  const [step, setStep] = useState<'email' | 'onboarding'>('email');

  useEffect(() => {
    if (isAuthModalOpen) {
      setStep(needsOnboarding ? 'onboarding' : 'email');
    }
  }, [isAuthModalOpen, needsOnboarding]);

  if (!isAuthModalOpen) return null;

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim()) return;
    signInWithEmail(emailInput, nameInput);
    westernAudio.triggerSoundEffect('spurs');
    setStep('onboarding');
  };

  const handleOnboardingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanUsername = (cowboyUsername.trim() || nameInput.trim() || 'FrontierRider').replace(/^@/, '');
    const chosenHorse = COMFORT_HORSE_OPTIONS[selectedHorseIndex];
    completeOnboarding(cleanUsername, chosenHorse);
    westernAudio.triggerSoundEffect('horse');
    setStep('email');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={closeAuthModal}
    >
      <div
        className="relative w-full max-w-xl bg-[#17100b] border-2 border-[#523320] rounded-2xl p-6 md:p-8 text-[#f5eedf] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={closeAuthModal}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#26170e] text-[#f5eedf] hover:bg-[#3d2417] flex items-center justify-center text-sm font-bold border border-[#4d2f1b] transition-colors"
        >
          ✕
        </button>

        {/* Modal Header */}
        <div className="text-center mb-6">
          <div className="text-xs uppercase tracking-widest text-[#d97706] font-semibold mb-1">
            Lone Wolf Ranch Member Check-Out
          </div>
          <h3 className="text-2xl font-bold western-header text-[#fffaf0]">
            {step === 'email' && !needsOnboarding
              ? 'Sign In to Your Ranch Account'
              : 'Choose Your Cowboy Handle & AI Comfort Horse'}
          </h3>
          <p className="text-xs text-[#a89582] mt-1 font-light">
            {step === 'email' && !needsOnboarding
              ? 'Sign in via email to unlock the complete downloadable ranch chronicle book and your personal trail pass.'
              : 'Step into the camp: Claim your honorary cowboy username and be paired with a dedicated companion steed for peace of mind.'}
          </p>
        </div>

        {/* Step 1: Mail Check-Out / Sign In */}
        {step === 'email' && !needsOnboarding ? (
          <form onSubmit={handleEmailSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#f5eedf] uppercase tracking-wider mb-1.5">
                Full Name (or Frontier Name)
              </label>
              <input
                type="text"
                required
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="e.g. Cole Walker"
                className="w-full bg-[#110a06] border border-[#3e2718] focus:border-[#d97706] rounded-lg px-3.5 py-2.5 text-sm text-[#f5eedf] placeholder-[#6b5543] outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#f5eedf] uppercase tracking-wider mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="e.g. cwalker@arizonafierce.com"
                className="w-full bg-[#110a06] border border-[#3e2718] focus:border-[#d97706] rounded-lg px-3.5 py-2.5 text-sm text-[#f5eedf] placeholder-[#6b5543] outline-none"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3.5 px-6 font-bold text-sm text-[#140b05] bg-gradient-to-r from-[#d97706] to-[#b45309] hover:from-[#f59e0b] hover:to-[#d97706] rounded-lg shadow-lg transition-all western-header cursor-pointer"
              >
                Proceed to Cowboy Username & Steed Setup →
              </button>
            </div>
          </form>
        ) : (
          /* Step 2: Cowboy Username & AI Comfort Horse Pairing */
          <form onSubmit={handleOnboardingSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-[#f5eedf] uppercase tracking-wider mb-1.5">
                Choose Your Cowboy Username
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-2.5 text-[#d97706] font-bold">@</span>
                <input
                  type="text"
                  required
                  value={cowboyUsername}
                  onChange={(e) => setCowboyUsername(e.target.value)}
                  placeholder="SaguaroRider, SilverSpur, PrairieHawk"
                  className="w-full bg-[#110a06] border border-[#3e2718] focus:border-[#d97706] rounded-lg pl-8 pr-3.5 py-2.5 text-sm text-[#f5eedf] placeholder-[#6b5543] outline-none"
                />
              </div>
              <span className="text-[11px] text-[#8f7a68] mt-1 block">
                This handle will appear on your trail dispatches and inside your ranch storybook PDF.
              </span>
            </div>

            {/* AI Comfort Horse Selection */}
            <div>
              <label className="block text-xs font-semibold text-[#f5eedf] uppercase tracking-wider mb-2">
                Select Your AI Comfort Horse
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                {COMFORT_HORSE_OPTIONS.map((horse, idx) => (
                  <button
                    key={horse.name}
                    type="button"
                    onClick={() => setSelectedHorseIndex(idx)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      selectedHorseIndex === idx
                        ? 'bg-[#2a1a10] border-[#d97706] shadow'
                        : 'bg-[#120a06] border-[#382315] hover:border-[#4d2f1c] text-[#c4b5a2]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-base">🐎</span>
                      <span className="text-[10px] text-[#d97706] font-mono">Comfort AI</span>
                    </div>
                    <div className="font-bold text-sm text-[#fffaf0] western-header">
                      {horse.name}
                    </div>
                    <div className="text-[11px] text-[#8f7a68] truncate mb-1">
                      {horse.breed}
                    </div>
                    <div className="text-[10px] text-[#b5a38f] line-clamp-2">
                      {horse.personality}
                    </div>
                  </button>
                ))}
              </div>

              {/* Active Comfort Horse Message */}
              <div className="bg-[#20140d] border border-[#442c1c] rounded-xl p-3.5 text-xs">
                <span className="text-[#d97706] font-semibold block mb-0.5">
                  Comfort Message from {COMFORT_HORSE_OPTIONS[selectedHorseIndex].name}:
                </span>
                <p className="italic text-[#f5eedf] font-serif">
                  {COMFORT_HORSE_OPTIONS[selectedHorseIndex].comfortMessage}
                </p>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3.5 px-6 font-bold text-sm text-[#140b05] bg-gradient-to-r from-[#d97706] to-[#b45309] hover:from-[#f59e0b] hover:to-[#d97706] rounded-lg shadow-lg transition-all western-header cursor-pointer"
              >
                Mount Up & Enter the Ranch →
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
