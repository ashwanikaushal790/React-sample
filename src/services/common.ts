import axios from "axios";
import { API_BASE_URL, API_KEY } from "../utils/constants";

// ======== Personal profile update Api call =================
export const weatherApiCall = async (searchQuery: string) => {
  return axios
    .get(`${API_BASE_URL}?key=${API_KEY}&q=${searchQuery}`, {
      headers: {
        "Content-Type": "application/json",
      },
    })
    .then((response) => {
      return { data: response.data, status: response.status };
    })
    .catch((error) => error.response);
};
