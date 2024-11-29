import React, { useContext, useState, useEffect } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { UserContext } from '../context/UserContext';
import { obterSaldo, realizarDeposito, realizarRetirada } from '../services/oauth';

const CarteiraTela = () => {
  const { userId, saldo, setSaldo } = useContext(UserContext);
  const [valor, setValor] = useState('');

  const fetchSaldo = async () => {
    try {
      if (!userId) {
        Alert.alert('Erro', 'Usuário não autenticado. Faça login novamente.');
        return;
      }
      const novoSaldo = await obterSaldo(userId);
      setSaldo(novoSaldo);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível carregar o saldo.');
    }
  };

  useEffect(() => {
    fetchSaldo();
  }, [userId]);

  const handleDeposito = async () => {
    const valorNumerico = parseFloat(valor);
    if (!valor || valorNumerico <= 0) {
      Alert.alert('Erro', 'Digite um valor válido para depósito.');
      return;
    }

    try {
      const mensagem = await realizarDeposito(userId, valorNumerico);
      Alert.alert('Sucesso', mensagem);
      setValor('');
      fetchSaldo();
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível realizar o depósito.');
    }
  };

  const handleRetirada = async () => {
    const valorNumerico = parseFloat(valor);
    if (!valor || valorNumerico <= 0) {
      Alert.alert('Erro', 'Digite um valor válido para retirada.');
      return;
    }

    try {
      const mensagem = await realizarRetirada(userId, valorNumerico);
      Alert.alert('Sucesso', mensagem);
      setValor('');
      fetchSaldo();
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível realizar a retirada.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Saldo Atual: R$ {saldo ? saldo.toFixed(2) : 'Carregando...'}</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite o valor"
        keyboardType="numeric"
        value={valor}
        onChangeText={setValor}
      />
      <View style={styles.buttonContainer}>
        <Button title="Depositar" onPress={handleDeposito} />
        <Button title="Retirar" onPress={handleRetirada} />
      </View>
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
    fontWeight: 'bold',
    color: '#4A4A4A',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
    width: '80%',
    backgroundColor: '#fff',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '60%',
    marginTop: 10,
  },
});

export default CarteiraTela;
