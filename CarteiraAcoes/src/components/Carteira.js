import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export default function CarteiraComponent() {
  const [saldo, setSaldo] = useState(1000); // Saldo inicial
  const [minhasAcoes, setMinhasAcoes] = useState([]); // Lista de ações compradas

  const comprarAtivo = (ativo) => {
    if (saldo >= ativo.price) {
      setSaldo(saldo - ativo.price);
      setMinhasAcoes((prev) => [...prev, ativo]); // Adiciona o ativo à lista de ações compradas
      alert(`Você comprou ${ativo.symbol} por R$ ${ativo.price.toFixed(2)}`);
    } else {
      alert('Saldo insuficiente');
    }
  };

  // Função para depósito
  const depositar = () => {
    const valorNumerico = parseFloat(valor);
    if (valorNumerico > 0) {
      setSaldo(saldo + valorNumerico);
      setValor('');
    } else {
      alert('Insira um valor válido para depósito.');
    }
  };

  // Função para retirada
  const retirar = () => {
    const valorNumerico = parseFloat(valor);
    if (valorNumerico > 0 && valorNumerico <= saldo) {
      setSaldo(saldo - valorNumerico);
      setValor('');
    } else {
      alert('Insira um valor válido para retirada.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Carteira</Text>
      <Text style={styles.saldo}>Saldo disponível: R$ {saldo.toFixed(2)}</Text>
      
      <TextInput
        style={styles.input}
        placeholder="Digite o valor"
        keyboardType="numeric"
        value={valor}
        onChangeText={setValor}
      />
      
      <TouchableOpacity style={styles.button} onPress={depositar}>
        <Text style={styles.buttonText}>Depositar</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.button} onPress={retirar}>
        <Text style={styles.buttonText}>Retirar</Text>
      </TouchableOpacity>
      <Text>Saldo disponível: R$ {saldo.toFixed(2)}</Text>
      <AcoesView onBuyAsset={comprarAtivo} />
  </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f2f5',
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#004d40',
    textAlign: 'center',
    marginBottom: 20,
  },
  saldo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#004d40',
    marginBottom: 20,
  },
  input: {
    width: '80%',
    backgroundColor: '#ffffff',
    borderColor: '#e0e0e0',
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#4caf50',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginVertical: 5,
    width: '80%',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
