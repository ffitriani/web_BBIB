import { useNavigate } from 'react-router-dom'

function Home() {

  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gray-100">

      {/* HERO */}
      <div className="bg-green-800 text-white py-20 px-10">

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">

          <div>

            <h1 className="text-5xl font-bold mb-6 leading-tight ">
              Sistem Informasi
              Monitoring Kandang
              Ternak Berbasis Web
            </h1>

            <p className="text-lg mb-6 text-gray-200">
              Website ini digunakan untuk memantau kondisi lingkungan kandang
              seperti suhu, kelembaban, status kandang, serta lokasi kandang
              pada BBIB Singosari secara realtime dan terstruktur.
            </p>

            <button
              onClick={() => navigate('/login')}
              className="bg-white text-green-800 px-6 py-3 rounded-2xl font-bold hover:scale-105 transition"
            >
                Masuk Ke Sistem
            </button>

          </div>

          <div>

            <img
              src="https://images.unsplash.com/photo-1516467508483-a7212febe31a?q=80&w=1200&auto=format&fit=crop"
              alt="Kandang"
              className="rounded-3xl shadow-2xl w-full h-[400px] object-cover"
            />

            </div>

        </div>

      </div>

      {/* INFORMASI */}
      <div className="max-w-7xl mx-auto py-16 px-6">

        <h1 className="text-4xl font-bold text-center mb-12">
          Informasi Sistem
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* SUHU */}
          <div className="bg-white p-8 rounded-3xl shadow-lg hover:scale-105 transition">

            <div className="text-5xl mb-5">
              🌡️
            </div>

            <h2 className="text-2xl font-bold mb-4">
              Monitoring Suhu
            </h2>

            <p className="text-gray-600 leading-relaxed">
              Sistem dapat membantu pemantauan suhu kandang agar kondisi ternak
              tetap stabil dan aman.
               </p>

          </div>

          {/* KELEMBABAN */}
          <div className="bg-white p-8 rounded-3xl shadow-lg hover:scale-105 transition">

            <div className="text-5xl mb-5">
              💧
            </div>

            <h2 className="text-2xl font-bold mb-4">
              Monitoring Kelembaban
            </h2>

            <p className="text-gray-600 leading-relaxed">
              Sistem membantu mengetahui kondisi kelembaban kandang untuk menjaga
              kesehatan dan kenyamanan ternak.
            </p>
             </div>

          {/* STATUS */}
          <div className="bg-white p-8 rounded-3xl shadow-lg hover:scale-105 transition">

            <div className="text-5xl mb-5">
              ⚠️
            </div>

            <h2 className="text-2xl font-bold mb-4">
              Status & Peringatan
            </h2>

            <p className="text-gray-600 leading-relaxed">
              Sistem memberikan notifikasi apabila kondisi kandang berada dalam
              keadaan bahaya atau tidak normal.
            </p>

          </div>

           </div>

      </div>

      {/* TENTANG */}
      <div className="bg-white py-16 px-6">

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

          <div>

            <img
              src="https://images.unsplash.com/photo-1500595046743-cd271d694d30?q=80&w=1200&auto=format&fit=crop"
              alt="Peternakan"
              className="rounded-3xl shadow-xl w-full h-[350px] object-cover"
            />

          </div>

          <div>

            <h1 className="text-4xl font-bold mb-6">
              Tentang Website
            </h1>

            <p className="text-gray-700 leading-relaxed text-lg mb-5">
              Website monitoring kandang ini dibuat untuk membantu proses
              pemantauan kondisi lingkungan kandang ternak secara lebih modern,
              cepat, dan efisien.
            </p>

            <p className="text-gray-700 leading-relaxed text-lg">
              Sistem ini mendukung pengelolaan data kandang, suhu, kelembaban,
              lokasi kandang, grafik monitoring, serta status peringatan.
            </p>

          </div>

        </div>

          </div>

      {/* FOOTER */}
      <div className="bg-green-900 text-white text-center py-5">

        <p>
          © 2026 BBIB Singosari - Sistem Monitoring Kandang
        </p>

      </div>

    </div>
  )
}

export default Home