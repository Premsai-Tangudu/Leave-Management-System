import axios from "axios";

const URL = "http://localhost:8888";

export const REQUEST_TYPE = {
  GET: "GET",
  POST: "POST",
  PUT: "PUT",
  DELETE: "DELETE"
};

export const server_request = (method, url, data = null) => {
  const config = {
    method,
    url: URL + url,
    headers: {
      "Content-Type": "application/json"
    }
  };

  if (method !== REQUEST_TYPE.DELETE && data) {
    config.data = data;
  }

  return axios(config);
};
