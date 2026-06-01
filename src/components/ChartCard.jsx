import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  LineController,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  LineElement,
  LineController,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
);

export default function ChartCard({ data = [] }) {

  const safeData = Array.isArray(data) ? data : [];

  const chartData = {
    labels: safeData.map((d) => d.time),
    datasets: [
      {
        label: "Suhu",
        data: safeData.map((d) => d.suhu),
        borderColor: "red",
        backgroundColor: "rgba(255,0,0,0.2)",
        tension: 0.5,
        borderWidth: 4, // 🔥 garis lebih tebal
        pointRadius: 5, // 🔥 titik muncul
        pointBackgroundColor: "red",
        fill: true
      },
      {
        label: "Kelembaban",
        data: safeData.map((d) => d.kelembaban),
        borderColor: "blue",
        backgroundColor: "rgba(0,0,255,0.2)",
        tension: 0.5,
        borderWidth: 4,
        pointRadius: 5,
        pointBackgroundColor: "blue",
        fill: true,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false, // 🔥 penting
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow h-[300px]">
      <h2 className="font-bold mb-2">Grafik Monitoring</h2>

      {safeData.length === 0 ? (
        <p className="text-center text-gray-500">Belum ada data</p>
      ) : (
        <Line data={chartData} options={options} />
      )}
    </div>
  );
}