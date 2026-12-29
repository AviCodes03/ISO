import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { configureScrollTrigger } from '@/animations/gsapConfig';
import App from './App';
import './index.css';

configureScrollTrigger();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
