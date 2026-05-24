import React, { useState } from "react";

import { FaUserCircle, FaSignOutAlt, FaPlus, FaLink } from "react-icons/fa";

import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell } from "recharts";

import { useContextApi } from "../../contextApi/contextApi";

import { useFetchTotalClicks, useFetchTotalLinks } from "../../hooks/useQuery";

import { useNavigate } from "react-router-dom";

import CreateShortenURL from "../CreateShortenURL";
import RecentUrl from "../RecentUrl";
import Loader from "../Loader";

const Dashboard = () => {
  const navigate = useNavigate();

  const { token, setToken } = useContextApi();

  const [isNewShortenURL, setIsNewShortenURL] = useState(false);

  // Redirect if not logged in
  if (!token) {
    navigate("/login");
  }

  // Error handler
  const onError = () => {
    console.log("Error fetching chart data");
  };

  // Fetch chart data
  const { isLoading, data } = useFetchTotalClicks(token, onError);

  const {data : totalLinks, isLoading : isload} = useFetchTotalLinks(token, onError);

  // Logout Function
  const handleLogout = () => {
    localStorage.removeItem("JWT_TOKEN");

    setToken(null);

    navigate("/login");
  };

  if(isLoading || isload){
    return (
      <>
       <Loader/>
      </>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white px-6 py-18 relative">
      <div className="max-w-7xl mx-auto">

        {/* Top Section */}
        <div className="flex flex-col lg:flex-row gap-6 justify-between items-start lg:items-center">
          {/* User Info */}
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 rounded-3xl bg-linear-to-r from-blue-500 to-purple-600 flex items-center justify-center text-4xl">
              <FaUserCircle />
            </div>

            <div>
              <h1 className="text-3xl font-bold">
                Welcome Back, User👋
              </h1>

              <p className="text-gray-400 mt-2">
                Manage and track your shortened URLs
                easily.
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4">
            <button className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-linear-to-r from-blue-500 to-purple-600 hover:scale-105 transition-all duration-300"
              onClick={() => setIsNewShortenURL(true)}>
              <FaPlus />
              Create Short URL
            </button>

            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-6 py-3 rounded-2xl border border-red-500/30 bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-all duration-300"
            >
              <FaSignOutAlt />
              Logout
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          {/* Total URLs */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400">
                  Total URLs
                </p>

                <h2 className="text-4xl font-bold mt-3">
                  {totalLinks?.length}
                </h2>
              </div>

              <div className="w-14 h-14 rounded-2xl bg-blue-500/20 flex items-center justify-center text-blue-400 text-2xl">
                <FaLink />
              </div>
            </div>
          </div>

          {/* Total Clicks */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400">
                  Total Clicks
                </p>

                <h2 className="text-4xl font-bold mt-3">
                  {data
                    ? data.reduce(
                      (acc, item) =>
                        acc + item.count,
                      0
                    )
                    : 0}
                </h2>
              </div>

              <div className="w-14 h-14 rounded-2xl bg-purple-500/20 flex items-center justify-center text-purple-400 text-2xl">
                📈
              </div>
            </div>
          </div>
        </div>

        {/* Charts */}
        {isLoading ? (
          <div className="mt-14 text-center text-gray-400 text-xl">
            Loading Chart...
          </div>
        ) : (
          data.length === 0 ?
            <div className="mt-14 bg-white/5 border border-white/10 rounded-3xl p-12 flex flex-col items-center justify-center text-center">

              {/* Icon */}
              <div className="w-28 h-28 rounded-full bg-blue-500/10 flex items-center justify-center text-5xl text-blue-400 border border-blue-500/20">
                📊
              </div>

              {/* Title */}
              <h2 className="text-3xl font-bold mt-8">
                No Analytics Data Yet
              </h2>

              {/* Description */}
              <p className="text-gray-400 mt-4 max-w-xl leading-7">
                Your shortened links have not received any clicks yet.
                Once users start visiting your short URLs, detailed
                analytics and charts will appear here automatically.
              </p>

              {/* Mini Fake Graph */}
              <div className="flex items-end gap-4 mt-12 h-40">
                <div className="w-10 h-16 bg-blue-500/20 rounded-t-xl animate-pulse"></div>

                <div className="w-10 h-24 bg-purple-500/20 rounded-t-xl animate-pulse"></div>

                <div className="w-10 h-10 bg-pink-500/20 rounded-t-xl animate-pulse"></div>

                <div className="w-10 h-32 bg-cyan-500/20 rounded-t-xl animate-pulse"></div>

                <div className="w-10 h-20 bg-green-500/20 rounded-t-xl animate-pulse"></div>
              </div>

              {/* Bottom Text */}
              <p className="text-sm text-gray-500 mt-8">
                Start sharing your short links to generate analytics.
              </p>
            </div>
            :
            <div className="grid lg:grid-cols-2 gap-8 mt-14">
              {/* Bar Chart */}
              <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
                <h2 className="text-2xl font-bold mb-8">
                  URL Click Analytics
                </h2>

                <div className="h-87.5">
                  <ResponsiveContainer
                    width="100%"
                    height="100%"
                  >
                    <BarChart data={data}>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="#333"
                      />

                      <XAxis
                        dataKey="clickDate"
                        stroke="#aaa"
                      />

                      <YAxis stroke="#aaa" />

                      <Tooltip />

                      <Bar
                        dataKey="count"
                        fill="#3B82F6"
                        radius={[10, 10, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
        )}

        {/* Recent URLs */}
        <RecentUrl />
      </div>

      {
        isNewShortenURL && <CreateShortenURL
          setIsNewShortenURL={setIsNewShortenURL}
        />
      }
    </div>
  );
};

export default Dashboard;