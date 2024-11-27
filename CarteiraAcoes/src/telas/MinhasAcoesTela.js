import React, { useState, useEffect, useContext } from 'react';
import { View, Text, FlatList, TextInput, Button, StyleSheet, Alert } from 'react-native';
import axios from 'axios';
import { UserContext } from '../context/UserContext';

const API_URL = 'http://192.168.0.178:1234';

const MinhasAcoesTela = () => {
  const { userId, carregarSaldo, atualizarAcoes, carregarHistorico } = useContext(UserContext);
  const [acoes, setAcoes] = useState([]);
  const [quantidade, setQuantidade] = useState('');
  const [tickerSelecionado, setTickerSelecionado] = useState('');

  const fetchAcoes = async () => {
    try {
      const response = await axios.get(`${API_URL}/acoes/${userId}`);
      setAcoes(response.data);
    } catch (error) {
      console.error('Erro ao buscar ações do usuário:', error);
    }
  };

  useEffect(() => {
    if (userId) {
      fetchAcoes();
      atualizarAcoes();
    }
  }, [userId]);

  const filtrarAcoesValidas = (acoes) => acoes.filter((acao) => acao.quantidade > 0);

  const selecionarTicker = (ticker) => {
    setTickerSelecionado(ticker);
  };

  const alterarQuantidade = (valor) => {
    setQuantidade(valor);
  };

  const handleVender = async () => {
    if (!tickerSelecionado) {
      Alert.alert('Erro', 'Selecione uma ação para vender.');
      return;
    }

    if (!quantidade || quantidade <= 0) {
      Alert.alert('Erro', 'Insira uma quantidade válida.');
      return;
    }

    try {
      const response = await axios.post(`${API_URL}/vender`, {
        userId,
        ticker: tickerSelecionado,
        quantidade: parseInt(quantidade, 10),
      });

      Alert.alert('Sucesso', response.data.message);

      setQuantidade('');
      setTickerSelecionado('');
      await fetchAcoes();
      await carregarSaldo();
      await carregarHistorico();
    } catch (error) {
      console.error('Erro ao vender ação:', error);
      Alert.alert('Erro', 'Erro ao realizar a venda.');
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.acaoContainer}>
      <Text style={styles.ticker}>{item.ticker}</Text>
      <Text>Preço: R$ {item.price.toFixed(2)}</Text>
      <Text>Quantidade: {item.quantidade}</Text>
      <Button title="Selecionar" onPress={() => selecionarTicker(item.ticker)} />
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Minhas Ações</Text>
      <FlatList
        data={filtrarAcoesValidas(acoes)}
        renderItem={renderItem}
        keyExtractor={(item) => item.ticker}
        ListEmptyComponent={<Text style={styles.emptyText}>Você ainda não possui ações.</Text>}
      />
      {tickerSelecionado ? (
        <View style={styles.actionsContainer}>
          <Text style={styles.selected}>Selecionado: {tickerSelecionado}</Text>
          <TextInput
            style={styles.input}
            placeholder="Quantidade para vender"
            keyboardType="numeric"
            value={quantidade}
            onChangeText={alterarQuantidade}
          />
          <Button title="Vender" onPress={handleVender} />
        </View>
      ) : (
        <Text style={styles.prompt}>Selecione uma ação para vender.</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f2f5',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  acaoContainer: {
    backgroundColor: '#ffffff',
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  ticker: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  actionsContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  selected: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 10,
    width: '100%',
    marginBottom: 10,
  },
  prompt: {
    marginTop: 20,
    fontSize: 16,
    textAlign: 'center',
    color: '#666',
  },
  emptyText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#999',
  },
});

export default MinhasAcoesTela;