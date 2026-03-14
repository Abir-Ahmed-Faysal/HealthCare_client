/* eslint-disable @typescript-eslint/no-explicit-any */
import axios from "axios";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

if (!API_BASE_URL) {
  throw new Error("API_BASE_URL is not defined");
}

// single axios instance
const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

export interface ApiRequestOptions {
  params?: Record<string, unknown>;
  headers?: Record<string, string>;
}

// GET
const httpGet = async <T>(
  endpoint: string,
  options?: ApiRequestOptions
): Promise<T> => {
  try {
    const response = await axiosInstance.get<T>(endpoint, {
      params: options?.params,
      headers: options?.headers,
    });

    return response.data;
  } catch (error: any) {
    console.error("API Error:", error?.response?.data || error.message);
    throw error;
  }
};

// POST
const httpPost = async <T>(
  endpoint: string,
  data?: unknown,
  options?: ApiRequestOptions
): Promise<T> => {
  try {
    const response = await axiosInstance.post<T>(endpoint, data, {
      params: options?.params,
      headers: options?.headers,
    });

    return response.data;
  } catch (error: any) {
    console.error("API Error:", error?.response?.data || error.message);
    throw error;
  }
};

// PUT
const httpPut = async <T>(
  endpoint: string,
  data?: unknown,
  options?: ApiRequestOptions
): Promise<T> => {
  try {
    const response = await axiosInstance.put<T>(endpoint, data, {
      params: options?.params,
      headers: options?.headers,
    });

    return response.data;
  } catch (error: any) {
    console.error("API Error:", error?.response?.data || error.message);
    throw error;
  }
};

// DELETE
const httpDelete = async <T>(
  endpoint: string,
  options?: ApiRequestOptions
): Promise<T> => {
  try {
    const response = await axiosInstance.delete<T>(endpoint, {
      params: options?.params,
      headers: options?.headers,
    });

    return response.data;
  } catch (error: any) {
    console.error("API Error:", error?.response?.data || error.message);
    throw error;
  }
};

// PATCH
const httpPatch = async <T>(
  endpoint: string,
  data?: unknown,
  options?: ApiRequestOptions
): Promise<T> => {
  try {
    const response = await axiosInstance.patch<T>(endpoint, data, {
      params: options?.params,
      headers: options?.headers,
    });

    return response.data;
  } catch (error: any) {
    console.error("API Error:", error?.response?.data || error.message);
    throw error;
  }
};

export const httpClient = {
  get: httpGet,
  post: httpPost,
  put: httpPut,
  delete: httpDelete,
  patch: httpPatch,
};