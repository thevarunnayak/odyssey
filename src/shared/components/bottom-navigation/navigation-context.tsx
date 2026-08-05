import React, { createContext, useContext, useState } from 'react';

interface NavigationContextValue {
  isCompassOpen: boolean;
  openCompass: () => void;
  closeCompass: () => void;
  toggleCompass: () => void;
}

const NavigationContext = createContext<NavigationContextValue | null>(null);

export function NavigationProvider({
  children,
}: {
  children: React.ReactNode;
}): React.ReactElement {
  const [isCompassOpen, setIsCompassOpen] = useState(false);

  const openCompass = () => setIsCompassOpen(true);
  const closeCompass = () => setIsCompassOpen(false);
  const toggleCompass = () => setIsCompassOpen((prev) => !prev);

  return (
    <NavigationContext.Provider
      value={{
        isCompassOpen,
        openCompass,
        closeCompass,
        toggleCompass,
      }}
    >
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigationContext(): NavigationContextValue {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error('useNavigationContext must be used within a NavigationProvider');
  }
  return context;
}
