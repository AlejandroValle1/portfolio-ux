import React, { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import App from './App.jsx';

export function render(url) {
  const html = renderToString(
    <StrictMode>
      <MotionConfig isStatic={true}>
        <MemoryRouter initialEntries={[url]}>
          <App />
        </MemoryRouter>
      </MotionConfig>
    </StrictMode>
  );
  return { html };
}
