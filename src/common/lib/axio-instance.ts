import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: `https://fe-task-api.mainstack.io`,
  headers: {
    'Content-Type': 'application/json',
  },
});
