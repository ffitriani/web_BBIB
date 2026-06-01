import { useState } from "react";
import SidebarOperator from "../../components/SidebarOperator";

export default function DataSensoroperator() {

  const [page, setPage] = useState(1);

const [selectedKandang, setSelectedKandang] = useState("");

  // 🔥 AMBIL DATA DARI LOCAL STORAGE
  const data =
    JSON.parse(
      localStorage.getItem("sensorData")
    ) || [];

  // 🔥 PAGINATION
  const perPage = 10;

// 🔥 DATA TERBARU DI ATAS
    const sortedData = [...data].reverse();

    // 🔥 FILTER KANDANG
    const filteredData =
      selectedKandang === ""
        ? sortedData
        : sortedData.filter(
            (item) =>
              item.nama === selectedKandang
          );

    // 🔥 PAGINATION
    const totalPage =
      Math.ceil(filteredData.length / perPage);

    const start =
      (page - 1) * perPage;

    
    const currentData =
  filteredData.slice(start, start + perPage);
  // 🔥 WARNA STATUS UDARA
  const getColor = (kualitas = "") => {

    if (kualitas.includes("Baik"))
      return "bg-green-100 text-green-600";

    if (kualitas.includes("Normal"))
      return "bg-yellow-100 text-yellow-600";

    if (kualitas.includes("Buruk"))
      return "bg-red-100 text-red-600";

    return "bg-gray-100 text-gray-600";
  };

  return (
    <div className="flex">

      {/* SIDEBAR */}
      <SidebarOperator />

      {/* CONTENT */}
      <div className="flex-1 p-6">

        {/* HEADER */}
        <h1 className="text-xl font-bold">
          Data Sensor Operator
        </h1>

        <p className="text-gray-500 text-sm mb-4">
          Kelola dan lihat data sensor lingkungan
        </p>

              {/* PILIH KANDANG */}
<div className="mb-4">

  <select
    value={selectedKandang}
    onChange={(e) => {
      setSelectedKandang(
        e.target.value
      );

      setPage(1);
    }}
    className="border px-4 py-2 rounded-lg w-1/3"
  >

    <option value="">
      Semua Kandang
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
        {/* TABLE */}
        <div className="bg-white rounded-xl shadow overflow-hidden">

          <table className="w-full text-sm text-center">

            {/* HEAD */}
            <thead className="bg-gray-100">

              <tr>
                <th className="p-3">
                  Waktu
                </th>

                <th className="p-3">
                  Kandang
                </th>

                <th className="p-3">
                  Suhu
                </th>

                <th className="p-3">
                  Kelembaban
                </th>

                <th className="p-3">
                  Udara
                </th>

                <th className="p-3">
                  Status
                </th>
              </tr>

            </thead>

            {/* BODY */}
            <tbody>

              {/* 🔥 JIKA DATA KOSONG */}
              {currentData.length === 0 && (

                <tr>
                  <td
                    colSpan="6"
                    className="p-6 text-gray-500"
                  >
                    Belum ada data sensor
                  </td>
                </tr>

              )}

              {/* 🔥 DATA */}
              {currentData.map((d, i) => (

                <tr
                  key={i}
                  className="border-t hover:bg-gray-50"
                >

                  {/* WAKTU */}
                  <td className="p-3">
                    {d.waktu}
                  </td>

                  {/* KANDANG */}
                  <td className="p-3">
                    {d.nama}
                  </td>

                  {/* SUHU */}
                  <td className="p-3">
                    {d.suhu}°C
                  </td>

                  {/* KELEMBABAN */}
                  <td className="p-3">
                    {d.kelembaban}%
                  </td>

                  {/* KUALITAS */}
                  <td className="p-3">

                    <span
                      className={`px-3 py-1 rounded-full text-xs ${getColor(d.kualitas)}`}
                    >
                      {d.kualitas}
                    </span>

                  </td>

                  {/* STATUS */}
                  <td className="p-3">

                    <span
                      className={`px-3 py-1 rounded-full text-xs ${
                        d.aktif > 0
                          ? "bg-green-100 text-green-600"
                          : "bg-gray-200 text-gray-600"
                      }`}
                    >
                      {d.aktif > 0
                        ? "Aktif"
                        : "Tidak Aktif"}
                    </span>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

        {/* PAGINATION */}
        <div className="flex justify-center gap-2 mt-4">

          {/* PREV */}
          <button
            onClick={() =>
              setPage(
                Math.max(1, page - 1)
              )
            }
            className="px-3 py-1 border rounded"
          >
            {"<"}
          </button>

          {/* NUMBER */}
          {Array.from(
            { length: totalPage },
            (_, i) => i + 1
          ).map((p) => (

            <button
              key={p}
              onClick={() => setPage(p)}
              className={`px-3 py-1 rounded ${
                page === p
                  ? "bg-green-600 text-white"
                  : "border"
              }`}
            >
              {p}
            </button>

          ))}

          {/* NEXT */}
          <button
            onClick={() =>
              setPage(
                Math.min(
                  totalPage,
                  page + 1
                )
              )
            }
            className="px-3 py-1 border rounded"
          >
            {">"}
          </button>

        </div>

      </div>

    </div>
  );
}