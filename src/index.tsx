import React from 'react';
import {HashRouter, Route, Routes} from 'react-router-dom';
import {createRoot} from 'react-dom/client';
import {CssBaseline, ThemeProvider} from '@mui/material';
import {MainMenu} from './containers/MainMenu';
import {Review} from './containers/Review';
import {Quiz} from './containers/Quiz';
import {KanaProvider} from './data/context';
import {AppShell} from './components/AppShell';
import {kanaTheme} from './theme/kanaTheme';

const container = document.getElementById('app');
const root = createRoot(container!);
root.render(
  <ThemeProvider theme={kanaTheme}>
    <CssBaseline />
    <AppShell>
      <KanaProvider>
        <HashRouter
          basename="/"
          future={{
            v7_startTransition: true,
            v7_relativeSplatPath: true,
          }}
        >
          <Routes>
            <Route path="quiz/:kana" element={<Quiz />} />
            <Route path="review/:kana" element={<Review />} />
            <Route path="*" element={<MainMenu />} />
          </Routes>
        </HashRouter>
      </KanaProvider>
    </AppShell>
  </ThemeProvider>
);
