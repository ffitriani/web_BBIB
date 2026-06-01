import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useState } from "react";

import LandingPage from './pages/LandingPage'

import Home from './pages/Home'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import DashboardOperator from "./pages/operator/DashboardOperator";
import DataSensorOperator from "./pages/operator/DataSensorOperator";
import DataKandangOperator from "./pages/operator/DataKandangOperator";
import FormMonitoringOperator from "./pages/operator/FormMonitoringOperator";
import ProfilOperator from "./pages/operator/ProfilOperator";
import LaporanDataSensorOperator from "./pages/operator/LaporanDataSensorOperator";
import PetaLokasiOperator from "./pages/operator/PetaLokasiOperator";
import NotifikasiOperator from "./pages/operator/NotifikasiOperator";

import Suhu from './pages/Suhu'

import ProfilPage from './pages/ProfilPage'
import Kandang from './pages/Kandang'
import PetaLokasi from './pages/PetaLokasi';
import LaporanDataSensor from './pages/LaporanDataSensor'
import NotifikasiPage from './pages/Notifikasi'
import FormMonitoring from './pages/FormMonitoring'
import ManajemenUser from "./pages/ManajemenUser";

function App() {

  const [data, setData] = useState([
    { time: "08:00", suhu: 30, kelembaban: 70 },
    { time: "09:00", suhu: 32, kelembaban: 75 },
  ]);

  return (
    <BrowserRouter>
      <Routes>

        {/* LANDING PAGE */}
        <Route path="/" element={<LandingPage />} />

        {/* LOGIN */}
        <Route path="/login" element={<Login />} />

        {/* HOME */}
        <Route path="/home" element={<Home />} />

        {/* DASHBOARD */}
        <Route path="/dashboard" element={<Dashboard data={data} />} />
        <Route path="/operator/dashboard" element={<DashboardOperator />}/>
        

        <Route path="/operator/data-sensor" element={<DataSensorOperator />}/>

        <Route path="/operator/data-kandang" element={<DataKandangOperator />}/>

        <Route path="/operator/form-monitoring" element={<FormMonitoringOperator />}/>
        <Route path="/operator/profil" element={<ProfilOperator />}/>
        <Route path="/operator/laporan" element={<LaporanDataSensorOperator />} />
        <Route path="/operator/notifikasi" element={<NotifikasiOperator />} />
        <Route path="/operator/map" element={<PetaLokasiOperator />} />
        {/* PETA */}
        <Route path="/map" element={<PetaLokasi />} />

        {/* MENU */}
        
        <Route path="/suhu" element={<Suhu />} />
        
        <Route path="/form-monitoring" element={<FormMonitoring />} />
        <Route path="/kandang" element={<Kandang />} />
        <Route path="/laporan" element={<LaporanDataSensor />} />
        <Route path="/Notifikasi" element={<NotifikasiPage />} />
        <Route path="/pengaturan" element={<ProfilPage />} />

        <Route
          path="/manajemen-user"
          element={<ManajemenUser />}
          />

      </Routes>
    </BrowserRouter>
  )
}

export default App