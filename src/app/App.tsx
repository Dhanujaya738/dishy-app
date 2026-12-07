import React from 'react';

import { AppProviders } from './providers/AppProviders';
import { StyleGuideScreen } from './StyleGuideScreen';

function App() {
  return (
    <AppProviders>
      <StyleGuideScreen />
    </AppProviders>
  );
}

export default App;
