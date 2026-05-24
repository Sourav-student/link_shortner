import React from "react";
import {
  FaLink,
  FaBolt,
  FaShieldAlt,
  FaChartLine,
} from "react-icons/fa";

const features = [
  {
    icon: <FaBolt className="text-4xl text-blue-500" />,
    title: "Fast URL Shortening",
    description:
      "Convert long and complex URLs into short, clean, and shareable links instantly.",
  },
  {
    icon: <FaShieldAlt className="text-4xl text-green-500" />,
    title: "Secure & Reliable",
    description:
      "Experience secure link management with smooth and reliable redirection.",
  },
  {
    icon: <FaChartLine className="text-4xl text-purple-500" />,
    title: "Analytics Tracking",
    description:
      "Track clicks and analyze the performance of your shortened links easily.",
  },
  {
    icon: <FaLink className="text-4xl text-pink-500" />,
    title: "Easy Sharing",
    description:
      "Share links effortlessly across social media, portfolios, and websites.",
  },
];

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-black text-white px-6 py-16">
      {/* Hero Section */}
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-5xl md:text-6xl font-bold">
          About <span className="text-blue-500">BeShort</span>
        </h1>

        <p className="mt-6 text-gray-400 max-w-3xl mx-auto text-lg leading-8">
          BeShort is a modern URL shortening platform designed to simplify link
          sharing. We help users transform long URLs into short, clean, and
          memorable links within seconds.
        </p>
      </div>

      {/* Mission Section */}
      <div className="max-w-5xl mx-auto mt-24 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-bold mb-5">Our Mission</h2>

          <p className="text-gray-400 leading-8">
            Our mission is to make sharing links easier, faster, and smarter.
            BeShort focuses on speed, reliability, security, and user
            experience to provide the best link-shortening service for everyone.
          </p>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-lg">
          <h3 className="text-2xl font-semibold mb-4 text-blue-400">
            Why Choose BeShort?
          </h3>

          <ul className="space-y-4 text-gray-300">
            <li>• Instant link shortening</li>
            <li>• Clean modern UI</li>
            <li>• Fast redirection</li>
            <li>• Analytics support</li>
            <li>• Secure platform</li>
          </ul>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-6xl mx-auto mt-28">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold">What We Offer</h2>

          <p className="text-gray-400 mt-4">
            Powerful features built for seamless link management.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-all duration-300"
            >
              <div className="mb-5">{feature.icon}</div>

              <h3 className="text-xl font-semibold mb-3">
                {feature.title}
              </h3>

              <p className="text-gray-400 text-sm leading-7">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Section */}
      <div className="max-w-4xl mx-auto text-center mt-28">
        <h2 className="text-3xl font-bold">
          Simplifying Links for Everyone
        </h2>

        <p className="text-gray-400 mt-5 leading-8">
          BeShort is built for creators, developers, businesses, and everyday
          users who want a simple and efficient way to shorten and manage links.
        </p>
      </div>
    </div>
  );
};

export default AboutPage;