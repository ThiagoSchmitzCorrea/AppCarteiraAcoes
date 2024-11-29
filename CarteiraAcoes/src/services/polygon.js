import axios from 'axios';

const polygonInstance = axios.create();
const API_URL = 'https://api.polygon.io';
const API_KEY = '4CGp42KiBMk2ZIY6XNjNCtLMqsQwk5nP';

const FIXED_TICKERS = ['PBR', 'VALE', 'ITUB', 'AAPL', 'MSFT'];

export const getDadosTickersEspecificos = async () => {
  try {
    const responses = await Promise.all(
      FIXED_TICKERS.map(async (ticker) => {
        const url = `${API_URL}/v2/aggs/ticker/${ticker}/prev?apiKey=${API_KEY}`;
        console.log('URL formada:', url); 
        const response = await polygonInstance.get(url, {
          params: { apiKey: API_KEY },
        });
        return response.data.results[0]; 
      })
    );
    return responses.filter((res) => res !== null);
  } catch (error) {
    console.error('Erro ao buscar dados dos tickers específicos:', error.message);
    return [];
  }
};


export const getDadosTickersEspecificosSemInterferencias = async () => {
  try {
    const responses = await Promise.all(
      FIXED_TICKERS.map(async (ticker) => {
        const url = `${API_URL}/v2/aggs/ticker/${ticker}/prev`;
        console.log(`URL chamada sem interceptores: ${url}`);
        const response = await polygonInstance.get(url, {
          params: { apiKey: API_KEY },
        });
        return response.data.results[0];
      })
    );

    const dados = responses.filter((res) => res !== null); 
    return dados;
  } catch (error) {
    console.error('Erro ao buscar dados dos tickers específicos:', error.message);
    return [];
  }
};

export const getEmpresas = async () => {
  try {
    const response = await axios.get(`${API_URL}/v3/reference/tickers`, {
      params: {
        apiKey: API_KEY,
        type: 'CS',
        market: 'stocks',
        active: true,
        limit: 10,
      },
    });

    console.log('Lista de empresas recebida:', response.data.results);
    return response.data.results || [];
  } catch (error) {
    console.error('Erro ao obter lista de empresas:', error);
    return [];
  }
};