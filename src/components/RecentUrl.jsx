import React, { useEffect, useState } from 'react'
import { useContextApi } from '../contextApi/contextApi';
import { useFetchTotalLinks } from '../hooks/useQuery';
import { toast } from 'react-hot-toast';
import { FaCopy } from 'react-icons/fa';

const RecentUrl = () => {
  const { token } = useContextApi();

  const onError = () => {
    console.log("Error fetching chart data");
  };

  const { data } = useFetchTotalLinks(
    token,
    onError
  );

  //copy url
  const handleCopy = async (shortUrl) => {
    const shortenUrl = `${import.meta.env.VITE_REACT_FRONTEND_URL}/s/${shortUrl}`;

    try {
      await navigator.clipboard.writeText(
        shortenUrl
      );

      toast.success("Short URL copied!");
    } catch (error) {
      toast.error("Failed to copy URL");
    }
  };

  return (
    <div className="mt-14 bg-white/5 border border-white/10 rounded-3xl p-6 overflow-x-auto">
      <h2 className="text-2xl font-bold mb-6">
        Recent Shortened URLs
      </h2>

      <table className="w-full text-left min-w-175">
        <thead>
          <tr className="border-b border-white/10 text-gray-400">
            <th className="pb-4">
              Original URL
            </th>
            <th className="pb-4">
              Short URL
            </th>
            <th className="pb-4">
              Clicks
            </th>
            <th className="pl-3 pb-4">
              Action
            </th>
          </tr>
        </thead>

        <tbody>
          {data?.slice(-5).reverse().map((d, i) => (
            <tr
              key={d.id}
              className="border-b border-white/5">
              <td className="py-5 text-gray-300">
                {
                  d.originalUrl.length > 30
                    ? d.originalUrl.slice(0, 30) + "..."
                    : d.originalUrl
                }
              </td>

              <td className="py-5 text-blue-400 cursor-pointer">
                {import.meta.env.VITE_REACT_FRONTEND_URL + "/s/" + `${d.shortUrl}`}
              </td>

              <td className="py-5">
                {d.ClickCount}
              </td>

              <td className="py-5">
                <button
                  onClick={() =>
                    handleCopy(d.shortUrl)
                  }
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-500/10 text-purple-400 hover:bg-purple-500/20 transition-all duration-300"
                >
                  <FaCopy />
                  Copy
                </button>
              </td>
            </tr>
          ))
          }

        </tbody>
      </table>
    </div>
  );
}

export default RecentUrl
