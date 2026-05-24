import React from "react";
import { motion } from "motion/react";
import {
  FaBolt,
  FaChartLine,
  FaShieldAlt,
  FaArrowRight,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import { useContextApi } from "../contextApi/contextApi";

const features = [
  {
    icon: <FaBolt />,
    title: "Lightning Fast",
    description:
      "Shorten your long URLs instantly with ultra-fast performance.",
  },
  {
    icon: <FaChartLine />,
    title: "Track Analytics",
    description:
      "Monitor clicks and measure your link performance in real-time.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Secure Sharing",
    description:
      "Reliable and secure redirects for every shared link.",
  },
];

const LandingPage = () => {
  const { token } = useContextApi();

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative">
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-125 h-125 bg-blue-500/20 blur-[120px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-100 h-100 bg-purple-500/20 blur-[120px] rounded-full" />

      {/* Hero Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-20">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -70 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl text-sm text-gray-300 mb-6">
              🚀 Smart URL Shortening Platform
            </div>

            <h1 className="text-5xl md:text-7xl font-black leading-tight">
              Make Your
              <span className="block text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-purple-500">
                Links Powerful
              </span>
            </h1>

            <p className="mt-8 text-gray-400 text-lg leading-8 max-w-2xl">
              BeShort transforms long and messy URLs into beautiful,
              trackable, and shareable short links designed for creators,
              businesses, and developers.
            </p>

            <div className="mt-10 flex flex-wrap gap-5">
              <Link to={token? "/dashboard" : "/login"} className="px-7 py-4 rounded-2xl bg-linear-to-r from-blue-500 to-purple-600 font-semibold flex items-center gap-3 hover:scale-105 transition-all duration-300 shadow-2xl shadow-blue-500/30">
                Start Shortening
                <FaArrowRight />
              </Link>

              <Link to="/about" className="px-7 py-4 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl hover:bg-white/10 transition-all duration-300">
                Learn More
              </Link>
            </div>

            {/* Stats */}
            <div className="flex gap-10 mt-14 flex-wrap">
              <div>
                <h2 className="text-4xl font-bold">10K+</h2>
                <p className="text-gray-500 mt-2">Links Created</p>
              </div>

              <div>
                <h2 className="text-4xl font-bold">99.9%</h2>
                <p className="text-gray-500 mt-2">Uptime</p>
              </div>

              <div>
                <h2 className="text-4xl font-bold">5K+</h2>
                <p className="text-gray-500 mt-2">Active Users</p>
              </div>
            </div>
          </motion.div>

          {/* Right 3D Card */}
          <motion.div
            initial={{ opacity: 0, y: 70 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="relative flex justify-center"
          >
            <motion.div
              animate={{
                y: [0, -15, 0],
                rotate: [0, 1.5, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
              }}
              className="relative w-full max-w-md"
            >
              {/* Glow */}
              <div className="absolute inset-0 bg-linear-to-r from-blue-500 to-purple-500 blur-3xl opacity-30 rounded-[40px]" />

              {/* Card */}
              <div className="relative border border-white/10 bg-white/5 backdrop-blur-2xl rounded-[40px] p-8 shadow-2xl">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <p className="text-gray-400 text-sm">Shortened URL</p>
                    <h2 className="text-xl font-bold mt-2">
                      beshort.ly/launch
                    </h2>
                  </div>

                  <div className="w-14 h-14 rounded-2xl bg-linear-to-r from-blue-500 to-purple-600 flex items-center justify-center text-2xl">
                    ⚡
                  </div>
                </div>

                <div className="space-y-5">
                  <div className="bg-black/30 rounded-2xl p-5 border border-white/5">
                    <p className="text-gray-400 text-sm">Original URL</p>
                    <p className="mt-2 text-sm break-all">
                      https://www.examplewebsite.com/products/special-offer
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-black/30 rounded-2xl p-5 border border-white/5">
                      <p className="text-gray-400 text-sm">Clicks</p>
                      <h3 className="text-3xl font-bold mt-2">12.4K</h3>
                    </div>

                    <div className="bg-black/30 rounded-2xl p-5 border border-white/5">
                      <p className="text-gray-400 text-sm">Status</p>
                      <h3 className="text-green-400 text-2xl font-bold mt-2">
                        Active
                      </h3>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-24">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold">
            Why Choose <span className="text-blue-500">BeShort?</span>
          </h2>

          <p className="text-gray-400 mt-5 max-w-2xl mx-auto leading-8">
            Designed with performance, simplicity, and scalability in mind.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              whileHover={{
                y: -10,
                scale: 1.02,
              }}
              key={index}
              className="group border border-white/10 bg-white/5 backdrop-blur-xl rounded-3xl p-8 hover:bg-white/10 transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-2xl bg-linear-to-r from-blue-500 to-purple-600 flex items-center justify-center text-2xl mb-6 group-hover:rotate-6 transition-all duration-300">
                {feature.icon}
              </div>

              <h3 className="text-2xl font-bold mb-4">
                {feature.title}
              </h3>

              <p className="text-gray-400 leading-8">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default LandingPage;