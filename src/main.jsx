/*
  source json file: https://github.com/phitronio/SDT-Django/blob/main/experts.json
  task: keep source json file in public folder named experts.json
  load in your app, show as cards, keep cart-system functionality
*/

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
