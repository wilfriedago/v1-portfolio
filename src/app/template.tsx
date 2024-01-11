'use client';

import { Cursor, Particles } from '@/components';
import { useIsMobile } from '@/hooks';
import { ActiveSectionProvider, ThemeProvider } from '@/providers';

export default function RootTemplate({ children }: React.PropsWithChildren) {
  const isMobile = useIsMobile();

  return (
    <ThemeProvider>
      <ActiveSectionProvider>{children}</ActiveSectionProvider>
      {!isMobile && <Cursor />}
      {!isMobile && <Particles />}
    </ThemeProvider>
  );
}
