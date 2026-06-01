import { Bell } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function NotificationButton() {

  const navigate = useNavigate();

  // TOTAL NOTIFIKASI
  const totalNotif = 4;

  return (

    <div className="relative z-50">

      <button
        onClick={() => navigate("/notifikasi")}
        className="relative bg-gray-100 hover:bg-gray-200 p-3 rounded-full shadow transition cursor-pointer"
      >

        {/* ICON */}
        <Bell
          className="text-yellow-500"
          size={24}
        />

        {/* BADGE */}
        {totalNotif > 0 && (

          <div
            className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center"
          >

            {totalNotif}

          </div>

        )}

      </button>

    </div>
  );
}