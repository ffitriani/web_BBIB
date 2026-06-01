import { useState, useEffect } from "react";

import {
  Bell,
  AlertTriangle,
  AlertCircle,
  X,
  MapPin,
} from "lucide-react";

import Sidebar from "../components/Sidebar";

export default function NotifikasiPage() {

  /* ========================= */
  /* STATE */
  /* ========================= */
  const [dataSensor, setDataSensor] =
    useState([]);

  const [notifikasi, setNotifikasi] =
    useState([]);

  /* ========================= */
  /* AMBIL DATA SENSOR */
  /* ========================= */
  useEffect(() => {

    const sensorData =
      JSON.parse(
        localStorage.getItem("dataSensor")
      ) || [

        {
          nama: "Kandang hospital",
          suhu: 45,
          kelembaban: 92,
          kualitas: "Buruk",
          waktu: "Baru saja",
        },

        {
          nama: "Kandang 16",
          suhu: 41,
          kelembaban: 88,
          kualitas: "Buruk",
          waktu: "2 menit lalu",
        },

        {
          nama: "Kandang 13",
          suhu: 36,
          kelembaban: 85,
          kualitas: "Sedang",
          waktu: "5 menit lalu",
        },

      ];

    setDataSensor(sensorData);

  }, []);

  /* ========================= */
  /* GENERATE NOTIFIKASI */
  /* ========================= */
  useEffect(() => {

    if (dataSensor.length === 0) return;

    const notifBahaya =
      dataSensor.filter(
        (item) =>
          parseFloat(item.suhu) >= 30 ||
          parseFloat(item.kelembaban) >= 80 ||
          item.kualitas === "Buruk"
      );

    const hasilNotifikasi =
      notifBahaya.map((item, index) => {

        let status = "warning";
        let warna = "";
        let icon = null;
        let judul = "";

        /* DANGER */
        if (
          parseFloat(item.suhu) >= 40 ||
          parseFloat(item.kelembaban) >= 90 ||
          item.kualitas === "Buruk"
        ) {

          status = "danger";

          warna =
            "bg-red-100 border-red-300";

          icon =
            <AlertCircle
              size={18}
              className="text-red-600"
            />;

          judul =
            `Bahaya! ${item.nama}`;

        }

        /* WARNING */
        else {

          status = "warning";

          warna =
            "bg-yellow-100 border-yellow-300";

          icon =
            <AlertTriangle
              size={18}
              className="text-yellow-600"
            />;

          judul =
            `Peringatan! ${item.nama}`;

        }

        return {
          id: index,
          status,
          warna,
          icon,
          judul,
          nama: item.nama,
          suhu: item.suhu,
          kelembaban: item.kelembaban,
          kualitas: item.kualitas,
          waktu:
            item.waktu || "Baru saja",
        };

      });

    setNotifikasi(hasilNotifikasi);

  }, [dataSensor]);

  /* ========================= */
  /* HAPUS NOTIF */
  /* ========================= */
  const hapusNotifikasi = (id) => {

    setNotifikasi(
      notifikasi.filter(
        (item) => item.id !== id
      )
    );

  };

  /* ========================= */
  /* FILTER */
  /* ========================= */
  const warning =
    notifikasi.filter(
      (n) => n.status === "warning"
    );

  const danger =
    notifikasi.filter(
      (n) => n.status === "danger"
    );

  return (
    <div className="flex bg-gray-100 min-h-screen">

      {/* SIDEBAR */}
      <Sidebar />

      {/* KONTEN */}
      <div className="flex-1 p-4">

        {/* HEADER */}
        <div className="flex items-center gap-2 mb-5">

          <Bell
            className="text-yellow-500"
            size={24}
          />

          <h1 className="text-2xl font-bold text-gray-800">
            Notifikasi
          </h1>

        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

          {/* SEMUA NOTIFIKASI */}
          <div className="bg-white rounded-2xl shadow p-4">

            <h2 className="font-bold text-lg text-gray-700 mb-4">
              Notifikasi Penting
            </h2>

            {/* JIKA TIDAK ADA */}
            {notifikasi.length === 0 && (

              <div className="text-center py-6 text-sm text-gray-500">
                Tidak ada notifikasi
              </div>

            )}

            <div className="space-y-3">

              {notifikasi.map((item) => (

                <div
                  key={item.id}
                  className={`border rounded-xl p-3 flex justify-between items-start ${item.warna}`}
                >

                  {/* KIRI */}
                  <div className="flex gap-3">

                    {item.icon}

                    <div>

                      <h3 className="font-semibold text-sm text-gray-800">
                        {item.judul}
                      </h3>

                      <p className="flex items-center gap-1 mt-1 text-xs text-gray-700">
                        <MapPin size={12} />
                        {item.nama}
                      </p>

                      <p className="text-sm font-medium mt-1">
                        🌡 {item.suhu}°C
                      </p>

                      <p className="text-sm font-medium">
                        💧 {item.kelembaban}%
                      </p>

                    </div>

                  </div>

                  {/* KANAN */}
                  <div className="text-right">

                    <button
                      onClick={() =>
                        hapusNotifikasi(item.id)
                      }
                    >

                      <X
                        size={16}
                        className="text-gray-500 hover:text-red-500"
                      />

                    </button>

                    <p className="text-[10px] text-gray-500 mt-2">
                      {item.waktu}
                    </p>

                  </div>

                </div>

              ))}

            </div>

          </div>

          {/* PANEL KANAN */}
          <div className="space-y-4">

            {/* WARNING */}
            <div className="bg-white rounded-2xl shadow p-4">

              <h2 className="text-lg font-bold text-yellow-600 mb-3">
                Warning
              </h2>

              <div className="space-y-3">

                {warning.length === 0 && (
                  <p className="text-sm text-gray-500">
                    Tidak ada warning
                  </p>
                )}

                {warning.map((item) => (

                  <div
                    key={item.id}
                    className={`border rounded-xl p-3 ${item.warna}`}
                  >

                    <div className="flex gap-2">

                      {item.icon}

                      <div>

                        <h3 className="font-medium text-sm text-gray-800">
                          {item.judul}
                        </h3>

                        <p className="text-xs mt-1">
                          📍 {item.nama}
                        </p>

                        <p className="text-xs">
                          🌡 {item.suhu}°C
                        </p>

                        <p className="text-xs">
                          💧 {item.kelembaban}%
                        </p>

                      </div>

                    </div>

                  </div>

                ))}

              </div>

            </div>

            {/* DANGER */}
            <div className="bg-white rounded-2xl shadow p-4">

              <h2 className="text-lg font-bold text-red-600 mb-3">
                Danger
              </h2>

              <div className="space-y-3">

                {danger.length === 0 && (
                  <p className="text-sm text-gray-500">
                    Tidak ada danger
                  </p>
                )}

                {danger.map((item) => (

                  <div
                    key={item.id}
                    className={`border rounded-xl p-3 ${item.warna}`}
                  >

                    <div className="flex gap-2">

                      {item.icon}

                      <div>

                        <h3 className="font-medium text-sm text-gray-800">
                          {item.judul}
                        </h3>

                        <p className="text-xs mt-1">
                          📍 {item.nama}
                        </p>

                        <p className="text-xs">
                          🌡 {item.suhu}°C
                        </p>

                        <p className="text-xs">
                          💧 {item.kelembaban}%
                        </p>

                      </div>

                    </div>

                  </div>

                ))}

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}