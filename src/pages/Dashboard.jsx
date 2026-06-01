import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

import { useState } from "react";

import {
  Thermometer,
  Droplets,
  Wind,
  Bell,
} from "lucide-react";

import { Link } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import MapView from "../components/MapView";

import logo from "../assets/logo.png";

export default function Dashboard() {

  // =========================
  // DATA KANDANG
  // =========================
  const kandangData =
    JSON.parse(localStorage.getItem("kandangData")) || [
      {
        nama: "Kandang 1",
        suhu: 28,
        kelembaban: 70,
        kualitas: "Baik",
        aktif: 1,
        latitude: -7.892,
        longitude: 112.667,
      },

      {
        nama: "Kandang 2",
        suhu: 35,
        kelembaban: 85,
        kualitas: "Sedang",
        aktif: 1,
        latitude: -7.891,
        longitude: 112.666,
      },

      {
        nama: "Kandang 3",
        suhu: 42,
        kelembaban: 90,
        kualitas: "Buruk",
        aktif: 1,
        latitude: -7.890,
        longitude: 112.665,
      },
    ];

  // =========================
  // PILIH KANDANG
  // =========================
  const [selectedKandang, setSelectedKandang] =
    useState(
      kandangData.length > 0
        ? kandangData[0].nama
        : ""
    );

  // =========================
  // DATA AKTIF
  // =========================
  const currentData =
    kandangData.find(
      (item) => item.nama === selectedKandang
    ) || {
      nama: "-",
      suhu: 30,
      kelembaban: 70,
      kualitas: "Baik",
      aktif: 10,
      latitude: -7.892,
      longitude: 112.667,
    };

  // =========================
  // ANGKA
  // =========================
  const suhu =
    parseFloat(currentData?.suhu) || 30;

  const kelembaban =
    parseFloat(currentData?.kelembaban) || 70;

  const latitude =
    parseFloat(currentData?.latitude) || -7.892;

  const longitude =
    parseFloat(currentData?.longitude) || 112.667;

  const kualitas =
    currentData?.kualitas || "Baik";

  const aktif =
    parseInt(currentData?.aktif) || 10;

  // =========================
  // JUMLAH NOTIFIKASI
  // =========================
  const jumlahNotif =
    kandangData.filter(
      (item) =>
        parseFloat(item.suhu) >= 30 ||
        parseFloat(item.kelembaban) >= 80
    ).length;

  return (
    <div className="flex bg-gray-100 min-h-screen">

      {/* SIDEBAR */}
      <Sidebar />

      {/* KONTEN */}
      <div className="flex-1 p-4 md:p-6 space-y-6">

        {/* ================= HEADER ================= */}
        <div className="flex justify-between items-start">

          {/* KIRI */}
          <div className="flex flex-col gap-3">

            <div>
              <h1 className="text-2xl md:text-3xl font-bold">
                Dashboard
              </h1>

              <p className="text-gray-500 text-sm">
                Selamat datang, Admin
              </p>
            </div>

            {/* DROPDOWN */}
            <div className="w-[180px]">

              <select
                value={selectedKandang}
                onChange={(e) =>
                  setSelectedKandang(e.target.value)
                }
                className="w-full bg-white border border-gray-300 rounded-xl px-3 py-2 text-sm shadow outline-none focus:ring-2 focus:ring-green-500"
              >

                {kandangData.map((item, index) => (
                  <option key={index}>
                    {item.nama}
                  </option>
                ))}

              </select>

            </div>

          </div>

          {/* KANAN */}
          <div className="flex flex-col items-end gap-2">

            {/* TOP */}
            <div className="flex items-center gap-2">

              {/* NOTIFIKASI */}
              <Link to="/notifikasi">

                <div className="relative bg-white p-2 rounded-xl shadow cursor-pointer hover:bg-gray-100 transition">

                  <Bell
                    className="text-yellow-500"
                    size={20}
                  />

                  {/* BADGE */}
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
                    {jumlahNotif}
                  </span>

                </div>

              </Link>

              {/* ADMIN */}
              <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-xl shadow">

                <img
                  src={logo}
                  alt="BBIB"
                  className="w-6 h-6 rounded-full bg-white p-1"
                />

                <div>
                  <p className="text-xs font-semibold">
                    Admin
                  </p>
                </div>

              </div>

            </div>

            {/* TANGGAL */}
            <div className="bg-white px-3 py-2 rounded-xl shadow text-xs">
              📅 {new Date().toLocaleDateString()} |{" "}
              {new Date().toLocaleTimeString()}
            </div>

          </div>

        </div>

        {/* ================= CARD ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">

          {/* SUHU */}
          <div className="bg-white p-5 rounded-3xl shadow">

            <div className="flex justify-between items-center">
              <h2 className="text-sm font-semibold">
                Suhu
              </h2>

              <Thermometer size={22} />
            </div>

            <h1 className="text-4xl font-bold mt-4">
              {suhu}°C
            </h1>

            <div className="mt-3 inline-block bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full font-semibold">
              {suhu > 32 ? "Panas" : "Normal"}
            </div>

            <p className="text-xs text-gray-500 mt-3">
              Rentang ideal: 28 - 32 °C
            </p>

          </div>

          {/* KELEMBABAN */}
          <div className="bg-white p-5 rounded-3xl shadow">

            <div className="flex justify-between items-center">
              <h2 className="text-sm font-semibold">
                Kelembaban
              </h2>

              <Droplets size={22} />
            </div>

            <h1 className="text-4xl font-bold mt-4">
              {kelembaban}%
            </h1>

            <div className="mt-3 inline-block bg-blue-100 text-blue-700 text-xs px-3 py-1 rounded-full font-semibold">
              {kelembaban < 60 ? "Kering" : "Normal"}
            </div>

            <p className="text-xs text-gray-500 mt-3">
              Rentang ideal: 60 - 80 %
            </p>

          </div>

          {/* KUALITAS */}
          <div className="bg-white p-5 rounded-3xl shadow">

            <div className="flex justify-between items-center">
              <h2 className="text-sm font-semibold">
                Kualitas Udara
              </h2>

              <Wind size={22} />
            </div>

            <h1 className="text-4xl font-bold mt-4">
              {kualitas}
            </h1>

            <div className="mt-3 inline-block bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full font-semibold">
              AQI 42
            </div>

            <p className="text-xs text-gray-500 mt-3">
              Kategori: Baik
            </p>

          </div>

          {/* STATUS */}
          <div className="bg-white p-5 rounded-3xl shadow">

            <div className="flex justify-between items-center">
              <h2 className="text-sm font-semibold">
                Status Aktif
              </h2>

              <span className="text-lg">
                🐄
              </span>
            </div>

            <h1 className="text-4xl font-bold mt-4">
              {aktif}
            </h1>

            <div className="mt-3 inline-block bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full font-semibold">
              Semua Aktif
            </div>

            <p className="text-xs text-gray-500 mt-3">
              dari 17 kandang
            </p>

          </div>

        </div>

        {/* ================= GRAFIK + PETA ================= */}
        <div className="grid md:grid-cols-2 gap-6">

          {/* GRAFIK */}
          <div className="bg-white p-5 rounded-3xl shadow">

            <h1 className="text-2xl font-bold mb-5">
              Grafik Monitoring
            </h1>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <LineChart
                data={[
                  {
                    waktu: "00:00",
                    suhu: suhu - 2,
                    kelembaban: kelembaban - 3,
                  },
                  {
                    waktu: "03:00",
                    suhu: suhu - 1,
                    kelembaban: kelembaban - 2,
                  },
                  {
                    waktu: "06:00",
                    suhu: suhu,
                    kelembaban: kelembaban,
                  },
                  {
                    waktu: "09:00",
                    suhu: suhu + 1,
                    kelembaban: kelembaban - 1,
                  },
                  {
                    waktu: "12:00",
                    suhu: suhu + 2,
                    kelembaban: kelembaban + 1,
                  },
                  {
                    waktu: "15:00",
                    suhu: suhu + 1,
                    kelembaban: kelembaban,
                  },
                  {
                    waktu: "18:00",
                    suhu: suhu,
                    kelembaban: kelembaban - 2,
                  },
                ]}
              >

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="waktu" />

                <YAxis />

                <Tooltip />

                <Legend />

                <Line
                  type="monotone"
                  dataKey="suhu"
                  stroke="#16a34a"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                  activeDot={{ r: 6 }}
                  name="Suhu (°C)"
                />

                <Line
                  type="monotone"
                  dataKey="kelembaban"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                  activeDot={{ r: 6 }}
                  name="Kelembaban (%)"
                />

              </LineChart>

            </ResponsiveContainer>

          </div>

          {/* PETA */}
          <MapView
            latitude={latitude}
            longitude={longitude}
            nama={currentData.nama}
          />

        </div>

      </div>
    </div>
  );
}