import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap.bundle.min.js"
import "bootstrap-icons/font/bootstrap-icons.css"

import {AppContext, AppProvider} from "./context/AppContext.jsx";  // ✔ Correct import

createRoot(document.getElementById('root')).render(
    <BrowserRouter>
        <AppProvider>   {/* ✔ Correct usage */}
            <App />
        </AppProvider>
    </BrowserRouter>
)
