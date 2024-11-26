import React, { useContext, useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, Button } from 'react-native';
import { UserContext } from '../context/UserContext';
import { getRentabilidade, sincronizarPrecos } from '../components/Dashboard';

const DashboardView = () => {
  const { userId, saldo, carregarSaldo, acoes } = useContext(UserContext);
  const [rentabilidade, setRentabilidade] = useState([]);
  const [totalAcoes, setTotalAcoes] = useState(0);
  const [loading, setLoading] = useState(false);

  const calcularTotalAcoes = () => {
    const total = acoes.reduce((sum, acao) => sum + (acao.quantidade || 0), 0);
    setTotalAcoes(total);
  };

  const fetchRentabilidade = async () => {
    try {
      const data = await getRentabilidade(userId);
      setRentabilidade(data);
    } catch (error) {
      console.error('Erro ao carregar rentabilidade:', error);
    }
  };

  const handleCalcularRentabilidade = async () => {
    setLoading(true);
    try {
      await sincronizarPrecos(userId);
      fetchRentabilidade();
    } catch (error) {
      console.error('Erro ao calcular rentabilidade:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userId) {
      carregarSaldo(); 
      fetchRentabilidade(); 
    }
  }, [userId]);
  
  useEffect(() => {
    calcularTotalAcoes();
  }, [acoes]);
  

  const renderItem = ({ item }) => (
    <View style={styles.itemContainer}>
      <Text style={styles.tickerText}>Ação: {item.ticker}</Text>
      <Text style={styles.detailText}>
        Rentabilidade: {item.rentabilidade ? item.rentabilidade.toFixed(2) : 0}%
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>
      <View style={styles.infoContainer}>
        <Text style={styles.infoText}>Saldo Atual: R$ {saldo.toFixed(2)}</Text>
        <Text style={styles.infoText}>Total de Ações: {totalAcoes}</Text>
      </View>
      <Button
        title="Calcular Rentabilidade"
        onPress={handleCalcularRentabilidade}
        disabled={loading}
      />
      {rentabilidade.length > 0 ? (
        <FlatList
          data={rentabilidade}
          renderItem={renderItem}
          keyExtractor={(item, index) => `${item.ticker}-${index}`}
          contentContainerStyle={styles.list}
        />
      ) : (
        <Text style={styles.noDataText}>Nenhuma rentabilidade registrada.</Text>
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
  infoContainer: {
    marginBottom: 20,
  },
  infoText: {
    fontSize: 16,
    marginBottom: 5,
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
  tickerText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  detailText: {
    fontSize: 16,
    color: '#555',
  },
  noDataText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#999',
    marginTop: 20,
  },
});

export default DashboardView;
