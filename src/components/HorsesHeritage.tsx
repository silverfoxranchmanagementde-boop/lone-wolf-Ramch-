import React, { useState } from 'react';
import { BROTHERS_DATA } from '../data/brothersData';
import { westernAudio } from '../services/westernAudio';

interface HorseHeritageItem {
  id: string;
  name: string;
  rider: string;
  breed: string;
  bloodline: string;
  color: string;
  heightHands: string;
  specialty: string;
  temperament: string;
  stats: {
    speed: number;
    stamina: number;
    desertGrit: number;
    loyalty: number;
  };
  pedigreeStory: string;
  signatureTack: string;
}

export const HORSES_HERITAGE: HorseHeritageItem[] = [
  {
    id: 'horse-diablo',
    name: 'Diablo',
    rider: 'Wyatt Lone-Wolf',
    breed: 'Foundation American Quarter Horse',
    bloodline: 'Direct descendant of Old Sorrel & Peter McCue ranch sire lines',
    color: 'Coal-black with deep pitch gloss',
    heightHands: '16.2 hh',
    specialty: 'Cattle Cutting & Arroyos Sprinting',
    temperament: 'Steely, fearless against rattlesnakes and river surges',
    stats: { speed: 96, stamina: 99, desertGrit: 98, loyalty: 100 },
    pedigreeStory: 'Foaled during a thunderstorm over the Superstitions, Diablo can turn on a dime at a full gallop without skidding an inch of desert sand. Wyatt rode him through three hundred miles of unbroken Sonoran badlands to deliver the ranch’s first steer contract.',
    signatureTack: '1880s Hand-carved Mexican floral saddle with solid sterling silver conchos and rawhide braided reins.',
  },
  {
    id: 'horse-sundown',
    name: 'Sundown',
    rider: 'Jesse Lone-Wolf',
    breed: 'Golden Palomino Mare',
    bloodline: 'Royal Spanish Andalusian crossed with Western cow-pony stock',
    color: 'Radiant golden cream with spun-flaxen mane',
    heightHands: '15.1 hh',
    specialty: 'Long Distance Trail & Porch Cadence',
    temperament: 'Gentle soul, walks in rhythm to acoustic guitar picking',
    stats: { speed: 88, stamina: 94, desertGrit: 90, loyalty: 99 },
    pedigreeStory: 'Carries the blood of royal Spanish Andalusian stock crossed with gentle Western cow-pony blood. Sundown grazes right up against the cabin porch floorboards whenever Jesse tunes up his 1942 mahogany guitar.',
    signatureTack: 'Tan harness leather saddle stamped with wild desert agave blossoms and an integrated saddle guitar scabbard.',
  },
  {
    id: 'horse-apache-dust',
    name: 'Apache Dust',
    rider: 'Travis Lone-Wolf',
    breed: 'Arizona Buckskin Mustang',
    bloodline: 'Cerbat Mountain Wild Herd, Spanish Barb feral ancestry',
    color: 'Smoky dun with primitive dorsal stripe and leg bars',
    heightHands: '15.0 hh',
    specialty: 'Rodeo Bronc Power & Arena Trick Roping',
    temperament: 'Fierce warrior spirit, untamable to all except Travis',
    stats: { speed: 98, stamina: 97, desertGrit: 100, loyalty: 95 },
    pedigreeStory: 'Rounded up from the rocky crags above Apache Junction. He bucked twelve seasoned rodeo hands over the corral fence before Travis spent two sleepless nights in the dust talking him into a partnership of equals.',
    signatureTack: 'Custom rodeo rigging with Arizona state flag breast-collar and heavy-duty rawhide riata holder.',
  },
  {
    id: 'horse-ghost-wind',
    name: 'Ghost Wind',
    rider: 'Dallas Lone-Wolf',
    breed: 'Silver-Dappled Grey Appaloosa',
    bloodline: 'Ancient Nez Perce spotted warhorse strain',
    color: 'Mottled silver-white with frost speckles across flank',
    heightHands: '15.3 hh',
    specialty: 'Silent Mountain Tracking & Granite Navigation',
    temperament: 'Dead quiet, never nicks a rock or snaps a twig',
    stats: { speed: 90, stamina: 98, desertGrit: 99, loyalty: 96 },
    pedigreeStory: 'Bred for high mountain stamina and uncanny night senses. Ghost Wind can smell a desert cougar or bighorn sheep over a mile downwind in the Superstition canyons.',
    signatureTack: 'Shearling-padded pack-and-scabbard saddle with silent rawhide latigos and bow quiver mount.',
  },
  {
    id: 'horse-copperhead',
    name: 'Copperhead',
    rider: 'Colton Lone-Wolf',
    breed: 'Belgian Draft-Quarter Cross',
    bloodline: 'Heavy farm horse muscle crossed with ranch agility',
    color: 'Rich burnished copper-sorrel with broad blaze',
    heightHands: '16.3 hh',
    specialty: 'Heavy Timber Hauling & Anvil Transport',
    temperament: 'Rock solid, unflinching beside hot forge sparks and hammer strikes',
    stats: { speed: 82, stamina: 100, desertGrit: 99, loyalty: 98 },
    pedigreeStory: 'Possesses the sheer horsepower to haul 3,000-pound logs down mountain trails. He personally dragged the two-ton granite mantle stone that anchors the Lone Wolf fireplace.',
    signatureTack: 'Heavy hand-stitched harness with copper-inlaid buckles forged right in Colton’s ranch armory.',
  },
  {
    id: 'horse-blackjack',
    name: 'Blackjack',
    rider: 'Levi Lone-Wolf',
    breed: 'Kentucky Thoroughbred Desert Cross',
    bloodline: 'Descendant of 19th-century distance racing champions',
    color: 'Jet black with a diamond-shaped white star on forehead',
    heightHands: '16.0 hh',
    specialty: 'Breakneck Straightaway Speed & Carriage Grace',
    temperament: 'High-strung, alert, steps with effortless aristocratic swagger',
    stats: { speed: 100, stamina: 92, desertGrit: 89, loyalty: 92 },
    pedigreeStory: 'Won by Levi in an all-night poker duel in Prescott. When the dust settled and four kings beat four jacks, Levi rode out of town before sunrise on the fastest horse in Yavapai County.',
    signatureTack: 'Custom black English-Western crossover saddle adorned with solid silver card-suit conchos.',
  },
  {
    id: 'horse-starlight',
    name: 'Starlight',
    rider: 'Beau Lone-Wolf',
    breed: 'Fleabitten Paint Mare',
    bloodline: 'Wild Comanche spotted trail-stock & Spanish Mustang',
    color: 'Porcelain white with chestnut constellation flecks & amber eyes',
    heightHands: '14.3 hh',
    specialty: 'Night Cattle Patrol & Full-Moon Desert Navigation',
    temperament: 'Fearless in midnight pitch, soothed by Beau’s sung poetry',
    stats: { speed: 89, stamina: 95, desertGrit: 93, loyalty: 100 },
    pedigreeStory: 'Raised on the open range under the starry Arizona skies. Starlight’s eyes adjust to the darkness like an owl, allowing Beau to steer the cattle away from steep canyon drop-offs in the dead of night.',
    signatureTack: 'Native wool Navajo saddle blanket in cochineal red and indigo with brass-mounted pommel.',
  },
];

