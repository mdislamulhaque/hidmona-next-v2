'use client';

import { AppProviders } from './app/providers/AppProviders';
import { LandingPage } from './components/Landing/LandingPage';

/** @deprecated Next.js App Router entry points live under src/app. */
export default function App() {
  return (
    <AppProviders>
      <LandingPage />
    </AppProviders>
  );
}
