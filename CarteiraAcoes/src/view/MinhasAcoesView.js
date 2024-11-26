import React, { useContext, useEffect } from 'react';
import { View, Text, FlatList, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { UserContext } from '../context/UserContext';
import MinhasAcoes from '../components/MinhasAcoes';

const MinhasAcoesView = () => {
  const { userId, atualizarAcoes, carregarHistorico, acoes } = useContext(UserContext);
  const {
    quantidade,
    tickerSelecionado,
    selecionarTicker,
    alterarQuantidade,
    venderAcao,
  } = MinhasAcoes(userId);

  useEffect(() => {
    atualizarAcoes();
  }, []);

  const filtrarAcoesValidas = (acoes) => acoes.filter((acao) => acao.quantidade > 0);

  const handleVender = async () => {
    try {
      const message = await venderAcao();
      Alert.alert('Sucesso', message);
      await atualizarAcoes();
      await carregarHistorico();
    } catch (error) {
      Alert.alert('Erro', 'Erro ao vender ação.');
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
      />
      {tickerSelecionado ? (
        <>
          <Text style={styles.selected}>Selecionado: {tickerSelecionado}</Text>
          <TextInput
            style={styles.input}
            placeholder="Quantidade para vender"
            keyboardType="numeric"
            value={quantidade}
            onChangeText={alterarQuantidade}
          />
          <Button title="Vender" onPress={handleVender} />
        </>
      ) : (
        <Text style={styles.prompt}>Selecione uma ação para vender.</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 20, 
    backgroundColor: '#f0f2f5' 
  },
  title: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    marginBottom: 20 
  },
  acaoContainer: { 
    padding: 10, 
    backgroundColor: '#fff', 
    marginBottom: 10, 
    borderRadius: 5 
  },
  ticker: { 
    fontSize: 18, 
    fontWeight: 'bold' 
  },
  selected: { 
    marginVertical: 10, 
    fontSize: 16, 
    fontWeight: 'bold', 
    color: '#004d40' 
  },
  input: { 
    borderWidth: 1, 
    borderColor: '#ccc', 
    borderRadius: 5, 
    padding: 10, 
    marginBottom: 10 
  },
  prompt: { 
    marginTop: 20, 
    fontSize: 16, 
    color: '#666' 
  },
});

export default MinhasAcoesView;
