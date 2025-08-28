import React from "react";
import Background from "../assets/loginBackground.webp"

function Login() {
  return (
    <div className=" h-screen justify-items-center grid place-items-center " style={{backgroundImage: `url(${Background})`,backgroundPosition: 'center', backgroundSize:'cover'}}>
      <div className="fixed inset-0 bg-black/10 backdrop-brightness-18 w-[100%] h-[100%] flex object-center items-center justify-center ">
        <form className="w-[70%] max-w-lg h-auto flex flex-col gap-6 bg-white/35 border border-white/40 shadow-lg rounded-2xl p-8 text-white">
          {/* Email */}
          <div className="flex flex-col">
            <label className="mb-2 text-sm font-inria">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-2 bg-transparent border border-white/30 rounded-4xl focus:outline-none focus:ring-2 focus:ring-white/40 placeholder-white/70"
            />
          </div>

          {/* Password */}
          <div className="flex flex-col">
            <label className="mb-2 text-sm font-inria">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              className="px-4 py-2 bg-transparent border border-white/30 rounded-4xl focus:outline-none focus:ring-2 focus:ring-white/40 placeholder-white/70"
            />
          </div>

          {/* Role Dropdown */}
          <div className="flex flex-col">
            <label className="mb-2 text-sm font-inria">Role</label>
            <select placeholder="Select Role" className="px-4 py-2 bg-transparent border border-white/30 rounded-4xl focus:outline-none focus:ring-2 focus:ring-white/40 text-white">
              <option className="bg-[#4338CA] hover:bg-[#EC3D24]">Fleet Manager</option>
              <option className="bg-[#4338CA] hover:bg-[#EC3D24]">Driver</option>
              <option className="bg-[#4338CA] hover:bg-[#EC3D24]">Admin</option>
            </select>
          </div>

          {/* Remember Me & Forgot Password */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 accent-white/70" />
              Remember Me
            </label>
            <a href="#" className="text-white/80 hover:text-[#EC3D24] underline">
              Forgot Password?
            </a>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="mt-4 bg-white/30 hover:bg-white/40 text-white py-2 rounded-4xl shadow-lg transition"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
