import SidebarOperator from "../../components/SidebarOperator";
import PetaMapOperator from "../../components/PetaMapOperator";
import { useEffect, useState } from "react";

export default function PetaLokasiOperator() {

  const [data, setData] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("kandangData");

    if (saved) {
      setData(JSON.parse(saved));
    } else {

      // DATA DEFAULT JIKA LOCALSTORAGE KOSONG
      setData([
        {
          nama: "Kandang 1",
          latitude: -7.899,
          longitude: 112.667,
          status: "Aktif",
          jumlah: 10,
        },
        {
          nama: "Kandang 2",
          latitude: -7.902,
          longitude: 112.670,
          status: "Aktif",
          jumlah: 12,
        },
      ]);
    }
  }, []);

  return (
    <div className="flex">

      <SidebarOperator />

      <div className="flex-1 p-6 space-y-6">

        {/* HEADER */}
        <div>
          <h1 className="text-2xl font-bold">
            Peta Lokasi Kandang Operator
          </h1>

          <p className="text-gray-500 text-sm">
            Lihat persebaran kandang operator di area BBIB Singosari
          </p>
        </div>

        {/* CONTENT */}
        <div className="grid md:grid-cols-3 gap-6">

          {/* MAP */}
          <div className="md:col-span-2 bg-white p-4 rounded-xl shadow">

            <PetaMapOperator data={data} />

          </div>

          {/* LIST KANDANG */}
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