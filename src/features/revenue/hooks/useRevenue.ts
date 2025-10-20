import { useQuery } from "@tanstack/react-query";
import { revenueApi } from "../api/revenue-api";

export const useGetUser = () => {
  return useQuery({
    queryKey: ["user"],
    queryFn: revenueApi.getUser,
  });
};

export const useGetWallet = () => {
  return useQuery({
    queryKey: ["wallet"],
    queryFn: revenueApi.getWallet,
  });
};

export const useGetTransactions = () => {
  return useQuery({
    queryKey: ["transactions"],
    queryFn: revenueApi.getTransactions,
  });
};