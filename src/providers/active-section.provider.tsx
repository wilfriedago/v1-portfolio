'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const ActiveSectionContext = createContext<{ activeSection: string; setActiveSection: (s: string) => void }>({
  activeSection: '',
  setActiveSection: (_s: string) => {}
});

export function ActiveSectionProvider({ children }: React.PropsWithChildren) {
  const [activeSection, setActiveSection] = useState('');

  const contextValue = useMemo(() => ({ activeSection, setActiveSection }), [activeSection]);

  return <ActiveSectionContext.Provider value={contextValue}>{children}</ActiveSectionContext.Provider>;
}

export function useActiveSection(initialSection?: string) {
  const { activeSection, setActiveSection } = useContext(ActiveSectionContext);

  useEffect(() => {
    if (activeSection === initialSection) return;
    if (initialSection) setActiveSection(initialSection);
  });

  return useMemo(() => ({ activeSection, setActiveSection }), [activeSection, setActiveSection]);
}
