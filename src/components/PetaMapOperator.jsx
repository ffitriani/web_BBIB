import L from "leaflet";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

export default function PetaMapOperator({ data }) {

  const defaultLat = -7.899;
  const defaultLng = 112.667;

  return (
    <MapContainer
      center={[
        data?.[0]?.latitude || defaultLat,
        data?.[0]?.longitude || defaultLng,
      ]}
      zoom={15}
      style={{
        height: "500px",
        width: "100%",
        borderRadius: "16px",
      }}
    >

      <TileLayer
        attribution="&copy; OpenStreetMap"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {data?.map((item, index) => (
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

              <p>Status: {item.status}</p>
              <p>Jumlah: {item.jumlah}</p>

            </div>

          </Popup>

        </Marker>
      ))}

    </MapContainer>
  );
}