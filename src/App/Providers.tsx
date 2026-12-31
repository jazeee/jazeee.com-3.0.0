import { ReactNode } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { BrowserRouter } from 'react-router-dom';

import { MuiThemeProvider } from 'src/components/Theme/MuiThemeProvider';
import { PaletteModeProvider } from 'src/components/Theme/paletteModeContext';

interface AppProvidersProps {
  children: ReactNode;
}

export function AppProviders(props: AppProvidersProps) {
  const { children } = props;
  return (
    <HelmetProvider>
      <BrowserRouter>
        <PaletteModeProvider>
          <MuiThemeProvider>{children}</MuiThemeProvider>
        </PaletteModeProvider>
      </BrowserRouter>
    </HelmetProvider>
  );
}
