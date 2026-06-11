import axios from "axios";

export const BASE_URL = 'https://www.googleapis.com/youtube/v3';

const YOUTUBE_API_KEYS = [
    "AIzaSyC0asIclHzk2LX44nXbndGN-Xl-jDqaXA8", // 707 (Verified & Active)
    "AIzaSyAUkh89byI2QypvQsnm9VQQeLJ6ELLgzDw", // Verified & Active
    "AIzaSyCdqQoNaRQb21i1OPOoENCmRGXpNFh6V7g", // Verified & Active
    "AIzaSyCY3P7ze8h53c-HwbfZLdu69rz42L6Ap1k", // Verified & Active
    "AIzaSyBNbqtpmyWerBFClGWxOyzwmjFQgeFaYts", // totototopark (Verified & Active)
    "AIzaSyBkFkNOdWQEeZkuuAM3laY3Y8e0UJ9AaaU", // totototopark (Verified & Active)
    "AIzaSyBBIzUdjCwCO3R57TEJZHNflr1s3L-QBYA"  // totototopark (Verified & Active)
];

let currentKeyIndex = 0;

export const fetchFromAPI = async (url) => {
    // Attempt key rotation if errors occur
    for (let attempt = 0; attempt < YOUTUBE_API_KEYS.length; attempt++) {
        const activeKey = YOUTUBE_API_KEYS[currentKeyIndex];
        
        // Parse the url to extract query parameters and clean the path
        const querySymbolIndex = url.indexOf('?');
        const path = querySymbolIndex !== -1 ? url.substring(0, querySymbolIndex) : url;
        const queryString = querySymbolIndex !== -1 ? url.substring(querySymbolIndex + 1) : '';
        
        // Parse existing query parameters
        const urlParams = {};
        if (queryString) {
            queryString.split('&').forEach(param => {
                const [key, value] = param.split('=');
                if (key) {
                    urlParams[key] = decodeURIComponent(value || '');
                }
            });
        }

        const options = {
            params: {
                maxResults: '48',
                key: activeKey,
                ...urlParams
            }
        };

        try {
            const { data } = await axios.get(`${BASE_URL}/${path}`, options);
            return data;
        } catch (error) {
            console.warn(`API Key index ${currentKeyIndex} failed. Rotating key...`);
            currentKeyIndex = (currentKeyIndex + 1) % YOUTUBE_API_KEYS.length;
            if (attempt === YOUTUBE_API_KEYS.length - 1) {
                throw error; // If all keys fail, propagate error
            }
        }
    }
};
