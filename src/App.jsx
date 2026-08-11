import { Routes, Route } from "react-router-dom";
// import { ToastContainer } from "react-toastify";

// import "react-toastify/dist/ReactToastify.css";
import LoginPages from "./Pages/LoginPages";
import Dashboard from "./Pages/Dashboard";
import ProfileaPages from "./Pages/ProfilePages";
import JenisBarangPages from "./Pages/JenisBarangPages";
import BarangPages from "./Pages/BarangPages";
import RakPages from "./Pages/RakPages";

import DetailTransaksiPages from "./Pages/DetailTransaksiPages";
import ProtectedRoute from "./Components/Hooks/ProtectedRoute";
import DiskonPages from "./Pages/DiskonPages";
import UtangPages from "./Pages/UtangPages";
import UangMasukPages from "./Pages/UangMasukPages";
import PasswordPages from "./Pages/PasswordPages";


function App() {
 
  return (
    <>
      
      <Routes>
        <Route path="/" element={<LoginPages />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<ProfileaPages />} />
        <Route path="/jenis-barang" 
  element={
    <ProtectedRoute>
      <JenisBarangPages />
    </ProtectedRoute>
  } />
        <Route path="/barang" element={<BarangPages />} />
         <Route path="/diskon" element={<DiskonPages />} />
         <Route path="/rak-barang" element={<RakPages />} />
           <Route path="/utang" element={<UtangPages/>} />
              <Route path="/detail-transaksi" element={<DetailTransaksiPages />} />
              <Route path="/uang-masuk" element={<UangMasukPages />} />
                <Route path="/ubah-password" element={<PasswordPages />} />

{/* 
            <Route path="*" element={<NotFound />} /> */}

        {/* <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/jenis-barang" element={<JenisBarang />} />
        <Route path="/rak-barang" element={<RakBarang />} />
        <Route path="/barang" element={<Barang />} />
        <Route path="/transaksi" element={<Transaksi />} />
        <Route path="*" element={<NotFound />} /> */}
      </Routes>

      {/* <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="colored"
      />
    </BrowserRouter> */}

    </>
  )
}

export default App
