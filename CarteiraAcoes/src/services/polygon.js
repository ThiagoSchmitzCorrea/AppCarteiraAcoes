import axios from 'axios';

const API_URL = 'https://api.polygon.io';
const API_KEY = 'liop4mxpOpw3E8EzZXW_tR7WfdG2gWn7';

const FIXED_TICKERS = ['PBR', 'VALE', 'ITUB', 'AAPL', 'MSFT'];

export const getDadosTickersEspecificos = async () => {
  try {
    const responses = await Promise.all(
      FIXED_TICKERS.map((ticker) =>
        axios.get(`${API_URL}/v2/aggs/ticker/${ticker}/prev`, {
          params: { apiKey: API_KEY },
        })
      )
    );

    const dados = responses.map((response) => {
      const result = response.data.results && response.data.results[0];
      if (!result) {
        console.warn(`Nenhum dado encontrado para o ticker: ${response.config.url}`);
        return {
          ticker: response.config.url.split('/').pop(), 
          price: null,
          volume: null,
        };
      }

      return {
        ticker: result.T,
        price: result.c, 
        volume: result.v, 
      };
    });

    return dados.filter((acao) => acao.price !== null); 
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
