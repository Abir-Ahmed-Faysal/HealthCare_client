/* eslint-disable @typescript-eslint/no-explicit-any */
import { ApiResponse } from "@/Types/api.types";
import axios from "axios";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

if (!API_BASE_URL) {
  throw new Error("API_BASE_URL is not defined");
}

// single axios instance
const axiosInstance = () => {
  return axios.create({
    baseURL: API_BASE_URL,
    timeout: 30000,
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export interface ApiRequestOptions {
  params?: Record<string, unknown>;
  headers?: Record<string, string>;
}

// GET
const httpGet = async <TData>(
  endpoint: string,
  options?: ApiRequestOptions
): Promise<ApiResponse<TData>> => {
  try {
    const instance = axiosInstance();

    const response = await instance.get<ApiResponse<TData>>(endpoint, {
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
const httpPost = async <TData>(
  endpoint: string,
  data?: unknown,
  options?: ApiRequestOptions
): Promise<ApiResponse<TData>> => {
  try {
    const instance = axiosInstance();

    const response = await instance.post<ApiResponse<TData>>(endpoint, data, {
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
const httpPut = async <TData>(
  endpoint: string,
  data?: unknown,
  options?: ApiRequestOptions
): Promise<ApiResponse<TData>> => {
  try {
    const instance = axiosInstance();

    const response = await instance.put<ApiResponse<TData>>(endpoint, data, {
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
const httpDelete = async <TData>(
  endpoint: string,
  options?: ApiRequestOptions
): Promise<ApiResponse<TData>> => {
  try {
    const instance = axiosInstance();

    const response = await instance.delete<ApiResponse<TData>>(endpoint, {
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
const httpPatch = async <TData>(
  endpoint: string,
  data?: unknown,
  options?: ApiRequestOptions
): Promise<ApiResponse<TData>> => {
  try {
    const instance = axiosInstance();

    const response = await instance.patch<ApiResponse<TData>>(endpoint, data, {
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