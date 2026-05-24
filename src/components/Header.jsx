import React, { useState } from "react";
import { FaBars, FaTimes, FaLink } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useContextApi } from "../contextApi/contextApi";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const { token } = useContextApi();

  return (
    <header className="w-full fixed top-0 left-0 z-50 border-b border-white/10 bg-black/60 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-3 text-2xl font-bold"
        >
          <div className="w-10 h-10 rounded-xl bg-linear-to-r from-blue-500 to-purple-600 flex items-center justify-center">
            <FaLink className="text-white" />
          </div>

          <span className="text-white">
            Be<span className="text-blue-500">Short</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-10 text-gray-300 font-medium">
          <Link
            to="/"
            className="hover:text-white transition-all duration-300"
          >
            Home
          </Link>

          <Link
            to="/about"
            className="hover:text-white transition-all duration-300"
          >
            About
          </Link>

          <Link
            to={token ? "/dashboard" : "/register"}
            className="px-5 py-2.5 rounded-xl bg-linear-to-r from-blue-500 to-purple-600 text-white hover:scale-105 transition-all duration-300"
          >
            {token ? "Dashboard" : "Register"}
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl text-white"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
      >
        <div className="px-6 pb-6 pt-2 bg-black/95 border-t border-white/10 flex flex-col gap-5 text-gray-300">
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="hover:text-white transition-all duration-300"
          >
            Home
          </Link>

          <Link
            to="/about"
            onClick={() => setMenuOpen(false)}
            className="hover:text-white transition-all duration-300"
          >
            About
          </Link>

          <Link
            to={token? "/dashboard" : "/register"}
            onClick={() => setMenuOpen(false)}
            className="px-5 py-3 rounded-xl bg-linear-to-r from-blue-500 to-purple-600 text-white text-center"
          >
            {token ? "Dashboard" : "Register"}
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;