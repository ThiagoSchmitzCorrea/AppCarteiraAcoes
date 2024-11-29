import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_URL = 'https://stockhub-rojk.onrender.com';

export const adicionarUsuario = async (nome, email, senha) => {
  try {
    const response = await axios.post(`${API_URL}/register`, { nome, email, senha });

    if (response.status === 201) {
      return { sucesso: true, mensagem: 'Usuário registrado com sucesso.' };
    } else {
      return { sucesso: false, mensagem: 'Erro ao registrar usuário.' };
    }
  } catch (error) {
    console.error('Erro ao registrar usuário:', error.message);
    return { sucesso: false, mensagem: 'Erro ao registrar usuário. Verifique se o email já está em uso.' };
  }
};

export const realizarLogin = async (email, senha) => {
  try {
    const resposta = await axios.post(`${API_URL}/login`, { email, senha });

    if (resposta.data.sucesso) {
      const { token, userId, nome } = resposta.data;

      if (!token) {
        throw new Error('Token não retornado pela API.');
      }

      await AsyncStorage.setItem('token', token);
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

      return { sucesso: true, userId, nome };
    } else {
      return { sucesso: false, mensagem: resposta.data.mensagem };
    }
  } catch (error) {
    console.error('Erro ao fazer login:', error.message);
    return { sucesso: false, mensagem: 'Erro ao fazer login. Verifique suas credenciais ou tente novamente.' };
  }
};


axios.interceptors.request.use(
  async (config) => {
    if (config.url.includes('polygon.io')) {
      return config; 
    }

    const token = await AsyncStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);



export const obterSaldo = async (userId) => {
  try {
    const response = await axios.get(`${API_URL}/saldo/${userId}`);
    return response.data.saldo;
  } catch (error) {
    console.error('Erro ao obter saldo:', error.message);
    throw new Error('Erro ao obter saldo.');
  }
};

export const realizarDeposito = async (userId, valor) => {
  try {
    const response = await axios.post(`${API_URL}/deposito`, { userId, valor });
    return response.data.message;
  } catch (error) {
    console.error('Erro ao realizar depósito:', error.message);
    throw new Error('Erro ao realizar depósito.');
  }
};

export const realizarRetirada = async (userId, valor) => {
  try {
    const response = await axios.post(`${API_URL}/retirada`, { userId, valor });
    return response.data.message;
  } catch (error) {
    console.error('Erro ao realizar retirada:', error.message);
    throw new Error('Erro ao realizar retirada.');
  }
};

export const comprarAcao = async (userId, ticker, price, quantidade) => {
  try {
    const response = await axios.post(`${API_URL}/comprar`, { userId, ticker, price, quantidade });
    return response.data.message;
  } catch (error) {
    console.error('Erro ao comprar ação:', error.message);
    throw new Error('Erro ao registrar compra de ações.');
  }
};

export const obterAcoesDoUsuario = async (userId) => {
  try {
    const response = await axios.get(`${API_URL}/acoes/${userId}`);
    return response.data;
  } catch (error) {
    console.error('Erro ao buscar ações do usuário:', error.message);
    throw new Error('Erro ao buscar ações do usuário.');
  }
};

export const venderAcao = async (userId, ticker, quantidade) => {
  try {
    const response = await axios.post(`${API_URL}/vender`, { userId, ticker, quantidade });
    return response.data.message;
  } catch (error) {
    console.error('Erro ao vender ação:', error.message);
    throw new Error('Erro ao registrar venda de ações.');
  }
};

export const obterRentabilidade = async (userId) => {
  try {
    const response = await axios.get(`${API_URL}/rentabilidade/${userId}`);
    return response.data;
  } catch (error) {
    console.error('Erro ao obter rentabilidade:', error.message);
    throw new Error('Erro ao obter rentabilidade.');
  }
};

export const sincronizarPrecos = async (userId) => {
  try {
    const response = await axios.post(`${API_URL}/sincronizar-precos`, { userId });
    return response.data.message;
  } catch (error) {
    console.error('Erro ao sincronizar preços:', error.message);
    throw new Error('Erro ao sincronizar preços.');
  }
};

export const calcularDividendos = async (userId) => {
  try {
    const response = await axios.post(`${API_URL}/calcular-dividendos`, { userId });
    return response.data;
  } catch (error) {
    console.error('Erro ao calcular dividendos:', error.message);
    throw new Error('Erro ao calcular dividendos.');
  }
};

export const obterHistoricoDividendos = async (userId) => {
  try {
    const response = await axios.get(`${API_URL}/dividendos/${userId}`);
    return response.data;
  } catch (error) {
    console.error('Erro ao obter histórico de dividendos:', error.message);
    throw new Error('Erro ao obter histórico de dividendos.');
  }
};

export const isAuthenticated = async () => {
  const token = await AsyncStorage.getItem('userId');
  return !!token;
};

export const getUserName = async () => {
  return await AsyncStorage.getItem('userName');
};

export const logout = async () => {
  await AsyncStorage.removeItem('userId');
  await AsyncStorage.removeItem('userName');
};
