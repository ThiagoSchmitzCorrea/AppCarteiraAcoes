import axios from 'axios';

const API_URL = 'http://192.168.0.178:1234';

export const calcularDividendos = async (userId) => {
  try {
    const response = await axios.post(`${API_URL}/calcular-dividendos`, { userId });
    return response.data;
  } catch (error) {
    console.error('Erro ao calcular dividendos:', error.message);
    throw new Error('Erro ao calcular dividendos.');
  }
};
