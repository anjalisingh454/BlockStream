import axios from 'axios';

const api = axios.create({
    baseURL: 'http://127.0.0.1:5000/api',
    timeout: 30000, // Increase to 30s as Bitcoin indexer can be slow
});

export const getBlocks = async (chain?: string, limit = 10, offset = 0) => {
    const params: any = { limit, offset };
    if (chain) params.chain = chain;
    const response = await api.get('/blocks', { params });
    return response.data;
};

export const getBlock = async (id: string) => {
    const response = await api.get(`/blocks/${id}`);
    return response.data;
};

export const getTx = async (hash: string) => {
    const response = await api.get(`/txs/${hash}`);
    return response.data;
};

export const search = async (q: string) => {
    // Catch 404
    try {
        const response = await api.get('/search', { params: { q } });
        return response.data;
    } catch (error) {
        return null;
    }
};

export default api;
