import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000'; // Hardcoded for now, or use import.meta.env.VITE_API_URL

export const shortenUrl = async (longUrl: string) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/shorten`, { originalUrl: longUrl });
        return response.data;
    } catch (error) {
        throw error;
    }
};
