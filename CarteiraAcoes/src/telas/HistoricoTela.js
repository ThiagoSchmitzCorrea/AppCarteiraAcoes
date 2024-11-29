import React, { useContext, useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import { UserContext } from '../context/UserContext';

const HistoricoTela = ({ navigation }) => {
  const { userId, carregarHistorico, historico } = useContext(UserContext);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchHistorico = async () => {
      if (!userId) {
        return;
      }
      setLoading(true);
      try {
        await carregarHistorico();
      } catch (error) {
        console.error('Erro ao carregar histórico:', error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchHistorico();
  }, [userId]);

  const renderItem = ({ item }) => {
    const { ticker, valor, quantidade, tipo, created_at } = item;

    return (
      <View style={styles.itemContainer}>
        <Text style={styles.ticker}>{ticker || 'N/A'}</Text>
        <Text>
          Tipo: {tipo.charAt(0).toUpperCase() + tipo.slice(1)} | Quantidade: {quantidade || 0} | 
          Valor: R$ {valor ? valor.toFixed(2) : 'N/A'}
        </Text>
        <Text>Data: {created_at ? new Date(created_at).toLocaleString() : 'N/A'}</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Histórico</Text>
      {loading ? (
        <ActivityIndicator size="large" color="#4caf50" style={styles.loadingIndicator} />
      ) : historico.length > 0 ? (
        <FlatList
          data={historico}
          renderItem={renderItem}
          keyExtractor={(item, index) => `${item.ticker}-${index}`}
          contentContainerStyle={styles.list}
        />
      ) : (
        <Text style={styles.emptyMessage}>Nenhum histórico encontrado.</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f0f2f5',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  list: {
    paddingBottom: 20,
  },
  itemContainer: {
    padding: 10,
    backgroundColor: '#fff',
    marginBottom: 10,
    borderRadius: 5,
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
  loadingIndicator: {
    marginTop: 20,
  },
  emptyMessage: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
    marginTop: 20,
  },
});

export default HistoricoTela;
