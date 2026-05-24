import { useQuery } from "@tanstack/react-query";
import api from "../api/api";
import { data } from "react-router";

export const useFetchTotalClicks = (token, onError) => {
  return useQuery({
    queryKey: ["url-totalclick"],

    queryFn: async () => {
      return await api.get(
        "/api/urls/totalClicks?startDate=2024-01-01&endDate=2034-12-31",
        {
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: "Bearer " + token,
          },
        }
      );
    },

    select: (data) => {
      const convertToArray = Object.keys(data.data).map((key) => ({
        clickDate: key,
        count: data.data[key],
      }));

      return convertToArray;
    },

    onError,
    staleTime: 5000,
  });
};

export const useFetchTotalLinks = (token, onError) => {
  return useQuery({
    queryKey: ["total links"],

    queryFn: async () => {
      const response = await api.get(
        "/api/urls/myUrls",
        {
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization:
              "Bearer " + token,
          },
        }
      );

      return response.data;
    },

    onError
  })
}
