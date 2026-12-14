import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { LexoraProvider } from './context/LexoraContext';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LexoraProvider>
      <App />
    </LexoraProvider>
  </StrictMode>
);
