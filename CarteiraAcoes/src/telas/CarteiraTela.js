import React, { useContext, useState, useEffect } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import axios from 'axios';
import { UserContext } from '../context/UserContext';

const API_URL = 'http://192.168.0.178:1234';

const CarteiraTela = () => {
  const { userId, saldo, setSaldo } = useContext(UserContext);
  const [valor, setValor] = useState('');

  const fetchSaldo = async () => {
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
      alert('Erro ao carregar saldo.');
    }
  };

  useEffect(() => {
    fetchSaldo();
  }, [userId]);

  const realizarDeposito = async (valor) => {
    if (!userId) {
      console.error('Erro: userId está indefinido');
      alert('Erro ao realizar depósito: ID de usuário não encontrado.');
      return;
    }
    if (!valor || valor <= 0) {
      alert('Erro: Valor inválido para depósito.');
      return;
    }
    try {
      const response = await axios.post(`${API_URL}/deposito`, { userId, valor });
      alert(response.data.message);
      setValor('');
      await fetchSaldo();
    } catch (error) {
      console.error('Erro ao realizar depósito:', error);
      alert('Erro ao realizar depósito.');
    }
  };

  const realizarRetirada = async (valor) => {
    if (!userId) {
      console.error('Erro: userId está indefinido');
      alert('Erro ao realizar retirada: ID de usuário não encontrado.');
      return;
    }
    if (!valor || valor <= 0) {
      alert('Erro: Valor inválido para retirada.');
      return;
    }
    try {
      const response = await axios.post(`${API_URL}/retirada`, { userId, valor });
      alert(response.data.message);
      setValor('');
      await fetchSaldo();
    } catch (error) {
      console.error('Erro ao realizar retirada:', error);
      alert('Erro ao realizar retirada.');
    }
  };

  const handleDeposito = () => {
    realizarDeposito(parseFloat(valor));
  };

  const handleRetirada = () => {
    realizarRetirada(parseFloat(valor));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Saldo Atual: R$ {saldo.toFixed(2)}</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite o valor"
        keyboardType="numeric"
        value={valor}
        onChangeText={setValor}
      />
      <Button title="Depositar" onPress={handleDeposito} />
      <Button title="Retirar" onPress={handleRetirada} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  label: {
    fontSize: 18,
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
    width: '80%',
  },
});

export default CarteiraTela;
