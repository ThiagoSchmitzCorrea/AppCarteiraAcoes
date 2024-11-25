import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [userId, setUserId] = useState(null);
  const [saldo, setSaldo] = useState(0);
  const [acoes, setAcoes] = useState([]);
  const [historico, setHistorico] = useState([]);

  const API_URL = 'http://192.168.0.178:1234';

  const carregarSaldo = async () => {
    try {
      const response = await axios.get(`${API_URL}/saldo/${userId}`);
      setSaldo(response.data.saldo);
    } catch (error) {
      console.error('Erro ao carregar saldo:', error);
    }
  };

  const carregarAcoes = async () => {
    try {
      const response = await axios.get(`${API_URL}/acoes/${userId}`);
      setAcoes(response.data);
    } catch (error) {
      console.error('Erro ao carregar ações:', error);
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
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
