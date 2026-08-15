import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AuthProvider } from "./Context/AuthContext";
import { BrowserRouter } from 'react-router-dom';
import { ToastContainer } from "react-toastify";

import "react-toastify/dist/ReactToastify.css";
import { registerSW } from "virtual:pwa-register";
registerSW({
  onNeedRefresh() {
    console.log("Versi baru tersedia.");
  },

  onOfflineReady() {
    console.log("Kasir App siap digunakan secara offline.");
  },
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
         <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="colored"
      />
    </BrowserRouter>
  </StrictMode>
)
