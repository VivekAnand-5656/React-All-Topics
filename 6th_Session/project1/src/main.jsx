import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import NewSession from './components/NewSession.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App /> 
    <NewSession />
  </StrictMode>,
)
