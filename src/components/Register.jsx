import React from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import api from "../api/api";
import { Link } from "react-router-dom";
import { useContextApi } from "../contextApi/contextApi";

const Register = () => {
  const { token } = useContextApi();
  const navigate = useNavigate();

  if(token){
     navigate("/");
  }
  

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm();

  const onSubmit = async (data) => {
    console.log(data);
    try {
      const res = await api.post("/api/auth/register", data);
      reset();
      navigate("/login");
      toast.success("signup successfully");
    } catch (error) {
        toast.error("something went wrong");
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-6 py-20 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-100 h-100 bg-blue-500/20 blur-[120px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-100 h-100 bg-purple-500/20 blur-[120px] rounded-full" />

      {/* Register Card */}
      <div className="relative w-full max-w-md border border-white/10 bg-white/5 backdrop-blur-2xl rounded-3xl p-8 shadow-2xl">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white">
            Create Account
          </h1>

          <p className="text-gray-400 mt-3">
            Join BeShort and start shortening links instantly.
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
                placeholder="Enter username"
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

          {/* Email */}
          <div>
            <label className="text-sm text-gray-300 mb-2 block">
              Email
            </label>

            <div className="flex items-center gap-3 bg-black/30 border border-white/10 rounded-2xl px-4 py-4 focus-within:border-blue-500 transition-all duration-300">
              <FaEnvelope className="text-gray-400" />

              <input
                type="email"
                placeholder="Enter email"
                className="bg-transparent outline-none w-full text-white placeholder:text-gray-500"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value:
                      /^[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/,
                    message: "Enter a valid email",
                  },
                })}
              />
            </div>

            {errors.email && (
              <p className="text-red-400 text-sm mt-2">
                {errors.email.message}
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
                placeholder="Enter password"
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

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-4 rounded-2xl bg-linear-to-r from-blue-500 to-purple-600 text-white font-semibold hover:scale-[1.02] transition-all duration-300 shadow-lg shadow-blue-500/20"
          >
            Create Account
          </button>
        </form>

        {/* Bottom Text */}
        <p className="text-center text-gray-400 mt-8">
          Already have an account?{" "}
          <Link to="/login"
          className="text-blue-500 cursor-pointer hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;