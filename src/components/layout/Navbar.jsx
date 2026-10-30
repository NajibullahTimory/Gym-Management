import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaBell, FaUserCircle } from "react-icons/fa";

function Navbar() {
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const navigate = useNavigate();

  const username = localStorage.getItem("username") || "Admin";

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("username");

    navigate("/login", { replace: true });
  };

  return (
    <header className="sticky top-0 z-50 flex h-16 shrink-0 items-center justify-between bg-[#325E6A] px-6 shadow">
      
      <h2 className="text-xl font-semibold text-white"></h2>

      <div className="flex items-center gap-5">
        
        {/* Notification */}
        <button
          type="button"
          className="text-white transition hover:text-gray-300"
        >
          <FaBell className="cursor-pointer text-xl" />
        </button>

        {/* Profile */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex items-center text-white transition hover:text-gray-300"
          >
            <FaUserCircle className="text-3xl" />
          </button>

          {/* Profile Dropdown */}
          {isProfileOpen && (
            <div className="absolute right-0 top-12 w-56 overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-black/5">
              
              {/* User Info */}
              <div className="border-b border-gray-100 px-4 py-4">
                <p className="text-sm font-bold text-gray-800">
                  {username}
                </p>

                <p className="mt-1 text-xs text-gray-400">
                  Gym Administrator
                </p>
              </div>

              {/* Profile */}
              <button
                type="button"
                onClick={() => {
                  setIsProfileOpen(false);
                  navigate("/profile");
                }}
                className="w-full px-4 py-3 text-left text-sm text-gray-700 transition hover:bg-gray-50"
              >
                Profile
              </button>

              {/* Settings */}
              <button
                type="button"
                onClick={() => {
                  setIsProfileOpen(false);
                  navigate("/settings");
                }}
                className="w-full px-4 py-3 text-left text-sm text-gray-700 transition hover:bg-gray-50"
              >
                Settings
              </button>

              {/* Logout */}
              <div className="border-t border-gray-100">
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full px-4 py-3 text-left text-sm font-semibold text-red-500 transition hover:bg-red-50"
                >
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </header>
  );
}

export default Navbar;