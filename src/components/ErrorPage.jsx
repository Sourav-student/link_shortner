import React from "react";
import { Link } from "react-router-dom";
import { FaExclamationTriangle, FaHome } from "react-icons/fa";

const ErrorPage = () => {

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-6 relative overflow-hidden pt-18">
      
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-100 h-100 bg-red-500/20 blur-[120px] rounded-full" />

      <div className="absolute bottom-0 right-0 w-100 h-100 bg-blue-500/20 blur-[120px] rounded-full" />

      {/* Error Card */}
      <div className="relative z-10 max-w-2xl w-full bg-white/5 border border-white/10 rounded-3xl p-10 text-center backdrop-blur-2xl shadow-2xl">

        {/* Icon */}
        <div className="mx-auto w-14 h-14 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 text-3xl">
          <FaExclamationTriangle />
        </div>

        {/* Error Code */}
        <h1 className="text-4xl font-black text-white mt-8">
          404
        </h1>

        {/* Heading */}
        <h2 className="text-2xl font-bold text-white mt-2">
          Page Not Found
        </h2>

        {/* Description */}
        <p className="text-gray-400 mt-5 leading-7 max-w-lg mx-auto text-sm">
          The page you are trying to access does not
          exist or may have been moved. Please check
          the URL or return to the homepage.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-4">
          <Link
            to="/"
            className="flex items-center justify-center gap-3 px-6 py-3 rounded-2xl bg-linear-to-r from-blue-500 to-purple-600 text-white font-semibold hover:scale-105 transition-all duration-300 shadow-lg shadow-blue-500/20"
          >
            <FaHome />
            Back To Home
          </Link>

          <button
            onClick={() => window.history.back()}
            className="px-6 py-3 rounded-2xl border border-white/10 bg-white/5 text-gray-300 hover:bg-white/10 transition-all duration-300"
          >
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;