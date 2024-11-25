import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_URL = 'http://192.168.0.178:1234';

export const adicionarUsuario = async (nome, email, senha) => {
  try {
    const resposta = await axios.post(`${API_URL}/register`, { nome, email, senha });
    return { sucesso: true, mensagem: 'Usuário registrado com sucesso.' };
  } catch (error) {
    console.error('Erro ao registrar usuário:', error);
    return { sucesso: false, mensagem: 'Erro ao registrar usuário.' };
  }
};

export const realizarLogin = async (email, senha) => {
  try {
    const resposta = await axios.post(`${API_URL}/login`, { email, senha });

    if (resposta.data.auth) {
      await AsyncStorage.setItem('userToken', resposta.data.token);
      await AsyncStorage.setItem('userName', resposta.data.nome);
      return { sucesso: true, nome: resposta.data.nome };
    } else {
      return { sucesso: false, mensagem: 'Autenticação falhou.' };
    }
  } catch (error) {
    console.error('Erro ao fazer login:', error);
    return { sucesso: false, mensagem: 'Erro ao fazer login.' };
  }
};

export const isAuthenticated = async () => {
  const token = await AsyncStorage.getItem('userToken');
  return !!token;
};

export const getUserName = async () => {
  return await AsyncStorage.getItem('userName');
};

export const logout = async () => {
  await AsyncStorage.removeItem('userToken');
  await AsyncStorage.removeItem('userName');
};
