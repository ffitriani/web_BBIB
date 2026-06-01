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
} from "lucide-react";

import SidebarOperator from "../../components/SidebarOperator";
import MapView from "../../components/MapView";
import logo from "../../assets/logo.png";

export default function DashboardOperator({ data }) {

  // ================= DATA LOCAL STORAGE =================
  const kandangData =
    JSON.parse(localStorage.getItem("kandangData")) || [];

  // ================= DROPDOWN =================
  const [selectedKandang, setSelectedKandang] =
    useState(
      kandangData.length > 0
        ? kandangData[0].nama
        : ""
    );

  // ================= DATA AKTIF =================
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

  // ================= PARSE DATA =================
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

  return (
    <div className="flex bg-gray-100 min-h-screen">

      {/* ================= SIDEBAR ================= */}
      <SidebarOperator />

      {/* ================= CONTENT ================= */}
      <div className="flex-1 p-6 space-y-6">

        {/* ================= HEADER ================= */}
        <div className="flex justify-between items-start">

          {/* KIRI */}
          <div className="flex flex-col gap-4">

            <div>
              <h1 className="text-3xl font-bold text-gray-600">
                Dashboard Operator
              </h1>

              <p className="text-gray-500 text-sm">
                Monitoring kondisi lingkungan kandang
              </p>
            </div>

            {/* DROPDOWN */}
            <div className="w-[220px]">

              <select
                value={selectedKandang}
                onChange={(e) =>
                  setSelectedKandang(e.target.value)
                }
                className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-sm shadow-sm outline-none focus:ring-2 focus:ring-green-500"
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
          <div className="flex flex-col items-end gap-3">

            <div className="flex items-center gap-3">

              {/* NOTIFIKASI */}
              <div className="bg-white p-3 rounded-full shadow cursor-pointer hover:scale-105 duration-300">
                🔔
              </div>

              {/* USER */}
              <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-xl shadow">

                <img
                  src={logo}
                  alt="BBIB"
                  className="w-10 h-10 rounded-full bg-white p-1"
                />

                <div>
                  <p className="text-xs text-gray-500">
                    Operator
                  </p>

                  <h1 className="font-semibold">
                    BBIB Singosari
                  </h1>
                </div>

              </div>

            </div>

            {/* TANGGAL */}
            <div className="bg-white px-4 py-2 rounded-xl shadow text-sm">
              📅 {new Date().toLocaleDateString()} |{" "}
              {new Date().toLocaleTimeString()}
            </div>

          </div>

        </div>

        {/* ================= CARD ================= */}
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6">

          {/* SUHU */}
          <div className="bg-white p-6 rounded-3xl shadow hover:shadow-lg duration-300">

            <div className="flex justify-between items-center">
              <h2 className="text-sm font-semibold text-gray-600">
                Suhu
              </h2>

              <div className="bg-green-100 p-2 rounded-xl">
                <Thermometer
                  size={24}
                  className="text-green-600"
                />
              </div>
            </div>

            <h1 className="text-4xl font-bold mt-4 text-gray-800">
              {suhu}°C
            </h1>

            <div className="mt-4 inline-block bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full font-semibold">
              {suhu > 32 ? "Panas" : "Normal"}
            </div>

            <p className="text-xs text-gray-500 mt-3">
              Rentang ideal 28°C - 32°C
            </p>

          </div>

          {/* KELEMBABAN */}
          <div className="bg-white p-6 rounded-3xl shadow hover:shadow-lg duration-300">

            <div className="flex justify-between items-center">
              <h2 className="text-sm font-semibold text-gray-600">
                Kelembaban
              </h2>

              <div className="bg-blue-100 p-2 rounded-xl">
                <Droplets
                  size={24}
                  className="text-blue-600"
                />
              </div>
            </div>

            <h1 className="text-4xl font-bold mt-4 text-gray-800">
              {kelembaban}%
            </h1>

            <div className="mt-4 inline-block bg-blue-100 text-blue-700 text-xs px-3 py-1 rounded-full font-semibold">
              {kelembaban < 60 ? "Kering" : "Normal"}
            </div>

            <p className="text-xs text-gray-500 mt-3">
              Rentang ideal 60% - 80%
            </p>

          </div>

          {/* KUALITAS UDARA */}
          <div className="bg-white p-6 rounded-3xl shadow hover:shadow-lg duration-300">

            <div className="flex justify-between items-center">
              <h2 className="text-sm font-semibold text-gray-600">
                Kualitas Udara
              </h2>

              <div className="bg-purple-100 p-2 rounded-xl">
                <Wind
                  size={24}
                  className="text-purple-600"
                />
              </div>
            </div>

            <h1 className="text-3xl font-bold mt-4 text-gray-800">
              {kualitas}
            </h1>

            <div className="mt-4 inline-block bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full font-semibold">
              AQI 42
            </div>

            <p className="text-xs text-gray-500 mt-3">
              Kategori udara baik
            </p>

          </div>

          {/* STATUS */}
          <div className="bg-white p-6 rounded-3xl shadow hover:shadow-lg duration-300">

            <div className="flex justify-between items-center">
              <h2 className="text-sm font-semibold text-gray-600">
                Status Aktif
              </h2>

              <div className="text-2xl">
                🐄
              </div>
            </div>

            <h1 className="text-4xl font-bold mt-4 text-gray-800">
              {aktif}
            </h1>

            <div className="mt-4 inline-block bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full font-semibold">
              Semua Aktif
            </div>

            <p className="text-xs text-gray-500 mt-3">
              Total kandang aktif
            </p>

          </div>

        </div>

        {/* ================= GRAFIK + MAP ================= */}
        <div className="grid lg:grid-cols-2 gap-6">

          {/* GRAFIK */}
          <div className="bg-white p-6 rounded-3xl shadow">

            <h1 className="text-2xl font-bold mb-6 text-gray-800">
              Grafik Monitoring
            </h1>

            <ResponsiveContainer width="100%" height={350}>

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
                  strokeWidth={4}
                  dot={{ r: 5 }}
                  activeDot={{ r: 8 }}
                  name="Suhu (°C)"
                />

                <Line
                  type="monotone"
                  dataKey="kelembaban"
                  stroke="#2563eb"
                  strokeWidth={4}
                  dot={{ r: 5 }}
                  activeDot={{ r: 8 }}
                  name="Kelembaban (%)"
                />

              </LineChart>

            </ResponsiveContainer>

          </div>

          {/* MAP */}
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