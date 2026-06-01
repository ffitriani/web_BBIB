import { useState } from "react";
import SidebarOperator from "../../components/SidebarOperator";
import ExcelJS from "exceljs";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export default function LaporanDataSensorOperator() {

  const semuaData = [
    { kandang: "Kandang hospital", suhu: "30.2", kelembaban: "67", status: "Baik" },
    { kandang: "Kandang 4", suhu: "29.7", kelembaban: "64", status: "Baik" },
    { kandang: "Kandang 5", suhu: "31.4", kelembaban: "72", status: "Warning" },
    { kandang: "Kandang 6", suhu: "30.0", kelembaban: "69", status: "Baik" },
    { kandang: "Kandang 7", suhu: "32.1", kelembaban: "75", status: "Warning" },
    { kandang: "Kandang 8", suhu: "29.5", kelembaban: "65", status: "Baik" },
    { kandang: "Kandang 10", suhu: "30.4", kelembaban: "66", status: "Baik" },
    { kandang: "Kandang 11", suhu: "31.8", kelembaban: "73", status: "Warning" },
    { kandang: "Kandang 12", suhu: "29.9", kelembaban: "64", status: "Baik" },
    { kandang: "Kandang 13", suhu: "30.3", kelembaban: "68", status: "Baik" },
    { kandang: "Kandang 14", suhu: "31.2", kelembaban: "71", status: "Warning" },
    { kandang: "Kandang 15", suhu: "29.8", kelembaban: "63", status: "Baik" },
    { kandang: "Kandang 16", suhu: "30.5", kelembaban: "67", status: "Baik" },
    { kandang: "Kandang 17", suhu: "32.0", kelembaban: "74", status: "Warning" },
    { kandang: "Kandang 18", suhu: "29.6", kelembaban: "65", status: "Baik" },
    { kandang: "Kandang 19", suhu: "56", kelembaban: "55", status: "Buruk" },
  ];

  const [pilihKandang, setPilihKandang] = useState("Semua Kandang");
  const [dataKandang, setDataKandang] = useState(semuaData);

  // PAGINATION
  const [currentPage, setCurrentPage] = useState(1);

  const dataPerPage = 6;

  const indexLastData = currentPage * dataPerPage;
  const indexFirstData = indexLastData - dataPerPage;

  const currentData = dataKandang.slice(
    indexFirstData,
    indexLastData
  );

  const totalPages = Math.ceil(
    dataKandang.length / dataPerPage
  );

  // ================= FILTER DATA =================
  const tampilkanData = () => {

    setCurrentPage(1);

    if (pilihKandang === "Semua Kandang") {
      setDataKandang(semuaData);
    } else {

      const hasilFilter = semuaData.filter(
        (item) => item.kandang === pilihKandang
      );

      setDataKandang(hasilFilter);
    }
  };

  // ================= DOWNLOAD EXCEL =================
  const downloadExcel = async () => {

    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet("Laporan Sensor Operator");

    sheet.columns = [
      { header: "Kandang", key: "kandang", width: 20 },
      { header: "Suhu", key: "suhu", width: 10 },
      { header: "Kelembaban", key: "kelembaban", width: 15 },
      { header: "Status", key: "status", width: 15 },
    ];

    dataKandang.forEach((item) => {
      sheet.addRow(item);
    });

    const buffer = await workbook.xlsx.writeBuffer();

    const blob = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "laporan-data-sensor-operator.xlsx";
    a.click();
  };

  // ================= DOWNLOAD PDF =================
  const downloadPDF = () => {

    const doc = new jsPDF();

    doc.text("Laporan Data Sensor Operator", 14, 10);

    const tableColumn = [
      "Kandang",
      "Suhu",
      "Kelembaban",
      "Status",
    ];

    const tableRows = dataKandang.map((item) => [
      item.kandang,
      item.suhu + "°C",
      item.kelembaban + "%",
      item.status,
    ]);

    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 20,
    });

    doc.save("laporan-data-sensor-operator.pdf");
  };

  return (
    <div className="flex bg-gray-100 min-h-screen">

      <SidebarOperator />

      <div className="flex-1 p-6">

        {/* FILTER */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-200 mb-6">

          <h2 className="text-2xl font-bold text-gray-800">
            Laporan Data Sensor Operator
          </h2>

          <p className="text-gray-500 text-sm mt-1 mb-5">
            Unduh dan cetak laporan data lingkungan operator
          </p>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

            {/* PILIH KANDANG */}
            <div>
              <label className="text-sm text-gray-600 mb-1 block">
                Pilih Kandang
              </label>

              <select
                value={pilihKandang}
                onChange={(e) => setPilihKandang(e.target.value)}
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
              >
                <option>Semua Kandang</option>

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

            {/* TANGGAL MULAI */}
            <div>
              <label className="text-sm text-gray-600 mb-1 block">
                Tanggal Mulai
              </label>

              <input
                type="date"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            {/* TANGGAL AKHIR */}
            <div>
              <label className="text-sm text-gray-600 mb-1 block">
                Tanggal Akhir
              </label>

              <input
                type="date"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            {/* BUTTON */}
            <div className="flex items-end">

              <button
                onClick={tampilkanData}
                className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold shadow-md transition"
              >
                Tampilkan
              </button>

            </div>

          </div>
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white">

          <table className="w-full border-collapse">

            <thead className="bg-green-600 text-white">
              <tr>
                <th className="px-4 py-4 text-left">Kandang</th>
                <th className="px-4 py-4 text-center">Suhu</th>
                <th className="px-4 py-4 text-center">Kelembaban</th>
                <th className="px-4 py-4 text-center">Status</th>
              </tr>
            </thead>

            <tbody>

              {currentData.map((item, index) => (
                <tr
                  key={index}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="px-4 py-4">
                    {item.kandang}
                  </td>

                  <td className="px-4 py-4 text-center">
                    {item.suhu}°C
                  </td>

                  <td className="px-4 py-4 text-center">
                    {item.kelembaban}%
                  </td>

                  <td className="px-4 py-4 text-center">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        item.status === "Baik"
                          ? "bg-green-100 text-green-700"
                          : item.status === "Warning"
                          ? "bg-red-100 text-red-700"
                          : "bg-red-100 text-red-500"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>

                </tr>
              ))}

            </tbody>

          </table>

          {/* PAGINATION */}
          <div className="flex justify-center items-center gap-3 py-6">

            {/* PREV */}
            <button
              onClick={() =>
                currentPage > 1 &&
                setCurrentPage(currentPage - 1)
              }
              className="w-12 h-12 border rounded-lg text-xl hover:bg-gray-100"
            >
              &lt;
            </button>

            {/* PAGE NUMBER */}
            {[...Array(totalPages)].map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPage(index + 1)}
                className={`w-12 h-12 rounded-lg font-semibold ${
                  currentPage === index + 1
                    ? "bg-green-600 text-white"
                    : "border hover:bg-gray-100"
                }`}
              >
                {index + 1}
              </button>
            ))}

            {/* NEXT */}
            <button
              onClick={() =>
                currentPage < totalPages &&
                setCurrentPage(currentPage + 1)
              }
              className="w-12 h-12 border rounded-lg text-xl hover:bg-gray-100"
            >
              &gt;
            </button>

          </div>

        </div>

        {/* BUTTON DOWNLOAD */}
        <div className="flex justify-end gap-4 mt-6">

          <button
            onClick={downloadExcel}
            className="bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-xl font-semibold shadow-md"
          >
            Download Excel
          </button>

          <button
            onClick={downloadPDF}
            className="bg-green-800 hover:bg-green-900 text-white px-5 py-3 rounded-xl font-semibold shadow-md"
          >
            Download PDF
          </button>

        </div>

      </div>
    </div>
  );
}