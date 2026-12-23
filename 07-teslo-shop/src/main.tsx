import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';

// Components
import { TesloShopApp } from './TesloShopApp';


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TesloShopApp />
  </StrictMode>,
)
