"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import type { WaitlistEntry, WaitlistEntryType } from "@/types/waitlist";

interface WaitlistContextType {
  entries: WaitlistEntry[];
  addEntry: (
    email: string,
    name?: string,
    type?: WaitlistEntryType
  ) => Promise<boolean>;
  isEmailSignedUp: (email: string) => boolean;
  totalSignups: number;
  getEntryByEmail: (email: string) => WaitlistEntry | undefined;
  getEntriesByType: (type: WaitlistEntryType) => WaitlistEntry[];
}

const WaitlistContext = createContext<WaitlistContextType | undefined>(
  undefined
);

const WAITLIST_STORAGE_KEY = "tootaminuga-waitlist";

export function WaitlistProvider({ children }: { children: React.ReactNode }) {
  const [entries, setEntries] = useState<WaitlistEntry[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(WAITLIST_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        // Convert date strings back to Date objects
        const entriesWithDates = parsed.map((entry: WaitlistEntry) => ({
          ...entry,
          signedUpAt: new Date(entry.signedUpAt),
        }));
        setEntries(entriesWithDates);
      }
    } catch (error) {
      console.error("Failed to load waitlist from localStorage:", error);
    } finally {
      setIsHydrated(true);
    }
  }, []);

  // Save to localStorage whenever entries change
  useEffect(() => {
    if (isHydrated) {
      try {
        localStorage.setItem(WAITLIST_STORAGE_KEY, JSON.stringify(entries));
      } catch (error) {
        console.error("Failed to save waitlist to localStorage:", error);
      }
    }
  }, [entries, isHydrated]);

  const addEntry = useCallback(
    async (
      email: string,
      name?: string,
      type: WaitlistEntryType = "customer"
    ): Promise<boolean> => {
      // Validate email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return false;
      }

      // Check if email already exists
      const normalizedEmail = email.toLowerCase().trim();
      if (
        entries.some((entry) => entry.email.toLowerCase() === normalizedEmail)
      ) {
        return false;
      }

      const newEntry: WaitlistEntry = {
        id: `entry-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        email: normalizedEmail,
        name: name?.trim(),
        type,
        signedUpAt: new Date(),
        notified: false,
      };

      setEntries((prev) => [...prev, newEntry]);
      return true;
    },
    [entries]
  );

  const isEmailSignedUp = useCallback(
    (email: string) => {
      const normalizedEmail = email.toLowerCase().trim();
      return entries.some(
        (entry) => entry.email.toLowerCase() === normalizedEmail
      );
    },
    [entries]
  );

  const getEntryByEmail = useCallback(
    (email: string) => {
      const normalizedEmail = email.toLowerCase().trim();
      return entries.find(
        (entry) => entry.email.toLowerCase() === normalizedEmail
      );
    },
    [entries]
  );

  const getEntriesByType = useCallback(
    (type: WaitlistEntryType) => {
      return entries.filter((entry) => entry.type === type);
    },
    [entries]
  );

  const value: WaitlistContextType = {
    entries,
    addEntry,
    isEmailSignedUp,
    totalSignups: entries.length,
    getEntryByEmail,
    getEntriesByType,
  };

  return (
    <WaitlistContext.Provider value={value}>
      {children}
    </WaitlistContext.Provider>
  );
}

export function useWaitlist() {
  const context = useContext(WaitlistContext);
  if (context === undefined) {
    throw new Error("useWaitlist must be used within a WaitlistProvider");
  }
  return context;
}
