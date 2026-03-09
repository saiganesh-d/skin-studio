"use client"

import React, { createContext, useContext, useState, useEffect } from 'react';

type VersionContextType = {
  version: 'v1' | 'v2';
  setVersion: (v: 'v1' | 'v2') => void;
  toggleVersion: () => void;
};

const VersionContext = createContext<VersionContextType | undefined>(undefined);

export function VersionProvider({ children }: { children: React.ReactNode }) {
  const [version, setVersionState] = useState<'v1' | 'v2'>('v1');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Read from localStorage on mount
    const saved = localStorage.getItem('site_version');
    if (saved === 'v2') {
      setVersionState('v2');
    }
    setMounted(true);
  }, []);

  const setVersion = (v: 'v1' | 'v2') => {
    setVersionState(v);
    localStorage.setItem('site_version', v);
  };

  const toggleVersion = () => {
    setVersion(version === 'v1' ? 'v2' : 'v1');
  };

  // Prevent hydration mismatch by rendering nothing until mounted
  if (!mounted) {
    return null;
  }

  return (
    <VersionContext.Provider value={{ version, setVersion, toggleVersion }}>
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
