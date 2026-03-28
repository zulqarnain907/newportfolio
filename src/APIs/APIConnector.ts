import axios from "axios";
import type { AxiosRequestConfig, Method } from "axios";

// Create axios instance
export const axiosInstance = axios.create({});

// Add response interceptor to handle authentication errors
axiosInstance.interceptors.response.use(
  (response) => {
    // Return response if successful
    return response;
  },
  (error) => {
    // Handle authentication errors (401 Unauthorized, 403 Forbidden)
    if (error.response?.status === 401 || error.response?.status === 403) {
      // Clear authentication data
      // localStorage.removeItem("accessToken");

      // Redirect to login page
      window.location.href = "/login";

      // Return a rejected promise to stop further processing
      return Promise.reject(new Error("Session expired. Redirecting to login..."));
    }

    // Return the error for other error types to be handled by individual catch blocks
    return Promise.reject(error);
  }
);

// Generic API connector
export const apiConnector = async <T = any>(
  method: Method,
  url: string,
  bodyData?: any,
  headers?: Record<string, string>,
  params?: Record<string, any>
): Promise<T> => {
  const config: AxiosRequestConfig = {
    method,
    url,
    data: bodyData || null,
    headers: headers || undefined,
    params: params || undefined,
  };

  const response = await axiosInstance.request<T>(config);
  return response.data;
};