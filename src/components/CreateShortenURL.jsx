import React from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { FaLink, FaMagic, FaTimes } from "react-icons/fa";
import api from "../api/api";
import { useContextApi } from "../contextApi/contextApi";

const CreateShortenURL = ({ setIsNewShortenURL }) => {
  const {token} = useContextApi();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const res = await api.post(
        '/api/urls/shorten',
        data,
        {
          headers: {
            Authorization: "Bearer " + token,
          },
        }
      );

      toast.success("created successfully");
      setIsNewShortenURL(false);
      reset();
    } catch (error) {
      toast.error("Create ShortURL Failed");
    }
  };

  return (
    <div className="fixed top-0 left-0 z-50 h-screen w-full bg-black/40 backdrop-blur-xl flex items-center justify-center px-6">

      {/* Modal */}
      <div className="relative w-full max-w-2xl rounded-3xl border border-white/10 bg-zinc-950/90 p-8 shadow-2xl overflow-hidden">
        {/* Close Button */}

        <button
          onClick={() => setIsNewShortenURL(false)}
          className="absolute top-5 right-5 text-gray-400 hover:text-white transition-all duration-300 cursor-pointer"
        >
          <FaTimes size={22} />
        </button>

        {/* Content */}
        <div className="relative z-10">
          <div className="text-center">
            <div className="mx-auto w-12 h-12 rounded-xl bg-linear-to-r from-blue-500 to-purple-600 flex items-center justify-center text-4xl text-white shadow-lg shadow-blue-500/20">
              <FaMagic />
            </div>

            <h1 className="text-2xl font-bold text-white mt-6">
              Create Short URL
            </h1>

            <p className="text-gray-400 mt-4 max-w-lg mx-auto text-sm">
              Paste your long URL below and instantly
              generate a powerful shortened link with
              analytics support.
            </p>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="mt-12"
          >
            {/* URL Input */}
            <div>
              <label className="text-sm text-gray-300 mb-3 block">
                Original URL
              </label>

              <div className="flex items-center gap-4 bg-black/40 border border-white/10 rounded-2xl px-3 py-3 focus-within:border-blue-500 transition-all duration-300">

                <FaLink className="text-gray-400 text-lg" />

                <input
                  type="text"
                  placeholder="https://example.com/very-long-url"
                  className="w-full bg-transparent outline-none text-white placeholder:text-gray-500"
                  {...register("originalUrl", {
                    required:
                      "Original URL is required",

                    pattern: {
                      value:
                        /^(https?:\/\/)?([\w\d-]+\.)+\w{2,}(\/.*)?$/,
                      message:
                        "Enter a valid URL",
                    },
                  })}
                />
              </div>

              {errors.originalUrl && (
                <p className="text-red-400 text-sm mt-3">
                  {errors.originalUrl.message}
                </p>
              )}
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-10">
              <button
                type="submit"
                className="flex-1 py-3 rounded-2xl bg-linear-to-r from-blue-500 to-purple-600 text-white font-semibold hover:scale-[1.02] transition-all duration-300 shadow-lg shadow-blue-500/20"
              >
                Generate Short URL
              </button>

              <button
                type="button"
                onClick={() => setIsNewShortenURL(false)}
                className="flex-1 py-3 rounded-2xl border border-white/10 bg-white/5 text-gray-300 hover:bg-white/10 transition-all duration-300"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateShortenURL;