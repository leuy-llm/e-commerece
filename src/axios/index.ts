import axios from "axios";

const axiosApiV1 = axios.create({
    baseURL: import.meta.env.VITE_API_URL as string,
    headers: {
        "Content-Type": "application/json",
    },
});

axiosApiV1.interceptors.response.use(
    (response) => response,
    (error) => {
        throw error;
    }
);

axiosApiV1.interceptors.request.use(
    (config) => config,
    (error) => {
        throw error;
    }
);

export default axiosApiV1;
