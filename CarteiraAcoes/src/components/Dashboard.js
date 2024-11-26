import axios from 'axios';

const API_URL = 'http://192.168.0.178:1234';

export const getRentabilidade = async (userId) => {
  try {
    const response = await axios.get(`${API_URL}/rentabilidade/${userId}`);
    return response.data;
  } catch (error) {
    console.error('Erro ao buscar rentabilidade:', error.message);
    throw new Error('Erro ao buscar rentabilidade.');
  }
};

export const sincronizarPrecos = async (userId) => {
  try {
    const response = await axios.post(`${API_URL}/sincronizar-precos`, { userId });
    return response.data;
  } catch (error) {
    console.error('Erro ao sincronizar preços:', error.message);
    throw new Error('Erro ao sincronizar preços.');
  }
};
