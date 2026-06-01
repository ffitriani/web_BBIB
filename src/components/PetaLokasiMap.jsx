import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";

export default function PetaLokasiMap({ data }) {

  return (

    <MapContainer
  center={[
    data[0]?.latitude || -7.899,
    data[0]?.longitude || 112.667
  ]}
  zoom={15}
      style={{
        height: "500px",
        width: "100%",
        borderRadius: "16px",
      }}
    >

      <TileLayer
        attribution='&copy; OpenStreetMap'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {data.map((item, index) => (

        <Marker
          key={index}
          position={[
            Number(item.latitude),
            Number(item.longitude),
          ]}
        >

          <Popup>
            <div>
              <h2 className="font-bold">
                {item.nama}
              </h2>

              <p>ID: {item.id}</p>

              <p>Status: {item.status}</p>

              <p>Jumlah: {item.jumlah}</p>
            </div>
          </Popup>

        </Marker>

      ))}

    </MapContainer>
  );
}