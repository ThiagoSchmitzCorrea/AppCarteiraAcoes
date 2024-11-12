import axios from 'axios';

const API_KEY = 'liop4mxpOpw3E8EzZXW_tR7WfdG2gWn7';
const BASE_URL = 'https://api.polygon.io';

export const getLatestPrices = async (symbols) => {
    try {
        const requests = symbols.map((symbol) =>
            axios.get(`${BASE_URL}/v2/aggs/ticker/${symbol}/prev`, {
                params: { apiKey: API_KEY },
            })
        );

        const responses = await Promise.all(requests);

        return responses.map((response) => {
            const result = response.data.results[0];
            return {
                symbol: response.data.ticker,
                price: result.c,
                volume: result.v,
            };
        });
    } catch (error) {
        console.error('Erro ao obter preços de ações:', error);
        return [];
    }
};
