import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

export type UserProgress = {
  completedLessons: number;
  completedChallenges: number;
  earnedBadges: string[];
  totalXP: number;
  level: number;
  streak: number;
  rankings: {
    globalRank: number | null;
    localRank: number | null;
  };
};

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  joinDate: string;
  progress: UserProgress;
};

type AuthContextType = {
  user: AuthUser | null;
  signup: (name: string, email: string) => void;
  login: (email: string) => boolean;
  logout: () => void;
  updateProgress: (updater: (prev: UserProgress) => UserProgress) => void;
  addLessonCompletion: (xpGained?: number) => void;
  addChallengeWin: (xpGained?: number) => void;
};

const STORAGE_KEY = 'pymacha_auth_user_v1';

const defaultProgress: UserProgress = {
  completedLessons: 0,
  completedChallenges: 0,
  earnedBadges: [],
  totalXP: 0,
  level: 1,
  streak: 0,
  rankings: {
    globalRank: null,
    localRank: null,
  },
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setUser(JSON.parse(raw));
      }
    } catch (_) {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch (_) {
      // ignore
    }
  }, [user]);

  const signup = (name: string, email: string) => {
    const newUser: AuthUser = {
      id: crypto.randomUUID(),
      name,
      email,
      joinDate: new Date().toISOString().slice(0, 10),
      progress: { ...defaultProgress },
    };

    setUser(newUser);
  };

  const login = (email: string) => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return false;
      const saved: AuthUser = JSON.parse(raw);
      if (saved.email.toLowerCase() === email.toLowerCase()) {
        setUser(saved);
        return true;
      }
      return false;
    } catch (_) {
      return false;
    }
  };

  const logout = () => setUser(null);

  const updateProgress = (updater: (prev: UserProgress) => UserProgress) => {
    setUser((prev) => {
      if (!prev) return prev;
      const nextProgress = updater(prev.progress);
      return { ...prev, progress: nextProgress };
    });
  };

  const addLessonCompletion = (xpGained: number = 50) => {
    updateProgress((prev) => {
      const completedLessons = prev.completedLessons + 1;
      const totalXP = prev.totalXP + xpGained;
      const level = Math.max(1, Math.floor(totalXP / 200) + 1);
      const streak = prev.streak + 1;
      return { ...prev, completedLessons, totalXP, level, streak };
    });
  };

  const addChallengeWin = (xpGained: number = 100) => {
    updateProgress((prev) => {
      const completedChallenges = prev.completedChallenges + 1;
      const totalXP = prev.totalXP + xpGained;
      const level = Math.max(1, Math.floor(totalXP / 200) + 1);
      return { ...prev, completedChallenges, totalXP, level };
    });
  };

  const value = useMemo<AuthContextType>(
    () => ({ user, signup, login, logout, updateProgress, addLessonCompletion, addChallengeWin }),
    [user]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};


