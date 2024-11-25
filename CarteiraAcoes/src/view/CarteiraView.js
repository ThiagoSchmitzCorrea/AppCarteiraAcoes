import React, { useContext, useState } from 'react'; 
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { UserContext } from '../context/UserContext';
import { realizarDeposito, realizarRetirada } from '../components/Carteira';

const CarteiraView = () => {
  const { userId, saldo, setSaldo } = useContext(UserContext);
  const [valor, setValor] = useState('');

  const handleDeposito = async () => {
    try {
      await realizarDeposito(userId, parseFloat(valor), setSaldo, setValor);
    } catch (error) {
      alert('Erro ao realizar depósito');
    }
  };

  const handleRetirada = async () => {
    try {
      await realizarRetirada(userId, parseFloat(valor), setSaldo, setValor);
    } catch (error) {
      alert('Erro ao realizar retirada');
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

export default CarteiraView;
