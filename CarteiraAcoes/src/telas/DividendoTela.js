import React, { useContext, useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, Alert } from 'react-native';
import { UserContext } from '../context/UserContext';
import { calcularDividendos } from '../services/oauth';

const DividendoTela = () => {
  const { userId, carregarSaldo } = useContext(UserContext);
  const [historicoDividendos, setHistoricoDividendos] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleCalcularDividendos = async () => {
    if (!userId) {
      Alert.alert('Erro', 'Usuário não autenticado.');
      return;
    }

    setLoading(true);
    try {
      const response = await calcularDividendos(userId);
      await carregarSaldo();

      const registro = {
        total: response?.totalDividendo || 0,
        detalhes: response?.detalhes || [],
        createdAt: new Date().toISOString(),
      };

      setHistoricoDividendos((prev) => [registro, ...prev]);
    } catch (error) {
      Alert.alert('Erro ao calcular dividendos', error.message || 'Tente novamente mais tarde.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userId) {
      handleCalcularDividendos();
      const interval = setInterval(() => {
        handleCalcularDividendos();
      }, 20000); // Modifique aqui o tempo (em ms) entre os dividendos
      return () => clearInterval(interval);
    }
  }, [userId]);

  const renderItem = ({ item }) => {
    const total = item?.total || 0;
    const createdAt = item?.createdAt || new Date().toISOString();
    const detalhes = item?.detalhes || [];

    return (
      <View style={styles.itemContainer}>
        <Text style={styles.totalText}>Total Recebido: R$ {total.toFixed(2)}</Text>
        <Text>Data: {new Date(createdAt).toLocaleString()}</Text>
        {detalhes.length > 0 && (
          <View style={styles.detalhesContainer}>
            {detalhes.map((detalhe, index) => (
              <Text key={index} style={styles.detalheText}>
                {detalhe.ticker}: R$ {detalhe.valor.toFixed(2)}
              </Text>
            ))}
          </View>
        )}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dividendos</Text>
      <Text style={styles.description}>
        Os dividendos são calculados automaticamente e adicionados ao saldo.
      </Text>
      {loading && <Text style={styles.loadingText}>Calculando dividendos...</Text>}
      <FlatList
        data={historicoDividendos}
        renderItem={renderItem}
        keyExtractor={(item, index) => `${item?.createdAt || index}`}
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
    marginBottom: 20,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    color: '#666',
    marginBottom: 20,
  },
  loadingText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#007BFF',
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
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  totalText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  detalhesContainer: {
    marginTop: 10,
  },
  detalheText: {
    fontSize: 14,
    color: '#555',
  },
});

export default DividendoTela;
