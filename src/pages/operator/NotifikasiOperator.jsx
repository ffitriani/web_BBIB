import SidebarOperator from "../../components/SidebarOperator";

export default function NotifikasiOperator() {

  const dataNotifikasi = [
    {
      judul: "Suhu tinggi terdeteksi di Kandang 2",
      waktu: "Hari ini, 08:45",
      status: "Warning",
    },
    {
      judul: "Kelembaban rendah di Kandang 5",
      waktu: "Kemarin, 14:20",
      status: "Perhatian",
    },
    {
      judul: "Sensor Kandang 7 tidak stabil",
      waktu: "10 Mei 2026, 09:10",
      status: "Warning",
    },
    {
      judul: "Semua sensor kandang normal",
      waktu: "9 Mei 2026, 07:50",
      status: "Normal",
    },
  ];

  const getColor = (status) => {

    if (status === "Normal") {
      return {
        bg: "bg-green-100",
        text: "text-green-700",
        icon: "🟢",
      };
    }

    if (status === "Perhatian") {
      return {
        bg: "bg-orange-100",
        text: "text-orange-700",
        icon: "⚠️",
      };
    }

    return {
      bg: "bg-red-100",
      text: "text-red-700",
      icon: "🚨",
    };
  };

  return (
    <div className="flex bg-gray-100 min-h-screen">

      {/* SIDEBAR OPERATOR */}
      <SidebarOperator />

      {/* CONTENT */}
      <div className="flex-1 p-6">

        <div className="bg-white rounded-2xl shadow-md p-6">

          {/* HEADER */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-800">
              Notifikasi Operator
            </h1>

            <p className="text-gray-500 text-sm mt-1">
              Monitoring peringatan sistem kandang
            </p>
          </div>

          {/* LIST NOTIFIKASI */}
          <div className="space-y-4">

            {dataNotifikasi.map((item, index) => {

              const warna = getColor(item.status);

              return (
                <div
                  key={index}
                  className="flex items-center justify-between bg-gray-50 border border-gray-200 rounded-2xl p-4"
                >

                  {/* KIRI */}
                  <div className="flex items-start gap-3">

                    <div className="text-2xl">
                      {warna.icon}
                    </div>

                    <div>
                      <h3 className="font-semibold text-gray-800">
                        {item.judul}
                      </h3>

                      <p className="text-sm text-gray-500 mt-1">
                        {item.waktu}
                      </p>
                    </div>

                  </div>

                  {/* STATUS */}
                  <div className={`${warna.bg} ${warna.text} px-4 py-2 rounded-full text-sm font-semibold`}>
                    {item.status}
                  </div>

                </div>
              );
            })}

          </div>

          {/* BUTTON */}
          <div className="mt-6 flex justify-end">

            <button className="bg-green-700 hover:bg-green-800 text-white px-5 py-3 rounded-xl font-semibold shadow-md transition">
              Bersihkan Semua
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}