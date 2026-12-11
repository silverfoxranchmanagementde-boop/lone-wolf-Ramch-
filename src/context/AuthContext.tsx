import React, { createContext, useContext, useState, useEffect } from 'react';

export interface AIComfortHorse {
  name: string;
  breed: string;
  color: string;
  personality: string;
  comfortMessage: string;
}

export interface UserAccount {
  email: string;
  fullName: string;
  cowboyUsername: string;
  comfortHorse: AIComfortHorse;
  joinDate: string;
}

interface AuthContextType {
  user: UserAccount | null;
  isLoggedIn: boolean;
  signInWithEmail: (email: string, fullName?: string) => void;
  updateCowboyProfile: (cowboyUsername: string, comfortHorse: AIComfortHorse) => void;
  signOut: () => void;
  openAuthModal: () => void;
  closeAuthModal: () => void;
  isAuthModalOpen: boolean;
  needsOnboarding: boolean;
  completeOnboarding: (cowboyUsername: string, comfortHorse: AIComfortHorse) => void;
}

const DEFAULT_COMFORT_HORSE: AIComfortHorse = {
  name: 'Prairie Whisper',
  breed: 'Sonoran Gentle Palomino',
  color: 'Soft Golden Dun with flaxen mane',
  personality: 'Gentle, faithful, walks softly beside you when life feels heavy',
  comfortMessage: '“Take a slow breath, partner. The desert sky is wide enough for all your worries.”',
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY = 'lonewolf_user_session_v1';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserAccount | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [needsOnboarding, setNeedsOnboarding] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        setUser(parsed);
        if (!parsed.cowboyUsername || parsed.cowboyUsername === '') {
          setNeedsOnboarding(true);
        }
      }
    } catch {}
  }, []);

  const saveUserSession = (acc: UserAccount | null) => {
    setUser(acc);
    if (acc) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(acc));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  const signInWithEmail = (email: string, fullName?: string) => {
    const existingName = fullName || email.split('@')[0];
    const newAcc: UserAccount = {
      email: email.trim().toLowerCase(),
      fullName: existingName,
      cowboyUsername: '',
      comfortHorse: DEFAULT_COMFORT_HORSE,
      joinDate: new Date().toISOString().split('T')[0],
    };
    saveUserSession(newAcc);
    setNeedsOnboarding(true);
  };

  const completeOnboarding = (cowboyUsername: string, comfortHorse: AIComfortHorse) => {
    if (!user) return;
    const updated: UserAccount = {
      ...user,
      cowboyUsername: cowboyUsername.trim(),
      comfortHorse,
    };
    saveUserSession(updated);
    setNeedsOnboarding(false);
    setIsAuthModalOpen(false);
  };

  const updateCowboyProfile = (cowboyUsername: string, comfortHorse: AIComfortHorse) => {
    if (!user) return;
    const updated: UserAccount = {
      ...user,
      cowboyUsername: cowboyUsername.trim(),
      comfortHorse,
    };
    saveUserSession(updated);
  };

  const signOut = () => {
    saveUserSession(null);
    setNeedsOnboarding(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn: !!user && !!user.cowboyUsername,
        signInWithEmail,
        updateCowboyProfile,
        signOut,
        openAuthModal: () => setIsAuthModalOpen(true),
        closeAuthModal: () => setIsAuthModalOpen(false),
        isAuthModalOpen,
        needsOnboarding,
        completeOnboarding,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
};
