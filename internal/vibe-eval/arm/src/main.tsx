import { CacheProvider, ThemeProvider, createCache } from '@montage-ui/core';
import { createRoot } from 'react-dom/client';

import App from './App';

import '@montage-ui/core/global.css';

const cache = createCache({ key: 'montage', prepend: true });

createRoot(document.getElementById('root')!).render(
  <CacheProvider value={cache}>
    <ThemeProvider enableDarkMode>
      <App />
    </ThemeProvider>
  </CacheProvider>,
);
