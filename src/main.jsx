import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.scss'
import App from './App.jsx'
import * as bootstrap from 'bootstrap'
import { BrowserRouter } from "react-router";

createRoot(document.getElementById('root')).render(
  <BrowserRouter basename='/coursefinder'>
    <StrictMode>
      <App />
    </StrictMode>
  </BrowserRouter>
)
