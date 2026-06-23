import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Approuter from './Router/Approuter.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Approuter />
  </StrictMode>,
)
