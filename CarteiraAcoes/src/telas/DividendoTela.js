import React, { useContext, useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import axios from 'axios';
import { UserContext } from '../context/UserContext';

const API_URL = 'http://192.168.0.178:1234';

const DividendoTela = () => {
  const { userId, carregarSaldo } = useContext(UserContext);
  const [historicoDividendos, setHistoricoDividendos] = useState([]);

  const calcularDividendos = async (userId) => {
    try {
      const response = await axios.post(`${API_URL}/calcular-dividendos`, { userId });
      return response.data;
    } catch (error) {
      console.error('Erro ao calcular dividendos:', error.message);
      throw new Error('Erro ao calcular dividendos.');
    }
  };

  const handleCalcularDividendos = async () => {
    try {
      const response = await calcularDividendos(userId);

      await carregarSaldo();

      const registro = {
        total: response?.totalDividendo || 0,
        detalhes: response?.detalhes || [],
        createdAt: new Date().toISOString(),
      };

      setHistoricoDividendos((prev) => [registro, ...prev]);

      console.log(`Dividendos adicionados ao saldo:`);
      console.log(`Total: $ ${registro.total.toFixed(2)}`);
      registro.detalhes.forEach((detalhe) =>
        console.log(`Ação ${detalhe.ticker}: $ ${detalhe.valor.toFixed(2)}`)
      );
    } catch (error) {
      console.error('Erro ao calcular dividendos:', error);
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      handleCalcularDividendos();
    }, 720000); // Mude aqui para alterar o tempo entre os dividendos ;)

    return () => clearInterval(interval);
  }, [userId]);

  const renderItem = ({ item }) => {
    const total = item?.total ?? 0;
    const createdAt = item?.createdAt ?? new Date().toISOString();
    const detalhes = item?.detalhes ?? [];

    return (
      <View style={styles.itemContainer}>
        <Text style={styles.totalText}>Total Recebido: $ {total.toFixed(2)}</Text>
        <Text>Data: {new Date(createdAt).toLocaleString()}</Text>
        {detalhes.length > 0 && (
          <View style={styles.detalhesContainer}>
            {detalhes.map((detalhe, index) => (
              <Text key={index} style={styles.detalheText}>
                {detalhe.ticker}: $ {detalhe.valor.toFixed(2)}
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