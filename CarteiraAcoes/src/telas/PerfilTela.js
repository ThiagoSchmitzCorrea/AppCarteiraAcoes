import React, { useContext, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { UserContext } from '../context/UserContext';

const PerfilTela = ({ navigation }) => {
  const { userId, carregarHistorico, historico, setUserId } = useContext(UserContext);

  useEffect(() => {
    carregarHistorico(); 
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

  const handleLogout = () => {
    Alert.alert(
      'Confirmação de Logout',
      'Você tem certeza que deseja sair?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Sim',
          onPress: () => {
            setUserId(null); 
            navigation.reset({
              index: 0,
              routes: [{ name: 'Login' }], 
            });
          },
        },
      ],
      { cancelable: true }
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Histórico</Text>
      <FlatList
        data={historico}
        renderItem={renderItem}
        keyExtractor={(item, index) => `${item.ticker}-${index}`}
        contentContainerStyle={styles.list}
      />
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.buttonPrimaryText}>Logout</Text>
      </TouchableOpacity>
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
  logoutButton: {
    backgroundColor: '#d32f2f',
    padding: 15,
    borderRadius: 8,
    marginTop: 20,
    alignItems: 'center',
  },
  buttonPrimaryText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default PerfilTela;