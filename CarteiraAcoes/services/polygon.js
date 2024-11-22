import axios from 'axios';

const API_URL = 'https://api.polygon.io';
const API_KEY = 'liop4mxpOpw3E8EzZXW_tR7WfdG2gWn7';

// Função para obter a lista de empresas (tickers)
export const getEmpresas = async () => {
  try {
    const response = await axios.get(`${API_URL}/v3/reference/tickers`, {
      params: {
        apiKey: API_KEY,
        type: 'CS',
        market: 'stocks',
        active: true,
        limit: 100, // Limita a 100 resultados por página
      },
    });

    console.log('Lista de empresas recebida:', response.data.results);
    return response.data.results || [];
  } catch (error) {
    console.error('Erro ao obter lista de empresas:', error);
    return [];
  }
};

// Função para obter a última cotação de um ticker específico
export const getUltimaCotacao = async (ticker) => {
  try {
    const response = await axios.get(`${API_URL}/v2/aggs/ticker/${ticker}/prev`, {
      params: {
        apiKey: API_KEY,
      },
    });

    if (response.data && response.data.results && response.data.results.length > 0) {
      console.log(`Última cotação para ${ticker}:`, response.data.results[0]);
      return response.data.results[0];
    } else {
      console.warn(`Nenhuma cotação encontrada para o ticker ${ticker}`);
      return null;
    }
  } catch (error) {
    console.error(`Erro ao obter cotação para o ticker ${ticker}:`, error);
    return null;
  }
};

// Função para obter cotações com limite de 5 requisições
export const getCotacoesComLimite = async (tickers) => {
  const maxRequisicoes = 4;
  const resultados = [];

  const tickersLimitados = tickers.slice(0, maxRequisicoes);

  for (const ticker of tickersLimitados) {
    try {
      const cotacao = await getUltimaCotacao(ticker);
      if (cotacao && cotacao.T) {
        resultados.push(cotacao);
      }
    } catch (error) {
      console.error(`Erro ao obter cotação para o ticker ${ticker}:`, error);
    }
  }

  return resultados;
};

// Função para obter o nome de uma empresa baseado no ticker
export const getNomeEmpresaPorTicker = async (ticker) => {
    try {
        const response = await axios.get(`${API_URL}/v3/reference/tickers`, {
            params: {
                apiKey: API_KEY,
                ticker: ticker,
            },
        });

        if (response.data.results && response.data.results.length > 0) {
            return response.data.results[0].name; // Retorna o nome da empresa
        } else {
            console.warn(`Nome da empresa não encontrado para o ticker: ${ticker}`);
            return ticker; // Retorna o próprio ticker como fallback
        }
    } catch (error) {
        console.error(`Erro ao buscar nome para o ticker ${ticker}:`, error);
        return ticker; // Retorna o ticker como fallback em caso de erro
    }
};
