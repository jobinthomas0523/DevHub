import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { ThemeInit } from "../.flowbite-react/init";

import { GoogleOAuthProvider } from "@react-oauth/google";

createRoot(document.getElementById('root')).render(
   <GoogleOAuthProvider clientId="36486190132-tp1t3oeouu4re2i38s9t74uv7lpfv3k1.apps.googleusercontent.com">
  <BrowserRouter>
  <StrictMode>
      <ThemeInit />
    <App />
  </StrictMode>,
  </BrowserRouter>
  </GoogleOAuthProvider>
)
