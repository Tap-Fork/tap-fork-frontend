import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import App from './App.jsx'
import List from './components/List.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
      <List></List>
  </StrictMode>,
)
