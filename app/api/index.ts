import axios from "axios";
import { getSession } from "next-auth/react";

export const prefix = "/api";
export const authPrefix = "/auth";
export const baseurl = "http://localhost:5000";

export const url = baseurl + prefix;
export const authUrl = baseurl + authPrefix;
export const AUTH_API_INSTANCE = axios.create({ baseURL: authUrl });
export const API_INSTANCE = axios.create({ baseURL: url });

API_INSTANCE.interceptors.request.use(
  async (config) => {
    const session = await getSession();

    if (session?.accessToken) {
      config.headers.Authorization = `Bearer ${session.accessToken}`;
    }

    return config;
  },
  (error) => Promise.reject(error),
);
