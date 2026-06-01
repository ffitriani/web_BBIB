import { useState } from "react";
import SidebarOperator from "../../components/SidebarOperator";

export default function ProfilOperator() {

  const [nama, setNama] = useState("Operator BBIB");
  const [username, setUsername] = useState("operatorbbib");
  const [email, setEmail] = useState("operator@bbib.go.id");
  const [password, setPassword] = useState("12345678");

  const [foto, setFoto] = useState(
    "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
  );

  // GANTI FOTO
  const handleFotoChange = (e) => {

    const file = e.target.files[0];

    if (file) {

      const imageUrl =
        URL.createObjectURL(file);

      setFoto(imageUrl);
    }
  };

  // SIMPAN
  const handleSave = () => {

    alert(
      "Perubahan Profil Operator berhasil disimpan"
    );

    console.log({
      nama,
      username,
      email,
      password,
    });
  };

  return (

    <div className="flex bg-gray-100 min-h-screen">

      {/* SIDEBAR */}
      <SidebarOperator />

      {/* CONTENT */}
      <div className="flex-1 p-6">

        {/* CARD */}
        <div className="bg-white rounded-3xl shadow-md p-6 max-w-5xl mx-auto">

          {/* HEADER */}
          <div className="mb-6">

            <h1 className="text-3xl font-bold text-gray-800">
              Profil Operator
            </h1>

            <p className="text-gray-500 text-sm mt-1">
              Kelola informasi akun operator
            </p>

          </div>

          {/* CONTENT */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {/* FORM */}
            <div className="md:col-span-2">

              {/* NAMA */}
              <div className="mb-4">

                <label className="block text-sm text-gray-600 mb-2">
                  Nama Lengkap
                </label>

                <input
                  type="text"
                  value={nama}
                  onChange={(e) =>
                    setNama(e.target.value)
                  }
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
                />

              </div>

              {/* USERNAME */}
              <div className="mb-4">

                <label className="block text-sm text-gray-600 mb-2">
                  Username
                </label>

                <input
                  type="text"
                  value={username}
                  onChange={(e) =>
                    setUsername(e.target.value)
                  }
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
                />

              </div>

              {/* EMAIL */}
              <div className="mb-4">

                <label className="block text-sm text-gray-600 mb-2">
                  Email
                </label>

                <input
                  type="email"
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
                />

              </div>

              {/* PASSWORD */}
              <div className="mb-6">

                <label className="block text-sm text-gray-600 mb-2">
                  Password
                </label>

                <input
                  type="password"
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
                />

              </div>

              {/* BUTTON */}
              <button
                onClick={handleSave}
                className="bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-xl font-semibold shadow-md transition"
              >
                Simpan Perubahan
              </button>

            </div>

            {/* FOTO */}
            <div className="flex flex-col items-center justify-start">

              <div className="w-40 h-40 rounded-full bg-gray-200 overflow-hidden shadow-md border-4 border-green-100">

                <img
                  src={foto}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />

              </div>

              {/* BUTTON FOTO */}
              <label className="mt-5 cursor-pointer bg-green-100 hover:bg-green-200 text-green-700 px-5 py-2 rounded-xl text-sm font-semibold transition">

                Ganti Foto

                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFotoChange}
                  className="hidden"
                />

              </label>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}