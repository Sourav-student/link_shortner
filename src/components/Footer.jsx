import React from "react";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaTwitter,
  FaLink,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-black border-t border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Logo & Description */}
          <div>
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-linear-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                <FaLink className="text-white" />
              </div>

              <h2 className="text-2xl font-bold">
                Be<span className="text-blue-500">Short</span>
              </h2>
            </div>

            <p className="text-gray-400 mt-6 leading-7">
              BeShort helps you shorten, manage, and share links with speed,
              simplicity, and powerful analytics.
            </p>

            {/* Social Media */}
            <div className="flex items-center gap-4 mt-8">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all duration-300"
              >
                <FaGithub />
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all duration-300"
              >
                <FaLinkedin />
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all duration-300"
              >
                <FaInstagram />
              </a>

              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all duration-300"
              >
                <FaTwitter />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Quick Links</h3>

            <div className="flex flex-col gap-4 text-gray-400">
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
                to="/signup"
                className="hover:text-white transition-all duration-300"
              >
                Signup
              </Link>

              <Link
                to="/login"
                className="hover:text-white transition-all duration-300"
              >
                Login
              </Link>
            </div>
          </div>

          {/* Contact / Info */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Contact</h3>

            <div className="space-y-4 text-gray-400">
              <p>Email: support@beshort.com</p>
              <p>Website: www.beshort.com</p>
              <p>Fast. Secure. Reliable.</p>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/10 mt-14 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm text-center md:text-left">
            © {new Date().getFullYear()} BeShort. All rights reserved.
          </p>

          <div className="flex items-center gap-6 text-sm text-gray-500">
            <Link
              to="/privacy"
              className="hover:text-white transition-all duration-300"
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms"
              className="hover:text-white transition-all duration-300"
            >
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;