import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MdLock, MdPerson, MdVisibility, MdVisibilityOff } from "react-icons/md";

export default function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!username || !password) {
      setError("Please enter username and password");
      return;
    }

    if (username === "admin" && password === "admin123") {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("username", username);

      navigate("/dashboard");
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="min-h-screen  flex items-center justify-center p-4" style={{backgroundImage:'url(/image/3.jpg)', backgroundSize: 'cover'}}>
      <div className="w-full max-w-6xl min-h-[650px] bg-white rounded-[35px] overflow-hidden shadow-2xl flex">
        
       
        <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-[#020817]">
          
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(34,211,238,0.35),transparent_35%),radial-gradient(circle_at_80%_70%,rgba(59,130,246,0.3),transparent_40%)]" />

          <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-400/10 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />

          <div className="relative z-10 w-full p-10 flex flex-col justify-between " style={{backgroundImage:'url(/image/3.jpg)', backgroundSize: 'cover'}}>
            
            <div className="flex items-center justify-between">
              <h2 className="text-white text-xl font-bold">
                Gym Admin
              </h2>

              <span className="text-sm text-gray-400">
                Management System
              </span>
            </div>

            <div className="flex flex-col items-center justify-center text-center ">
              
              <div className="w-36 h-36 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-[0_0_60px_rgba(34,211,238,0.25)] mb-8">
                <img src="/image/1.jpg" alt=""  className=" rounded-full w-full h-full" style={{backgroundSize: 'cover'}}/>
              </div>

              <h1 className="text-4xl font-bold text-white mb-4">
                 Gym management
              </h1>

              <p className="max-w-md text-gray-400 leading-7">
                Manage members, payments, attendance and
                your entire gym from one powerful dashboard.
              </p>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">
                Gym Management
              </span>

              <span className="text-cyan-400">
                Admin Panel
              </span>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="w-full lg:w-1/2 bg-white flex items-center justify-center px-8 py-12">
          
          <div className="w-full max-w-md">
            
            <div className="mb-10">
              <h1 className="text-4xl font-bold text-gray-900 mb-3">
                Welcome Back
              </h1>

              <p className="text-gray-500">
                Login to your gym management system
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              
              {/* Username */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Username
                </label>
                  {/* بخش یوزر و رمز */}
                <div className="relative">
                  <MdPerson
                    size={22}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                   <input
                    type="text"
                    value={username}
                    onChange={(e) => {
                      setUsername(e.target.value);
                      setError("");
                    }}
                    placeholder="Enter your username"
                    className="w-full h-14 pl-12 pr-4 rounded-2xl border border-gray-200 bg-gray-50 text-gray-900 outline-none transition-all focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Password
                </label>

                <div className="relative">
                  <MdLock
                    size={22}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setError("");
                    }}
                    placeholder="Enter your password"
                    className="w-full h-14 pl-12 pr-12 rounded-2xl border border-gray-200 bg-gray-50 text-gray-900 outline-none transition-all focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                  >
                    {showPassword ? (
                      <MdVisibilityOff size={22} />
                    ) : (
                      <MdVisibility size={22} />
                    )}
                  </button>
                </div>
              </div>

              {/* Error */}
              {error && (
                <div className="rounded-xl bg-red-50 border border-red-100 px-4 py-3 text-sm text-red-500">
                  {error}
                </div>
              )}

              {/* Login Button */}
              <button
                type="submit"
                className="w-full h-14 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-bold text-lg shadow-lg shadow-cyan-500/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-500/30 active:translate-y-0"
              >
                Login
              </button>
            </form>

            <div className="mt-8 text-center text-sm text-gray-400">
              Gym Admin Management System
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}