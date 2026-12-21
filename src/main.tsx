import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import fashionFireLogo from './Logo/Fashion-Fire-3D-Logo11.png';
import './index.css';

const preloadLogo = new Image();
preloadLogo.decoding = 'sync';
preloadLogo.src = fashionFireLogo;
void preloadLogo.decode?.().catch(() => {});

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);