import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [userId, setUserId] = useState(null);
  const [saldo, setSaldo] = useState(0);
  const [acoes, setAcoes] = useState([]);
  const [historico, setHistorico] = useState([]);
  const [notas, setNotas] = useState([]);

  const API_URL = 'https://stockhub-rojk.onrender.com';

  const carregarToken = async () => {
    const token = await AsyncStorage.getItem('token');
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    }
  };

  useEffect(() => {
    carregarToken();
  }, []);

  const carregarSaldo = async () => {
    try {
      console.log('Carregando saldo do usuário...');
      const response = await axios.get(`${API_URL}/saldo/${userId}`);
      console.log('Saldo recebido:', response.data.saldo);
      setSaldo(response.data.saldo);
    } catch (error) {
      console.error('Erro ao carregar saldo:', error.message);
    }
  };
  
  const carregarAcoes = async () => {
    try {
      console.log('Carregando ações do usuário...');
      const response = await axios.get(`${API_URL}/acoes/${userId}`);
      console.log('Ações recebidas:', response.data);
      setAcoes(response.data);
    } catch (error) {
      console.error('Erro ao carregar ações:', error.message);
    }
  };
  

  const carregarHistorico = async () => {
    try {
      const response = await axios.get(`${API_URL}/historico/${userId}`);
      setHistorico(response.data);
    } catch (error) {
      console.error('Erro ao carregar histórico:', error);
    }
  };

  const carregarNotas = async () => {
    try {
      const response = await axios.get(`${API_URL}/notas/${userId}`);
      setNotas(response.data);
    } catch (error) {
      console.error('Erro ao carregar notas:', error);
    }
  };

  const adicionarNota = async (ticker, note) => {
    try {
      await axios.post(`${API_URL}/nota`, { userId, ticker, note });
      await carregarNotas();
    } catch (error) {
      console.error('Erro ao adicionar nota:', error);
    }
  };

  const atualizarNota = async (ticker, note) => {
    try {
      await axios.put(`${API_URL}/nota`, { userId, ticker, note });
      await carregarNotas();
    } catch (error) {
      console.error('Erro ao atualizar nota:', error);
    }
  };

  const atualizarSaldo = async () => {
    await carregarSaldo();
  };

  const atualizarAcoes = async () => {
    await carregarAcoes();
  };

  useEffect(() => {
    if (userId) {
      carregarSaldo();
      carregarAcoes();
      carregarHistorico();
      carregarNotas();
    }
  }, [userId]);

  return (
    <UserContext.Provider
      value={{
        userId,
        setUserId,
        saldo,
        setSaldo,
        carregarSaldo,
        atualizarSaldo,
        acoes,
        setAcoes,
        carregarAcoes,
        atualizarAcoes,
        historico,
        setHistorico,
        carregarHistorico,
        notas,
        carregarNotas,
        adicionarNota,
        atualizarNota,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
