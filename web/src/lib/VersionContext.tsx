"use client"

import React, { createContext, useContext, useState, useEffect } from 'react';

export type UiVersion = 'v1' | 'v2' | 'v3';

type VersionContextType = {
  version: UiVersion;
  setVersion: (v: UiVersion) => void;
  nextVersion: () => void;
};

const VersionContext = createContext<VersionContextType | undefined>(undefined);

export function VersionProvider({ children }: { children: React.ReactNode }) {
  const [version, setVersionState] = useState<UiVersion>('v1');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Read from localStorage on mount
    const saved = localStorage.getItem('site_version') as UiVersion | null;
    if (saved && ['v1', 'v2', 'v3'].includes(saved)) {
      setVersionState(saved);
    }
    setMounted(true);
  }, []);

  const setVersion = (v: UiVersion) => {
    setVersionState(v);
    localStorage.setItem('site_version', v);
  };

  const nextVersion = () => {
    const sequence: UiVersion[] = ['v1', 'v2', 'v3'];
    const currentIndex = sequence.indexOf(version);
    const nextIndex = (currentIndex + 1) % sequence.length;
    setVersion(sequence[nextIndex]);
  };

  // Prevent hydration mismatch by rendering nothing until mounted
  if (!mounted) {
    return null;
  }

  return (
    <VersionContext.Provider value={{ version, setVersion, nextVersion }}>
      {children}
    </VersionContext.Provider>
  );
}

export function useVersion() {
  const context = useContext(VersionContext);
  if (context === undefined) {
    throw new Error('useVersion must be used within a VersionProvider');
  }
  return context;
}

