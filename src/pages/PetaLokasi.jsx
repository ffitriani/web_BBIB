import Sidebar from "../components/Sidebar";
import PetaLokasiMap from "../components/PetaLokasiMap";
import { useEffect, useState } from "react";

export default function PetaLokasi() {

  const [data, setData] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("kandangData");

    if (saved) {
      setData(JSON.parse(saved));
    }
  }, []);

  return (
    <div className="flex">

      <Sidebar />

      <div className="flex-1 p-6 space-y-6">

        <div>
          <h1 className="text-2xl font-bold">
            Peta Lokasi Kandang
          </h1>

          <p className="text-gray-500 text-sm">
            Lihat persebaran kandang di area BBIB Singosari
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">

          {/* MAP */}
          <div className="md:col-span-2 bg-white p-4 rounded-xl shadow">

            <PetaLokasiMap data={data} />

          </div>

          {/* LIST */}
          <div className="bg-white p-4 rounded-xl shadow space-y-3">

            {data.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-2"
              >
                <span>
                {item.status === "Aktif" ? "🟢" : "🔴"}
              </span>

              <span>
                {item.nama} - {item.status}
              </span>
              </div>
            ))}

          </div>

        </div>

      </div>
    </div>
  );
}