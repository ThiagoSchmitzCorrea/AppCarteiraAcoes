import React, { useContext, useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, Alert } from 'react-native';
import { UserContext } from '../context/UserContext';
import { calcularEDepositarDividendos, obterDividendos } from '../components/Dividendo';

const DividendoView = () => {
  const { userId } = useContext(UserContext);
  const [dividendos, setDividendos] = useState([]);

  useEffect(() => {
    const carregarDividendos = async () => {
      try {
        const dividendosArmazenados = await obterDividendos(userId);
        console.log('Dividendos carregados:', dividendosArmazenados);
        setDividendos(dividendosArmazenados);
      } catch (error) {
        Alert.alert('Erro', 'Não foi possível carregar os dividendos.');
      }
    };

    const adicionarDividendos = async () => {
      try {
        const novosDividendos = await calcularEDepositarDividendos(userId);
        setDividendos((prevDividendos) => [
          ...novosDividendos,
          ...prevDividendos,
        ]);
      } catch (error) {
        Alert.alert('Erro', 'Erro ao adicionar dividendos automaticamente.');
      }
    };

    carregarDividendos();

    const intervalo = setInterval(() => {
      adicionarDividendos();
    }, 720000);

    return () => clearInterval(intervalo);
  }, [userId]);

  const renderItem = ({ item }) => (
    <View style={styles.itemContainer}>
      <Text style={styles.ticker}>Ticker: {item.ticker}</Text>
      <Text>Valor Recebido: R$ {item.valor.toFixed(2)}</Text>
      <Text>
        Data: {item.created_at ? new Date(item.created_at).toLocaleString() : 'N/A'}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dividendos Recebidos</Text>
      <FlatList
        data={dividendos}
        renderItem={renderItem}
        keyExtractor={(item, index) => `${item.ticker}-${index}`}
        contentContainerStyle={styles.list}
      />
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
    textAlign: 'center',
    marginBottom: 20,
  },
  list: {
    paddingBottom: 20,
  },
  itemContainer: {
    padding: 10,
    backgroundColor: '#fff',
    marginBottom: 10,
    borderRadius: 5,
  },
  ticker: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default DividendoView;
