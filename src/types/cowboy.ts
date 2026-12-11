export interface Horse {
  name: string;
  breed: string;
  color: string;
  temperament: string;
  signatureGear: string;
  specialBond: string;
  image?: string;
}

export interface Brother {
  id: string;
  number: number;
  name: string;
  moniker: string;
  role: string;
  lifestyle: string;
  lifestyleCategory: 'music' | 'hunting' | 'rodeo' | 'smithing' | 'saloon' | 'tracking' | 'astronomy';
  horse: Horse;
  quote: string;
  backstory: string;
  style: {
    hat: string;
    outerwear: string;
    boots: string;
    signatureItem: string;
  };
  audioTrackName: string;
  image: string;
  stats: {
    riding: number;
    grit: number;
    marksmanship: number;
    charms: number;
  };
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: 'brothers' | 'horses' | 'cabin' | 'ranch' | 'lifestyle';
  description: string;
  location: string;
  src: string;
  aspectRatio: '16:9' | '4:3' | '3:4';
  dateTaken: string;
}

export interface CabinRoom {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  featuredItems: string[];
  ambientSound: string;
}

export interface PosseMember {
  id: string;
  badgeNumber: string;
  email: string;
  fullName: string;
  alias: string;
  favoriteBrother: string;
  hometown: string;
  role: string;
  personalMotto: string;
  joinDate: string;
}

export interface GeneratedCowboy {
  name: string;
  moniker: string;
  archetype: string;
  lifestyle: string;
  horse: {
    name: string;
    breed: string;
    coatColor: string;
    temperament: string;
    specialBond: string;
  };
  wardrobeAndGear: {
    hat: string;
    coatOrVest: string;
    boots: string;
    signatureTool: string;
  };
  legendaryBackstory: string;
  campfireQuote: string;
  brotherSynergy: string;
  desertSurvivalSecret: string;
}
