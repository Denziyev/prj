import axios from "axios";

const axiosInstance = axios.create({
    baseURL: "http://localhost:1337/api",
    timeout: 1000,
});

export const getApi = async (url) => {
    try {
        const response = await axiosInstance.get(url);
        return response.data;
    } catch (error) {
        console.error(error);
    }
}