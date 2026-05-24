import React from "react";
import { useForm } from "react-hook-form";
import { FaUser, FaLock } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/api";
import toast from "react-hot-toast";
import { useContextApi } from "../contextApi/contextApi";

const Login = () => {
  const navigate = useNavigate();
  const { setToken, token } = useContextApi();

  if(token){
    navigate("/");
  }

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const res = await api.post('/api/auth/login', data);
      setToken(res.data.token);
      localStorage.setItem("JWT_TOKEN", JSON.stringify(res.data.token));
      toast.success("login successfully");
      navigate("/dashboard");
    } catch (error) {
      toast.error("something went wrong");
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-6 py-20 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-100 h-100 bg-blue-500/20 blur-[120px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-100 h-100 bg-purple-500/20 blur-[120px] rounded-full" />

      {/* Login Card */}
      <div className="relative w-full max-w-md border border-white/10 bg-white/5 backdrop-blur-2xl rounded-3xl p-8 shadow-2xl">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white">
            Welcome Back
          </h1>

          <p className="text-gray-400 mt-3">
            Login to continue using BeShort.
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="mt-10 space-y-6"
        >
          {/* Username */}
          <div>
            <label className="text-sm text-gray-300 mb-2 block">
              Username
            </label>

            <div className="flex items-center gap-3 bg-black/30 border border-white/10 rounded-2xl px-4 py-4 focus-within:border-blue-500 transition-all duration-300">
              <FaUser className="text-gray-400" />

              <input
                type="text"
                placeholder="Enter your username"
                className="bg-transparent outline-none w-full text-white placeholder:text-gray-500"
                {...register("username", {
                  required: "Username is required",
                  minLength: {
                    value: 3,
                    message:
                      "Username must be at least 3 characters",
                  },
                })}
              />
            </div>

            {errors.username && (
              <p className="text-red-400 text-sm mt-2">
                {errors.username.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="text-sm text-gray-300 mb-2 block">
              Password
            </label>

            <div className="flex items-center gap-3 bg-black/30 border border-white/10 rounded-2xl px-4 py-4 focus-within:border-blue-500 transition-all duration-300">
              <FaLock className="text-gray-400" />

              <input
                type="password"
                placeholder="Enter your password"
                className="bg-transparent outline-none w-full text-white placeholder:text-gray-500"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message:
                      "Password must be at least 6 characters",
                  },
                })}
              />
            </div>

            {errors.password && (
              <p className="text-red-400 text-sm mt-2">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Remember + Forgot */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-gray-400 cursor-pointer">
              <input type="checkbox" className="accent-blue-500" />
              Remember me
            </label>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full py-4 rounded-2xl bg-linear-to-r from-blue-500 to-purple-600 text-white font-semibold hover:scale-[1.02] transition-all duration-300 shadow-lg shadow-blue-500/20"
          >
            Login
          </button>
        </form>

        {/* Bottom Text */}
        <p className="text-center text-gray-400 mt-8">
          Don&apos;t have an account?{" "}
          <Link to="/register" className="text-blue-500 cursor-pointer hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;