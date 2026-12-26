import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import App from './App.jsx'
import { PantryProvider } from './context/PantryContext.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <PantryProvider>
        <App />
      </PantryProvider>
    </BrowserRouter>
  </StrictMode>,
)