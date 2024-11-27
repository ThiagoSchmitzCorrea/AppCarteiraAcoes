import React, { useContext, useState, useEffect } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { UserContext } from '../context/UserContext';
import { obterSaldo, realizarDeposito, realizarRetirada } from '../services/oauth';

const CarteiraTela = () => {
  const { userId, saldo, setSaldo } = useContext(UserContext);
  const [valor, setValor] = useState('');

  const fetchSaldo = async () => {
    try {
      const novoSaldo = await obterSaldo(userId);
      setSaldo(novoSaldo);
    } catch (error) {
      alert('Erro ao carregar saldo.');
    }
  };

  useEffect(() => {
    if (userId) {
      fetchSaldo();
    }
  }, [userId]);

  const handleDeposito = async () => {
    if (!valor || valor <= 0) {
      alert('Erro: Valor inválido para depósito.');
      return;
    }

    try {
      const mensagem = await realizarDeposito(userId, parseFloat(valor));
      alert(mensagem);
      setValor('');
      fetchSaldo();
    } catch (error) {
      alert('Erro ao realizar depósito.');
    }
  };

  const handleRetirada = async () => {
    if (!valor || valor <= 0) {
      alert('Erro: Valor inválido para retirada.');
      return;
    }

    try {
      const mensagem = await realizarRetirada(userId, parseFloat(valor));
      alert(mensagem);
      setValor('');
      fetchSaldo();
    } catch (error) {
      alert('Erro ao realizar retirada.');
    }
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
    padding: 20
  },
  label: {
    fontSize: 18,
    marginBottom: 10
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
    width: '80%'
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '60%',
    marginTop: 10
  }
});

export default CarteiraTela;