export const HorsesHeritage: React.FC = () => {
  const [selectedHorse, setSelectedHorse] = useState<HorseHeritageItem>(HORSES_HERITAGE[0]);

  const handlePlayHorseSound = () => {
    westernAudio.triggerSoundEffect('horse');
  };

  return (
    <section id="horses" className="w-full py-20 bg-[#120d09] text-[#f5eedf] border-b border-[#382417]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="flex items-center justify-center gap-2 text-xs md:text-sm font-medium text-[#d97706] mb-3 tracking-widest uppercase">
            <span>Ranch Heritage Bloodlines</span>
            <span aria-hidden="true" className="text-[#8c6b4e]">·</span>
            <span>The 7 Steeds of Phoenix, AZ</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight western-header text-[#fffaf0] mb-4 [text-wrap:balance]">
            Heritage Horses of Lone Wolf Ranch
          </h2>
          <p className="text-base md:text-lg text-[#bfad97] font-light leading-relaxed">
            From thunderous midnight Quarter Horses to wild Cerbat Mustangs, every brother’s steed was chosen and gentled for the unforgiving Sonoran desert.
          </p>
        </div>

        {/* Interactive Horse Selector Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 mb-10">
          {HORSES_HERITAGE.map((horse) => (
            <button
              key={horse.id}
              onClick={() => setSelectedHorse(horse)}
              className={`p-3 rounded-xl border text-left transition-all ${
                selectedHorse.id === horse.id
                  ? 'bg-[#2a1a10] border-[#d97706] shadow-lg shadow-amber-950/30'
                  : 'bg-[#18110b] border-[#382417] hover:border-[#5a3a24] text-[#c4b5a2]'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-lg">🐎</span>
                <span className="text-[10px] text-[#8f7a68] uppercase font-mono">{horse.heightHands}</span>
              </div>
              <div className="text-sm font-bold western-header text-[#fffaf0] truncate">
                {horse.name}
              </div>
              <div className="text-[11px] text-[#d97706] truncate">
                {horse.rider.split(' ')[0]}’s Steed
              </div>
            </button>
          ))}
        </div>

        {/* Selected Horse Detailed Heritage Card */}
        <div className="bg-[#18110b] border border-[#3e2718] rounded-2xl p-6 md:p-10 shadow-2xl">
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            {/* Left Column: Essential Horse Identity */}
            <div className="w-full lg:w-5/12 bg-[#20150e] border border-[#442c1c] rounded-xl p-6">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#382315]">
                <div>
                  <span className="text-xs uppercase tracking-widest text-[#d97706] font-medium block">
                    Heritage Champion
                  </span>
                  <h3 className="text-3xl font-bold western-header text-[#fffaf0]">
                    {selectedHorse.name}
                  </h3>
                </div>
                <button
                  onClick={handlePlayHorseSound}
                  className="px-3 py-1.5 text-xs font-semibold bg-[#2e1d13] border border-[#5c371f] hover:border-[#d97706] text-[#d97706] rounded-lg transition-colors flex items-center gap-1.5"
                  title="Hear horse whinny"
                >
                  <span>🔊</span>
                  <span>Whinny</span>
                </button>
              </div>

              <div className="space-y-3 text-xs text-[#c4b5a2] mb-6">
                <div>
                  <strong className="text-[#f5eedf] block">Rider & Partner:</strong>
                  {selectedHorse.rider}
                </div>
                <div>
                  <strong className="text-[#f5eedf] block">Breed & Ancestry:</strong>
                  {selectedHorse.breed}
                </div>
                <div>
                  <strong className="text-[#f5eedf] block">Bloodline Heritage:</strong>
                  <span className="italic text-[#d97706]">{selectedHorse.bloodline}</span>
                </div>
                <div>
                  <strong className="text-[#f5eedf] block">Coat & Markings:</strong>
                  {selectedHorse.color}
                </div>
                <div>
                  <strong className="text-[#f5eedf] block">Height:</strong>
                  {selectedHorse.heightHands}
                </div>
                <div>
                  <strong className="text-[#f5eedf] block">Temperament:</strong>
                  {selectedHorse.temperament}
                </div>
              </div>

              {/* Horse Attribute Stat Bars */}
              <div className="space-y-2.5 pt-4 border-t border-[#382315] text-xs">
                <div>
                  <div className="flex justify-between text-[#8f7a68] mb-1">
                    <span>Desert Speed</span>
                    <span className="text-[#f5eedf] font-mono">{selectedHorse.stats.speed}/100</span>
                  </div>
                  <div className="w-full h-1.5 bg-[#120a06] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-amber-600 to-amber-400 rounded-full"
                      style={{ width: `${selectedHorse.stats.speed}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[#8f7a68] mb-1">
                    <span>Trail Stamina</span>
                    <span className="text-[#f5eedf] font-mono">{selectedHorse.stats.stamina}/100</span>
                  </div>
                  <div className="w-full h-1.5 bg-[#120a06] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-amber-600 to-amber-400 rounded-full"
                      style={{ width: `${selectedHorse.stats.stamina}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[#8f7a68] mb-1">
                    <span>Sonoran Desert Grit</span>
                    <span className="text-[#f5eedf] font-mono">{selectedHorse.stats.desertGrit}/100</span>
                  </div>
                  <div className="w-full h-1.5 bg-[#120a06] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-amber-600 to-amber-400 rounded-full"
                      style={{ width: `${selectedHorse.stats.desertGrit}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[#8f7a68] mb-1">
                    <span>Brother Loyalty</span>
                    <span className="text-[#f5eedf] font-mono">{selectedHorse.stats.loyalty}/100</span>
                  </div>
                  <div className="w-full h-1.5 bg-[#120a06] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-amber-600 to-amber-400 rounded-full"
                      style={{ width: `${selectedHorse.stats.loyalty}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Lore & Saddlecraft */}
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <div className="text-xs uppercase tracking-widest text-[#d97706] mb-2 font-medium">
                  Frontier Legend & Bloodline Tale
                </div>
                <h4 className="text-2xl font-bold western-header text-[#fffaf0] mb-4">
                  How {selectedHorse.name} Earned The Lone Wolf Brand
                </h4>
                <p className="text-sm md:text-base text-[#cbbdb0] font-light leading-relaxed mb-6">
                  {selectedHorse.pedigreeStory}
                </p>

                {/* Handcrafted Saddle & Tack Info */}
                <div className="bg-[#20150e] border border-[#3e2718] rounded-xl p-5 mb-6">
                  <div className="flex items-center gap-2 mb-2 text-sm font-bold text-[#f5eedf] western-header">
                    <span>🪵</span>
                    <span>Hand-Tooled Saddle & Tack Craft</span>
                  </div>
                  <p className="text-xs text-[#b8a692] leading-relaxed">
                    {selectedHorse.signatureTack}
                  </p>
                </div>

                {/* Horse Care on Sonoran Desert Ranch */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[#a3907e]">
                  <div className="bg-[#150e09] p-3.5 rounded-lg border border-[#301d12]">
                    <strong className="text-[#f5eedf] block mb-1">Desert Grazing Regimen:</strong>
                    Mesquite bean pods, Arizona alfalfa, and mineral salts from the Salt River valley.
                  </div>
                  <div className="bg-[#150e09] p-3.5 rounded-lg border border-[#301d12]">
                    <strong className="text-[#f5eedf] block mb-1">Ranch Duty:</strong>
                    {selectedHorse.specialty}
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-[#2e1d12] mt-6 flex items-center justify-between text-xs text-[#8f7a68]">
                <span>Registered in the Lone Wolf Ranch Stud Book (Phoenix, AZ)</span>
                <button
                  onClick={() => westernAudio.triggerSoundEffect('spurs')}
                  className="text-[#d97706] hover:underline"
                >
                  Jingle Riding Spurs ⟳
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
