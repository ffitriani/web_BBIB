import { useState } from "react";
import SidebarOperator from "../../components/SidebarOperator";

export default function FormMonitoringOperator() {

  const [kandang, setKandang] = useState("");
  const [suhu, setSuhu] = useState("");
  const [kelembaban, setKelembaban] = useState("");
  const [status, setStatus] = useState("Aktif");
  const [catatan, setCatatan] = useState("");

  /* 🔥 SUBMIT */
  const handleSubmit = (e) => {

    e.preventDefault();

    simpanSimulasi();

    alert("Data monitoring berhasil disimpan");

    console.log({
      kandang,
      suhu,
      kelembaban,
      status,
      catatan,
    });

    // RESET FORM
    setKandang("");
    setSuhu("");
    setKelembaban("");
    setStatus("Aktif");
    setCatatan("");
  };

  /* 🔥 RESET */
  const handleReset = () => {

    setKandang("");
    setSuhu("");
    setKelembaban("");
    setStatus("Aktif");
    setCatatan("");
  };

  /* 🔥 SIMPAN DATA */
  const simpanSimulasi = () => {

    // ambil data lama
    const dataLama =
      JSON.parse(
        localStorage.getItem("sensorData")
      ) || [];

    // kualitas udara otomatis
    let kualitas = "Baik";

    if (parseFloat(suhu) > 32) {
      kualitas = "Buruk";
    } else if (parseFloat(suhu) > 30) {
      kualitas = "Normal";
    }

    // data baru
    const dataBaru = {

      nama: kandang,

      suhu: parseFloat(suhu),

      kelembaban: parseFloat(kelembaban),

      kualitas: kualitas,

      aktif:
        status === "Aktif" ? 1 : 0,

      latitude: -7.892,

      longitude: 112.667,

      waktu:
        new Date().toLocaleString(),

      catatan,
    };

    // update data
    const updateData = [

  // 🔥 DATA BARU DI PALING ATAS
  dataBaru,

  // 🔥 DATA LAMA DI BAWAHNYA
  ...dataLama.filter(
    (item) => item.nama !== kandang
  ),
];

    // simpan ke localStorage
    localStorage.setItem(
      "sensorData",
      JSON.stringify(updateData)
    );
  };

  return (

    <div className="flex bg-gray-100 min-h-screen">

      {/* SIDEBAR */}
      <SidebarOperator />

      {/* CONTENT */}
      <div className="flex-1 p-6">

        <div className="bg-white rounded-2xl shadow-md p-6 max-w-4xl">

          {/* HEADER */}
          <div className="mb-6">

            <h1 className="text-2xl font-bold text-gray-800">
              Form Tambah Data
            </h1>

            <p className="text-gray-500 text-sm mt-1">
              Masukkan data sensor lingkungan ternak
            </p>

          </div>

          {/* FORM */}
          <form onSubmit={handleSubmit}>

            {/* KANDANG */}
            <div className="mb-5">

              <label className="block text-sm text-gray-600 mb-2">
                Kandang
              </label>

              <select
                value={kandang}
                onChange={(e) => setKandang(e.target.value)}
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
                required
              >

                <option value="">
                  Pilih kandang
                </option>

                <option>Kandang hospital</option>
                <option>Kandang 4</option>
                <option>Kandang 5</option>
                <option>Kandang 6</option>
                <option>Kandang 7</option>
                <option>Kandang 8</option>
                <option>Kandang 10</option>
                <option>Kandang 11</option>
                <option>Kandang 12</option>
                <option>Kandang 13</option>
                <option>Kandang 14</option>
                <option>Kandang 15</option>
                <option>Kandang 16</option>
                <option>Kandang 17</option>
                <option>Kandang 18</option>
                <option>Kandang 19</option>

              </select>

            </div>

            {/* SUHU */}
            <div className="mb-5">

              <label className="block text-sm text-gray-600 mb-2">
                Suhu (°C)
              </label>

              <input
                type="number"
                value={suhu}
                onChange={(e) => setSuhu(e.target.value)}
                placeholder="Masukkan suhu"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-red-400"
                required
              />

            </div>

            {/* KELEMBABAN */}
            <div className="mb-5">

              <label className="block text-sm text-gray-600 mb-2">
                Kelembaban (%)
              </label>

              <input
                type="number"
                value={kelembaban}
                onChange={(e) => setKelembaban(e.target.value)}
                placeholder="Masukkan kelembaban"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-400"
                required
              />

            </div>

            {/* STATUS */}
            <div className="mb-5">

              <label className="block text-sm text-gray-600 mb-2">
                Status Kandang
              </label>

              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
              >

                <option value="Aktif">
                  Aktif
                </option>

                <option value="Tidak Aktif">
                  Tidak Aktif
                </option>

              </select>

            </div>

            

              

  

            {/* BUTTON */}
            <div className="flex gap-4">

              <button
                type="submit"
                className="bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-xl font-semibold shadow-md transition"
              >
                Simpan Data
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-3 rounded-xl font-semibold transition"
              >
                Reset
              </button>

            </div>

          </form>

        </div>

      </div>

    </div>
  );
}