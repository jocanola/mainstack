import { axiosInstance } from "src/common/lib/axio-instance";
import type { User, Wallet, Transaction } from "../types/dashboard";

export const revenueApi = {
  async getUser(): Promise<User> {
    const response = await axiosInstance.get("/user");
    return response.data;
  },
  async getWallet(): Promise<Wallet> {
    const response = await axiosInstance.get("/wallet");
    return response.data;
  },
  async getTransactions(): Promise<Transaction[]> {
    const response = await axiosInstance.get("/transactions");
    return response.data;
  },
};