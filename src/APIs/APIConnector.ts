// APIConnector.ts
import type { AxiosRequestConfig, Method } from "axios";
import axiosInstance from "./axiosInstance";

interface ApiConnectorParams {
  method: Method;
  url: string;
  data?: unknown;
  params?: Record<string, unknown>;
  config?: AxiosRequestConfig;
}

// Generic API connector
export const apiConnector = async <T>({
  method,
  url,
  data,
  params,
  config,
}: ApiConnectorParams): Promise<T> => {
  const response = await axiosInstance.request<T>({
    method,
    url,
    data,
    params,
    ...config,
  });
  return response.data;
};