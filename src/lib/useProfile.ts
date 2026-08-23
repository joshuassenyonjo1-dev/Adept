"use client";

import { useEffect, useState, useCallback } from "react";
import {
  loadProfile,
  saveProfile,
  type ProfileState,
  toggleWant,
  markPlayed,
  setDifficulty,
} from "./storage";
import type { Difficulty } from "./difficulty";

export function useProfile() {
  const [profile, setProfile] = useState<ProfileState>(() => loadProfile());
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setProfile(loadProfile());
    setHydrated(true);
    const sync = () => setProfile(loadProfile());
    window.addEventListener("adept-profile", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("adept-profile", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const set = useCallback((next: ProfileState) => {
    saveProfile(next);
    setProfile(next);
  }, []);

  return {
    profile,
    hydrated,
    setProfile: set,
    toggleWant: (id: string) => setProfile(toggleWant(id)),
    markPlayed: (id: string, score?: number) => setProfile(markPlayed(id, score)),
    setDifficulty: (id: string, d: Difficulty) => setProfile(setDifficulty(id, d)),
  };
}
