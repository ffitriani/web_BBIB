import { useState, useEffect } from "react";
import { kandangData } from "../../data/kandangData";
import SidebarOperator from "../../components/SidebarOperator";
import { Pencil, Trash2, Plus, X } from "lucide-react";

export default function DataKandangoperator() {
  const [page, setPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [editIndex, setEditIndex] = useState(null);

  // 🔥 AMBIL DATA DARI LOCAL STORAGE
  const [data, setData] = useState(() => {
    const saved =
      localStorage.getItem("dataKandang")

    if (saved) {
      return JSON.parse(saved);
    }

    return kandangData;
  });

  // 🔥 FORM
  const [form, setForm] = useState({
    id: "",
    nama: "",
    lokasi: "",
    latitude: "",
    longitude: "",
    jumlah: "",
    status: "Aktif",
  });

  // 🔥 SIMPAN OTOMATIS KE LOCAL STORAGE
  useEffect(() => {
    localStorage.setItem(
      "dataKandang",
      JSON.stringify(data)
    );
  }, [data]);

  // 🔥 HANDLE INPUT
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // 🔥 HANDLE SUBMIT
  const handleSubmit = (e) => {
    e.preventDefault();

    const newData = {
      ...form,

      jumlah: Number(form.jumlah),

      latitude: parseFloat(form.latitude),

      longitude: parseFloat(form.longitude),
    };

    // 🔥 EDIT DATA
    if (editIndex !== null) {
      const updated = [...data];

      updated[editIndex] = newData;

      setData(updated);
    } else {
      // 🔥 DATA BARU MASUK KE PALING ATAS
      setData([newData, ...data]);
    }

    // 🔥 RESET FORM
    setForm({
      id: "",
      nama: "",
      lokasi: "",
      latitude: "",
      longitude: "",
      jumlah: "",
      status: "Aktif",
    });

    setEditIndex(null);
    setShowModal(false);
  };

  // 🔥 EDIT
  const handleEdit = (index) => {
    setForm(data[index]);

    setEditIndex(index);

    setShowModal(true);
  };

  // 🔥 DELETE
  const handleDelete = (index) => {
    const filtered =
      data.filter((_, i) => i !== index);

    setData(filtered);
  };

  // 🔥 PAGINATION
  const perPage = 5;

  const start =
    (page - 1) * perPage;

  const currentData =
    data.slice(start, start + perPage);

  const totalPage =
    Math.ceil(data.length / perPage);

  return (
    <div className="flex bg-gray-100 min-h-screen">

      {/* SIDEBAR */}
      <SidebarOperator />

      {/* CONTENT */}
      <div className="flex-1 p-6">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-6">

          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              Data Kandang
            </h1>

            <p className="text-gray-500">
              Kelola informasi kandang ternak
            </p>
          </div>

          {/* BUTTON TAMBAH */}
          <button
            onClick={() => {
              setShowModal(true);
              setEditIndex(null);
            }}
            className="bg-green-700 hover:bg-green-800 text-white px-4 py-3 rounded-xl flex items-center gap-2 shadow-md"
          >
            <Plus size={18} />
            Tambah Kandang
          </button>

        </div>

        {/* TABLE */}
        <div className="overflow-x-auto bg-white rounded-2xl shadow-md border border-gray-200">

          <table className="w-full text-sm text-gray-700">

            {/* HEADER TABLE */}
            <thead className="bg-gray-100">

              <tr>

                <th className="py-5 px-4 text-center font-bold">
                  ID
                </th>

                <th className="py-5 px-4 text-center font-bold">
                  Nama
                </th>

                <th className="py-5 px-4 text-center font-bold">
                  Lokasi
                </th>

                <th className="py-5 px-4 text-center font-bold">
                  Latitude
                </th>

                <th className="py-5 px-4 text-center font-bold">
                  Longitude
                </th>

                <th className="py-5 px-4 text-center font-bold">
                  Jumlah
                </th>

                <th className="py-5 px-4 text-center font-bold">
                  Status
                </th>

                <th className="py-5 px-4 text-center font-bold">
                  Aksi
                </th>

              </tr>

            </thead>

            {/* BODY TABLE */}
            <tbody>

              {currentData.length === 0 && (
                <tr>
                  <td
                    colSpan="8"
                    className="text-center py-10 text-gray-500"
                  >
                    Belum ada data kandang
                  </td>
                </tr>
              )}

              {currentData.map((item, index) => (

                <tr
                  key={index}
                  className="border-b hover:bg-gray-50 transition"
                >

                  <td className="py-5 px-4 text-center">
                    {item.id}
                  </td>

                  <td className="py-5 px-4 text-center">
                    {item.nama}
                  </td>

                  <td className="py-5 px-4 text-center">
                    {item.lokasi}
                  </td>

                  <td className="py-5 px-4 text-center">
                    {item.latitude}
                  </td>

                  <td className="py-5 px-4 text-center">
                    {item.longitude}
                  </td>

                  <td className="py-5 px-4 text-center">
                    {item.jumlah}
                  </td>

                  {/* STATUS */}
                  <td className="py-5 px-4 text-center">

                    <span
                      className={`px-4 py-2 rounded-xl text-sm font-semibold inline-block
                      ${
                        item.status === "Aktif"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {item.status}
                    </span>

                  </td>

                  {/* AKSI */}
                  <td className="py-5 px-4">

                    <div className="flex justify-center items-center gap-4">

                      {/* EDIT */}
                      <button
                        onClick={() =>
                          handleEdit(start + index)
                        }
                        className="text-blue-600 hover:scale-110 transition"
                      >
                        <Pencil size={20} />
                      </button>

                      {/* DELETE */}
                      <button
                        onClick={() =>
                          handleDelete(start + index)
                        }
                        className="text-red-600 hover:scale-110 transition"
                      >
                        <Trash2 size={20} />
                      </button>

                    </div>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

        {/* PAGINATION */}
        <div className="flex justify-center gap-2 mt-6">

          {Array.from(
            { length: totalPage },
            (_, i) => i + 1
          ).map((p) => (

            <button
              key={p}
              onClick={() => setPage(p)}
              className={`px-4 py-2 rounded-lg ${
                page === p
                  ? "bg-green-700 text-white"
                  : "bg-white border"
              }`}
            >
              {p}
            </button>

          ))}

        </div>

      </div>

      {/* MODAL */}
      {showModal && (

        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

          <div className="bg-white p-5 rounded-2xl w-[400px] max-h-[90vh] overflow-y-auto relative">

            {/* CLOSE */}
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4"
            >
              <X />
            </button>

            {/* TITLE */}
            <h2 className="text-xl font-bold mb-5">

              {editIndex !== null
                ? "Edit Kandang"
                : "Tambah Kandang"}

            </h2>

            {/* FORM */}
            <form
              onSubmit={handleSubmit}
              className="space-y-4"
            >

              {/* ID */}
              <div>
                <label className="block mb-2 font-medium text-gray-700">
                  ID
                </label>

                <input
                  type="text"
                  name="id"
                  value={form.id}
                  onChange={handleChange}
                  placeholder="Masukkan ID"
                  className="w-full border border-gray-300 p-3 rounded-xl"
                  required
                />
              </div>

              {/* NAMA */}
              <div>
                <label className="block mb-2 font-medium text-gray-700">
                  Nama Kandang
                </label>

                <input
                  type="text"
                  name="nama"
                  value={form.nama}
                  onChange={handleChange}
                  placeholder="Masukkan Nama Kandang"
                  className="w-full border border-gray-300 p-3 rounded-xl"
                  required
                />
              </div>

              {/* LOKASI */}
              <div>
                <label className="block mb-2 font-medium text-gray-700">
                  Lokasi
                </label>

                <input
                  type="text"
                  name="lokasi"
                  value={form.lokasi}
                  onChange={handleChange}
                  placeholder="Masukkan Lokasi"
                  className="w-full border border-gray-300 p-3 rounded-xl"
                  required
                />
              </div>

              {/* LATITUDE */}
              <div>
                <label className="block mb-2 font-medium text-gray-700">
                  Latitude
                </label>

                <input
                  type="text"
                  name="latitude"
                  value={form.latitude}
                  onChange={handleChange}
                  placeholder="-7.899"
                  className="w-full border border-gray-300 p-3 rounded-xl"
                  required
                />
              </div>

              {/* LONGITUDE */}
              <div>
                <label className="block mb-2 font-medium text-gray-700">
                  Longitude
                </label>

                <input
                  type="text"
                  name="longitude"
                  value={form.longitude}
                  onChange={handleChange}
                  placeholder="112.667"
                  className="w-full border border-gray-300 p-3 rounded-xl"
                  required
                />
              </div>

              {/* JUMLAH */}
              <div>
                <label className="block mb-2 font-medium text-gray-700">
                  Jumlah
                </label>

                <input
                  type="number"
                  name="jumlah"
                  value={form.jumlah}
                  onChange={handleChange}
                  placeholder="Masukkan Jumlah"
                  className="w-full border border-gray-300 p-3 rounded-xl"
                  required
                />
              </div>

              {/* STATUS */}
              <div>
                <label className="block mb-2 font-medium text-gray-700">
                  Status
                </label>

                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  className="w-full border border-gray-300 p-3 rounded-xl"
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
              <button
                type="submit"
                className="w-full bg-green-700 hover:bg-green-800 text-white py-3 rounded-xl font-semibold"
              >
                {editIndex !== null
                  ? "Update"
                  : "Simpan"}
              </button>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}