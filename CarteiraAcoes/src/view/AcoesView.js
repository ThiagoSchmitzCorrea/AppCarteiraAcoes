import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { getLatestPrices } from '../../services/polygon'; // Assumindo que já está configurada

export default function AcoesView({ onBuyAsset }) {
  const [stocks, setStocks] = useState([]);
  const symbols = ['AAPL', 'TSLA', 'AMZN', 'MSFT', 'GOOGL'];

  useEffect(() => {
    const fetchStocks = async () => {
      const data = await getLatestPrices(symbols);
      setStocks(data);
    };
    fetchStocks();
  }, []);

  const handleBuy = (item) => {
    onBuyAsset(item);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ações Disponíveis</Text>
      <FlatList
        data={stocks}
        keyExtractor={(item) => item.symbol}
        renderItem={({ item }) => (
          <View style={styles.stockItem}>
            <Text style={styles.stockSymbol}>{item.symbol}</Text>
            <Text style={styles.stockPrice}>Preço: R$ {item.price.toFixed(2)}</Text>
            <TouchableOpacity style={styles.button} onPress={() => handleBuy(item)}>
              <Text style={styles.buttonText}>Comprar</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f2f5',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#004d40',
    textAlign: 'center',
    marginBottom: 20,
  },
  stockItem: {
    flexDirection: 'column',
    justifyContent: 'space-between',
    padding: 10,
    borderBottomWidth: 1,
    borderColor: '#e0e0e0',
    marginBottom: 10,
  },
  stockSymbol: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  stockPrice: {
    fontSize: 18,
    color: '#333',
  },
  buttonPrimary: {
    backgroundColor: '#4caf50',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
