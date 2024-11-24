import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://192.168.0.178:1234';

const useMinhasAcoes = (userId) => {
  const [acoes, setAcoes] = useState([]);
  const [quantidade, setQuantidade] = useState('');
  const [tickerSelecionado, setTickerSelecionado] = useState('');

  useEffect(() => {
    const fetchAcoes = async () => {
      try {
        const response = await axios.get(`${API_URL}/acoes/${userId}`);
        setAcoes(response.data);
      } catch (error) {
        console.error('Erro ao buscar ações do usuário:', error);
        throw new Error('Erro ao buscar ações.');
      }
    };

    if (userId) fetchAcoes();
  }, [userId]);

  const selecionarTicker = (ticker) => {
    setTickerSelecionado(ticker);
  };

  const alterarQuantidade = (valor) => {
    setQuantidade(valor);
  };

  const venderAcao = async () => {
    if (quantidade <= 0) {
      throw new Error('Quantidade inválida para venda.');
    }

    try {
      const response = await axios.post(`${API_URL}/vender`, {
        userId,
        ticker: tickerSelecionado,
        quantidade: parseInt(quantidade, 10),
      });
      setQuantidade('');
      setTickerSelecionado('');
      const updatedResponse = await axios.get(`${API_URL}/acoes/${userId}`);
      setAcoes(updatedResponse.data);
      return response.data.message;
    } catch (error) {
      console.error('Erro ao vender ação:', error);
      throw new Error('Erro ao realizar venda.');
    }
  };

  return {
    acoes,
    quantidade,
    tickerSelecionado,
    selecionarTicker,
    alterarQuantidade,
    venderAcao,
  };
};

export default useMinhasAcoes;
