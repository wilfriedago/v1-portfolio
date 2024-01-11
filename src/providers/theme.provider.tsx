import { ThemeProvider as NextThemeProvider } from 'next-themes';

export const ThemeProvider = ({ children }: React.PropsWithChildren) => {
  return (
    <NextThemeProvider
      attribute="class"
      defaultTheme="system"
      storageKey="theme"
      enableSystem
      enableColorScheme
      disableTransitionOnChange={false}
    >
      {children}
    </NextThemeProvider>
  );
};
