/** Import packages */
import axios, { AxiosHeaders, AxiosRequestConfig } from "axios";
import https from "https";
import http from "http";
import { getSession, signOut } from "next-auth/react";

/** Create an HTTPS agent to disable verify the first certificate */
const httpsAgent = new https.Agent({
  rejectUnauthorized: false,
});

/** Create an HTTP agent */
const httpAgent = new http.Agent({});

/** Our contants */
const BASE_URL = process.env.NEXT_PUBLIC_API_DOMAIN;
const AXIOS_CONFIG = {
  httpsAgent,
};

/** ---------------------------------------- */

/**
 * Axios helper to make API call easier
 */

type CallAPIReturn = {
  status: number;
  data: any;
  ok: boolean;
  error: string;
};

export const callAPI = async (
  url: string,
  method: string,
  data?: any,
  authorized?: boolean,
  accessToken?: string,
  contentType?: string,
  config?: AxiosRequestConfig
): Promise<CallAPIReturn> => {
  if (!url || !method) return;

  const authorization = authorized && (await getSession());

  return await axios({
    ...AXIOS_CONFIG,
    headers: {
      "Content-Type": contentType || "application/json",
      Authorization:
        accessToken || (authorization && authorization?.user?.accessToken),
    },
    url: BASE_URL + url,
    method,
    data,
    ...config,
  })
    .then((response) => {
      const {
        data: { data, errors, error, status_code },
        status,
      } = response;

      if (errors || error)
        throw { status: status_code || status, message: errors || error };

      return {
        status,
        data,
        ok: true,
        error: null,
      };
    })
    .catch((error) => {
      if (
        error?.response?.data?.status_code == 401 &&
        (error?.response?.data?.error == "tokenNotFound" ||
          error?.response?.data?.error == "tokenExpired" ||
          error?.response?.data?.error == "tokenInvalid")
      ) {
        error.status = "Unauthorized";
        signOut();
      }

      return {
        status: error.status || "Unknown status",
        data: null,
        ok: false,
        error:
          typeof error === "string"
            ? error || "Unknown error"
            : error?.message.toString() ||
              error?.response?.data?.detail.toString() ||
              error?.response.toString() ||
              error?.status.toString() ||
              "Unknown error",
      };
    });
};

export const callSkyscannerAPI = async (
  config: AxiosRequestConfig,
  origin?: string
): Promise<CallAPIReturn> => {
  if (!config) return;

  return await axios({
    ...config,
    url: (origin || "") + `/api/skyscanner?url=${config.url}`,
  })
    .then((response) => {
      const { data, status } = response;

      return {
        status,
        data,
        ok: true,
        error: null,
      };
    })
    .catch((error) => {
      return {
        status: error.status || "Unknown status",
        data: null,
        ok: false,
        error:
          typeof error === "string"
            ? error || "Unknown error"
            : error?.message.toString() ||
              error?.response?.data?.detail.toString() ||
              error?.response.toString() ||
              error?.status.toString() ||
              "Unknown error",
      };
    });
};

export const callMystiflyAPI = async (
  config: AxiosRequestConfig,
  origin?: string
): Promise<CallAPIReturn> => {
  if (!config) return;

  return await axios({
    ...config,
    url: (origin || "") + `/api/mystifly?url=${config.url}`,
  })
    .then((response) => {
      const { data, status } = response;

      return {
        status,
        data,
        ok: true,
        error: null,
      };
    })
    .catch((error) => {
      return {
        status: error.status || "Unknown status",
        data: null,
        ok: false,
        error:
          typeof error === "string"
            ? error || "Unknown error"
            : error?.message.toString() ||
              error?.response?.data?.detail.toString() ||
              error?.response.toString() ||
              error?.status.toString() ||
              "Unknown error",
      };
    });
};

export const callRapidSearchAPI = async (
  query: string,
  origin?: string
): Promise<CallAPIReturn> => {
  if (!query) {
    return {
      status: 400,
      data: null,
      ok: false,
      error: "Query parameter is required",
    };
  }

  return await axios({
    method: "GET",
    url:
      (origin || "") +
      `/api/rapid-search-locations?query=${encodeURIComponent(query)}`,
  })
    .then((response) => {
      const { data, status } = response;

      return {
        status,
        data,
        ok: true,
        error: null,
      };
    })
    .catch((error) => {
      return {
        status: error.status || "Unknown status",
        data: null,
        ok: false,
        error:
          typeof error === "string"
            ? error || "Unknown error"
            : error?.message.toString() ||
              error?.response?.data?.detail.toString() ||
              error?.response.toString() ||
              error?.status.toString() ||
              "Unknown error",
      };
    });
};
