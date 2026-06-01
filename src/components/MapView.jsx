import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";

import { useEffect } from "react";

import L from "leaflet";

/* 🔥 FIX MARKER LEAFLET */
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",

  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",

  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

/* 🔥 AUTO PINDAH PETA */
function ChangeMap({ center }) {
  const map = useMap();

  useEffect(() => {
    map.setView(center, 17);
  }, [center, map]);

  return null;
}

export default function MapView({
  latitude,
  longitude,
  nama,
}) {

  const posisi = [latitude, longitude];

  return (
    <div className="bg-white p-6 rounded-3xl shadow-md">

      {/* JUDUL */}
      <h1 className="text-2xl font-bold mb-4">
        Peta Lokasi {nama}
      </h1>

      {/* PETA */}
      <MapContainer
        center={posisi}
        zoom={17}
        style={{
          height: "350px",
          width: "100%",
          borderRadius: "20px",
        }}
      >

        {/* AUTO GERAK */}
        <ChangeMap center={posisi} />

        {/* TILE */}
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* MARKER */}
        <Marker position={posisi}>

          <Popup>
            <div>
              <h2 className="font-bold">
                {nama}
              </h2>

              <p>
                Latitude: {latitude}
              </p>

              <p>
                Longitude: {longitude}
              </p>
            </div>
          </Popup>

        </Marker>

      </MapContainer>

    </div>
  );
}