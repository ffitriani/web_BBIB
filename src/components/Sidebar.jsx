import {
  LayoutDashboard,
  Database,
  Warehouse,
  MapPinned,
  FileText,
  Bell,
  ClipboardPlus,
  UserRound,
  LogOut,
  Users,

} from "lucide-react";

import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {

  const location = useLocation();

  const menus = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <LayoutDashboard size={22} />,
    },
    {
      name: "Notifikasi",
      path: "/notifikasi",
      icon: <Bell size={22} />,
    },
    {
      name: "Monitoring Kandang",
      path: "/suhu",
      icon: <Database size={22} />,
    },
    
    {
      name: "Peta Lokasi",
      path: "/map",
      icon: <MapPinned size={22} />,
    },
    {
      name: "Laporan",
      path: "/laporan",
      icon: <FileText size={22} />,
    },

      
    
    
    {
      name: "Profil",
      path: "/Pengaturan",
      icon: <UserRound size={22} />,
    },

    {
    name: "Manajemen User",
    path: "/manajemen-user",
    icon: <Users size={22} />,
      },
  ];

  return (

    <div className="w-72 bg-green-800 text-white min-h-screen p-5 shadow-2xl">

      {/* LOGO */}
<div className="mb-10 flex items-center gap-3">

      {/* FOTO LOGO */}
      <img
        src="/BBIB.png"
        alt="Kementerian Pertanian"
        className="w-14 h-14 object-contain"
      />

      {/* TEXT */}
      <div>

        <h1 className="text-2xl font-bold text-green-300">
          BBIB Singosari
        </h1>

        <p className="text-sm text-green-100">
          Monitoring Kandang
        </p>

      </div>

    </div>

      {/* MENU */}
      <div className="flex flex-col gap-2">

        {menus.map((menu, index) => {

          const active = location.pathname === menu.path;

          return (
            <Link
              key={index}
              to={menu.path}
              className={`flex items-center gap-4 px-4 py-4 rounded-2xl transition-all duration-300 font-medium
              
              ${
                active
                  ? "bg-green-600 text-white shadow-lg"
                  : "hover:bg-green-700 text-green-100"
              }
              
              `}
            >

              {menu.icon}

              <span className="text-[16px]">
                {menu.name}
              </span>

            </Link>
          );
        })}

      </div>

      {/* LOGOUT */}
      <div className="mt-10">

        <Link
        to="/login"
        className="flex items-center gap-4 w-full px-4 py-4 rounded-2xl hover:bg-red-700 transition text-red-100"
      >
        <LogOut size={22} />

        Logout
      </Link>

      </div>

    </div>
  );
}