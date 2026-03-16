import { createRoot } from 'react-dom/client'
import './output.css'
import App from './App.tsx'
import AuthContext from './context/AuthContext.tsx'
import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <AuthContext>
    <App />
    </AuthContext>
  </BrowserRouter>
)
