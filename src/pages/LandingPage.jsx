import { useNavigate } from "react-router-dom";

export default function LandingPage() {

  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        background: "linear-gradient(to right, #e8f5e9, #ffffff)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px",
        fontFamily: "Arial, sans-serif",
      }}
    >

      {/* CONTAINER */}
      <div
        style={{
          width: "100%",
          maxWidth: "1400px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "50px",
          flexWrap: "nowrap",
        }}
      >

        {/* ================= LEFT ================= */}
        <div
          style={{
            flex: 1,
            minWidth: "350px",
          }}
        >

          {/* LOGO */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "15px",
              marginBottom: "25px",
            }}
          >
            <img
              src="https://cdn-icons-png.flaticon.com/512/1998/1998610.png"
              alt="logo"
              style={{
                width: "70px",
                height: "70px",
              }}
            />

            <div>
              <h2
                style={{
                  margin: 0,
                  color: "#1b5e20",
                  fontSize: "28px",
                }}
              >
                BBIB SINGOSARI
              </h2>

              <p
                style={{
                  margin: 0,
                  color: "#666",
                  fontSize: "16px",
                }}
              >
                Balai Besar Inseminasi Buatan
              </p>
            </div>
          </div>

          {/* LABEL */}
          <div
            style={{
              background: "#c8e6c9",
              display: "inline-block",
              padding: "10px 18px",
              borderRadius: "30px",
              color: "#1b5e20",
              fontWeight: "bold",
              marginBottom: "25px",
            }}
          >
            SISTEM INFORMASI PEMANTAUAN TERNAK
          </div>

          {/* JUDUL */}
          <h1
            style={{
              fontSize: "52px",
              lineHeight: "1.2",
              color: "#222",
              marginBottom: "25px",
            }}
          >
            Monitoring Kondisi
            Lingkungan Kandang
          </h1>

          {/* DESKRIPSI */}
          <p
            style={{
              fontSize: "18px",
              lineHeight: "1.9",
              color: "#555",
              maxWidth: "650px",
              marginBottom: "35px",
            }}
          >
            Sistem informasi pemantauan suhu kandang adalah sistem berbasis digital yang digunakan untuk memantau kondisi suhu di dalam kandang secara teratur agar lingkungan tetap sesuai untuk ternak. Sistem ini membantu petugas atau pengelola kandang dalam melihat perubahan suhu sehingga kondisi kandang dapat dikontrol dengan lebih mudah dan cepat.
          </p>

          <p
            style={{
              fontSize: "18px",
              lineHeight: "1.9",
              color: "#555",
              maxWidth: "650px",
              marginBottom: "35px",
            }}
          >
            Pada sistem ini, data suhu biasanya dicatat dan ditampilkan melalui website atau dashboard dalam bentuk tabel maupun grafik. Informasi yang ditampilkan dapat digunakan untuk mengetahui apakah suhu kandang berada dalam kondisi normal, terlalu panas, atau terlalu dingin. Dengan adanya sistem informasi pemantauan suhu kandang, proses pengawasan menjadi lebih efektif, meminimalkan kesalahan pencatatan manual, serta membantu menjaga kenyamanan dan kesehatan ternak.

          </p>

        
          {/* BUTTON */}
        <div
          style={{
            marginTop: "20px",
            marginBottom: "50px",
          }}
        >
          <button
            onClick={() => navigate("/login")}
            style={{
              background: "#2e7d32",
              color: "white",
              border: "none",
              padding: "18px 45px",
              borderRadius: "15px",
              fontSize: "18px",
              fontWeight: "bold",
              cursor: "pointer",
              boxShadow: "0 8px 20px rgba(46,125,50,0.3)",
            }}
          >
            login
          </button>
        </div>

        {/* CARD INFO */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: "20px",
              flexWrap: "nowrap",
              gap: "25px",
              width: "100%",
              marginTop: "50px",
            }}
          >

            {/* NORMAL */}
            <div
            style={{
              width: "300px",
              background: "white",
              padding: "25px",
              borderRadius: "20px",
              boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
            }}
          >
              <h3
                style={{
                  color: "green",
                  marginBottom: "12px",
                  fontSize: "20px",
                }}
              >
                ● Normal
              </h3>

              <p
                style={{
                  color: "#555",
                  lineHeight: "1.8",
                  margin: 0,
                  fontSize: "16px",
                }}
              >
                Kondisi kandang aman dan stabil
              </p>
            </div>

            {/* PERHATIAN */}
            <div
              style={{
                width: "300px",
                background: "white",
                padding: "25px",
                borderRadius: "20px",
                boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
              }}
            >
              <h3
                style={{
                  color: "orange",
                  marginBottom: "12px",
                   fontSize: "20px",
                }}
              >
              ● Perhatian
            </h3>

            <p
              style={{
                color: "#555",
                margin: 0,
                lineHeight: "1.7",
              }}
            >
              Perlu pengecekan kondisi kandang
            </p>
          </div>

          {/* WARNING */}
          <div
          style={{
            width: "300px",
            background: "white",
            padding: "25px",
            borderRadius: "20px",
            boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
          }}
        >
          <h3
            style={{
              color: "red",
              marginBottom: "12px",
               fontSize: "20px",
            }}
          >
            ● Warning
          </h3>

          <p
            style={{
              color: "#555",
              margin: 0,
              lineHeight: "1.7",
            }}
          >
            Kondisi berbahaya perlu tindakan
          </p>
        </div>

      </div>

         

        </div>

        {/* ================= RIGHT ================= */}
        <div
          style={{
            flex: 1,
            minWidth: "350px",
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-start",
            marginTop: "-80px",
          }}
        >
            <img
            src="https://images.unsplash.com/photo-1500595046743-cd271d694d30?q=80&w=1200&auto=format&fit=crop"
            alt="kandang sapi"
            style={{
              width: "100%",
              maxWidth: "650px",
              borderRadius: "30px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
              objectFit: "cover",
            }}
          />
        </div>

      </div>
    </div>
  );
}