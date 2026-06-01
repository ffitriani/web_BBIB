import NotificationButton from "./NotificationButton";

function Navbar() {

  return (

    <div className="bg-white shadow p-4 flex justify-between items-center relative z-50">

      <h1 className="text-xl font-bold">
        Sistem Monitoring Kandang
      </h1>

      <div className="flex items-center gap-4">

        <NotificationButton />

        <div className="font-semibold">
          Admin
        </div>

      </div>

    </div>

  );
}

export default Navbar;