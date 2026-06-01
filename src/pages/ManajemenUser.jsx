import { useState } from "react";
import Sidebar from "../components/Sidebar";

import {
  Users,
  UserPlus,
  Pencil,
  Trash2,
  Search,
  X,
} from "lucide-react";

export default function ManajemenUser() {

  const [search, setSearch] = useState("");

  const [showModal, setShowModal] = useState(false);

  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    nama: "",
    email: "",
    role: "",
    status: "Aktif",
  });

  // DATA USER
  const [users, setUsers] = useState([
    {
      id: 1,
      nama: "Admin BBIB",
      email: "admin@bbib.com",
      role: "Admin",
      status: "Aktif",
    },
    {
      id: 2,
      nama: "Operator Kandang",
      email: "operator@bbib.com",
      role: "Operator",
      status: "Aktif",
    },
    {
      id: 3,
      nama: "Petugas Monitoring",
      email: "monitoring@bbib.com",
      role: "Petugas",
      status: "Nonaktif",
    },
  ]);

  // SEARCH
  const filteredUsers = users.filter((user) =>
    user.nama.toLowerCase().includes(search.toLowerCase())
  );

  // TAMBAH / EDIT USER
  const handleSubmit = () => {

    if (
      form.nama === "" ||
      form.email === "" ||
      form.role === ""
    ) {
      alert("Semua data wajib diisi!");
      return;
    }

    if (editId) {

      // EDIT
      setUsers(
        users.map((user) =>
          user.id === editId
            ? { ...user, ...form }
            : user
        )
      );

      alert("User berhasil diupdate");

    } else {

      // TAMBAH
      const newUser = {
        id: Date.now(),
        ...form,
      };

      setUsers([...users, newUser]);

      alert("User berhasil ditambahkan");
    }

    // RESET FORM
    setForm({
      nama: "",
      email: "",
      role: "",
      status: "Aktif",
    });

    setEditId(null);

    setShowModal(false);
  };

  // EDIT USER
  const handleEdit = (user) => {

    setForm({
      nama: user.nama,
      email: user.email,
      role: user.role,
      status: user.status,
    });

    setEditId(user.id);

    setShowModal(true);
  };

  // HAPUS USER
  const handleDelete = (id) => {

    const confirmDelete = window.confirm(
      "Yakin ingin menghapus user ini?"
    );

    if (confirmDelete) {
      setUsers(users.filter((user) => user.id !== id));
    }
  };

  return (

    <div className="flex bg-gray-100 min-h-screen">

      {/* SIDEBAR */}
      <Sidebar />

      {/* CONTENT */}
      <div className="flex-1 p-6">

        {/* HEADER */}
        <div className="flex items-center justify-between mb-6">

          <div>

            <h1 className="text-3xl font-bold text-gray-800">
              Manajemen User
            </h1>

            <p className="text-gray-500 mt-1">
              Kelola akun pengguna sistem monitoring
            </p>

          </div>

          {/* BUTTON TAMBAH */}
          <button
            onClick={() => {
              setShowModal(true);
              setEditId(null);

              setForm({
                nama: "",
                email: "",
                role: "",
                status: "Aktif",
              });
            }}
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-2xl shadow-lg transition"
          >

            <UserPlus size={20} />

            Tambah User

          </button>

        </div>

        {/* CARD */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">

          {/* TOTAL USER */}
          <div className="bg-white rounded-2xl p-5 shadow">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-gray-500">
                  Total User
                </p>

                <h2 className="text-3xl font-bold mt-2">
                  {users.length}
                </h2>

              </div>

              <div className="bg-green-100 p-4 rounded-2xl">

                <Users
                  className="text-green-600"
                  size={28}
                />

              </div>

            </div>

          </div>

          {/* USER AKTIF */}
          <div className="bg-white rounded-2xl p-5 shadow">

            <p className="text-gray-500">
              User Aktif
            </p>

            <h2 className="text-3xl font-bold mt-2 text-green-600">

              {
                users.filter(
                  (u) => u.status === "Aktif"
                ).length
              }

            </h2>

          </div>

          {/* ADMIN SISTEM */}
          <div className="bg-white rounded-2xl p-5 shadow">

            <p className="text-gray-500">
              Admin Sistem
            </p>

            <h2 className="text-3xl font-bold mt-2 text-blue-600">

              {
                users.filter(
                  (u) => u.role === "Admin"
                ).length
              }

            </h2>

          </div>

        </div>

        {/* SEARCH */}
        <div className="bg-white rounded-2xl shadow p-3 mb-6 w-[320px]">

          <div className="flex items-center gap-2 border rounded-xl px-3 py-2">

            <Search
              size={18}
              className="text-gray-400"
            />

            <input
              type="text"
              placeholder="Cari user..."
              className="w-full outline-none text-sm"
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

          </div>

        </div>

        {/* TABLE */}
        <div className="bg-white rounded-2xl shadow overflow-hidden">

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead className="bg-green-600 text-white">

                <tr>

                  <th className="text-left px-6 py-4">
                    No
                  </th>

                  <th className="text-left px-6 py-4">
                    Nama
                  </th>

                  <th className="text-left px-6 py-4">
                    Email
                  </th>

                  <th className="text-left px-6 py-4">
                    Role
                  </th>

                  <th className="text-left px-6 py-4">
                    Status
                  </th>

                  <th className="text-center px-6 py-4">
                    Aksi
                  </th>

                </tr>

              </thead>

              <tbody>

                {filteredUsers.map((user, index) => (

                  <tr
                    key={user.id}
                    className="border-b hover:bg-gray-50"
                  >

                    <td className="px-6 py-4">
                      {index + 1}
                    </td>

                    <td className="px-6 py-4 font-medium">
                      {user.nama}
                    </td>

                    <td className="px-6 py-4">
                      {user.email}
                    </td>

                    <td className="px-6 py-4">

                      <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">

                        {user.role}

                      </span>

                    </td>

                    <td className="px-6 py-4">

                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium
                        
                        ${
                          user.status === "Aktif"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }
                        
                        `}
                      >

                        {user.status}

                      </span>

                    </td>

                    {/* AKSI */}
                    <td className="px-6 py-4">

                      <div className="flex justify-center gap-3">

                        {/* EDIT */}
                        <button
                          onClick={() => handleEdit(user)}
                          className="bg-yellow-100 hover:bg-yellow-200 text-yellow-700 p-2 rounded-xl"
                        >

                          <Pencil size={18} />

                        </button>

                        {/* DELETE */}
                        <button
                          onClick={() =>
                            handleDelete(user.id)
                          }
                          className="bg-red-100 hover:bg-red-200 text-red-700 p-2 rounded-xl"
                        >

                          <Trash2 size={18} />

                        </button>

                      </div>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </div>

      {/* MODAL */}
      {showModal && (

        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

          <div className="bg-white rounded-3xl p-6 w-[400px] shadow-2xl">

            {/* HEADER MODAL */}
            <div className="flex items-center justify-between mb-5">

              <h2 className="text-2xl font-bold">

                {editId
                  ? "Edit User"
                  : "Tambah User"}

              </h2>

              <button
                onClick={() =>
                  setShowModal(false)
                }
              >

                <X />

              </button>

            </div>

            {/* FORM */}
            <div className="flex flex-col gap-4">

              {/* NAMA */}
              <input
                type="text"
                placeholder="Nama"
                className="border rounded-xl px-4 py-3 outline-none"
                value={form.nama}
                onChange={(e) =>
                  setForm({
                    ...form,
                    nama: e.target.value,
                  })
                }
              />

              {/* EMAIL */}
              <input
                type="email"
                placeholder="Email"
                className="border rounded-xl px-4 py-3 outline-none"
                value={form.email}
                onChange={(e) =>
                  setForm({
                    ...form,
                    email: e.target.value,
                  })
                }
              />

              {/* ROLE */}
              <select
                className="border rounded-xl px-4 py-3 outline-none"
                value={form.role}
                onChange={(e) =>
                  setForm({
                    ...form,
                    role: e.target.value,
                  })
                }
              >

                <option value="">
                  Pilih Role
                </option>

                <option value="Admin">
                  Admin
                </option>

                <option value="Operator">
                  Operator
                </option>

                <option value="Petugas">
                  Petugas
                </option>

              </select>

              {/* STATUS */}
              <select
                className="border rounded-xl px-4 py-3 outline-none"
                value={form.status}
                onChange={(e) =>
                  setForm({
                    ...form,
                    status: e.target.value,
                  })
                }
              >

                <option value="Aktif">
                  Aktif
                </option>

                <option value="Nonaktif">
                  Nonaktif
                </option>

              </select>

              {/* BUTTON SIMPAN */}
              <button
                onClick={handleSubmit}
                className="bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold transition"
              >

                {editId
                  ? "Update User"
                  : "Simpan User"}

              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}