import axios from 'axios';

const API_URL = 'http://192.168.0.178:1234';

const PERCENTUAL_DIVIDENDO = 0.02; 

export const calcularEDepositarDividendos = async (userId) => {
  try {
    const response = await axios.get(`${API_URL}/acoes/${userId}`);
    const acoes = response.data;

    if (!acoes || acoes.length === 0) {
      console.warn('Nenhuma ação encontrada para o usuário.');
      return [];
    }

    const detalhesDividendos = [];

    for (const acao of acoes) {
      const valorDividendo = acao.quantidade && acao.price
        ? acao.quantidade * acao.price * PERCENTUAL_DIVIDENDO
        : 0;

      if (valorDividendo <= 0) {
        console.warn(`Dividendo ignorado para ${acao.ticker}: valor inválido.`);
        continue;
      }

      const registroResponse = await axios.post(`${API_URL}/registrar-dividendo`, {
        userId,
        ticker: acao.ticker,
        quantidade: acao.quantidade,
        valor: valorDividendo,
      });

      detalhesDividendos.push({
        ticker: registroResponse.data.ticker,
        valor: registroResponse.data.valor
          ? parseFloat(registroResponse.data.valor).toFixed(2)
          : '0.00', 
        created_at: new Date().toISOString(),
      });
    }

    return detalhesDividendos;
  } catch (error) {
    console.error('Erro ao calcular e registrar dividendos:', error.message);
    throw new Error('Erro ao calcular dividendos.');
  }
};

export const obterDividendos = async (userId) => {
  try {
    const response = await axios.get(`${API_URL}/dividendos/${userId}`);
    return response.data;
  } catch (error) {
    console.error('Erro ao obter dividendos:', error.message);
    throw new Error('Erro ao obter dividendos.');
  }
};
