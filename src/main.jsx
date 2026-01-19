import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Ensure jQuery is loaded and available globally before the app mounts
import $ from 'jquery';
globalThis.$ = $;
globalThis.jQuery = $;


// Import OwlCarousel AFTER jQuery is set
import 'owl.carousel/dist/assets/owl.carousel.css';
import 'owl.carousel';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
