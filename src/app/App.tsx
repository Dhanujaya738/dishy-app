import React from 'react';

import { RootNavigator } from '@/navigation/RootNavigator';

import { AppProviders } from './providers/AppProviders';

function App() {
  return (
    <AppProviders>
      <RootNavigator />
    </AppProviders>
  );
}

export default App;
