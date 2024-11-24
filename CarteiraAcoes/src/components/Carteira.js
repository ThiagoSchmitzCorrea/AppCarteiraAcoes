import axios from 'axios';

const API_URL = 'http://192.168.0.178:1234';

export const getSaldo = async (userId, setSaldo) => {
  if (!userId) {
      console.error('Erro: userId está indefinido');
      alert('Erro ao obter saldo: ID de usuário não encontrado.');
      return;
  }
  try {
      const response = await axios.get(`${API_URL}/saldo/${userId}`);
      setSaldo(response.data.saldo);
  } catch (error) {
      console.error('Erro ao obter saldo:', error);
      throw new Error('Erro ao obter saldo');
  }
};

export const realizarDeposito = async (userId, valor, setSaldo, setValor) => {
  if (!userId) {
      console.error('Erro: userId está indefinido');
      alert('Erro ao realizar depósito: ID de usuário não encontrado.');
      return;
  }
  if (valor <= 0) {
      alert('Erro: Valor inválido para depósito.');
      return;
  }
  try {
      const response = await axios.post(`${API_URL}/deposito`, { userId, valor });
      alert(response.data.message);
      setValor('');
      await getSaldo(userId, setSaldo);
  } catch (error) {
      console.error('Erro ao realizar depósito:', error);
      alert('Erro ao realizar depósito');
  }
};

export const realizarRetirada = async (userId, valor, setSaldo, setValor) => {
  if (!userId) {
      console.error('Erro: userId está indefinido');
      alert('Erro ao realizar retirada: ID de usuário não encontrado.');
      return;
  }
  if (valor <= 0) {
      alert('Erro: Valor inválido para retirada.');
      return;
  }
  try {
      const response = await axios.post(`${API_URL}/retirada`, { userId, valor });
      alert(response.data.message);
      setValor('');
      await getSaldo(userId, setSaldo);
  } catch (error) {
      console.error('Erro ao realizar retirada:', error);
      alert('Erro ao realizar retirada');
  }
};

