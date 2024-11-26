import React, { useContext, useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, Button } from 'react-native';
import { UserContext } from '../context/UserContext';
import { getDadosTickersEspecificos } from '../services/polygon';


const AcoesView = () => {
  const { userId, carregarSaldo, carregarHistorico, atualizarAcoes } = useContext(UserContext);
  const [acoes, setAcoes] = useState([]);
  const [quantidades, setQuantidades] = useState({});

  const fetchDataForTickers = async () => {
    try {
      const data = await getDadosTickersEspecificos();
      setAcoes(data);

      const initialQuantidades = {};
      data.forEach((acao) => {
        initialQuantidades[acao.ticker] = '';
      });
      setQuantidades(initialQuantidades);
    } catch (error) {
      console.error('Erro ao buscar dados das ações específicas:', error);
    }
  };

  const handleChangeQuantidade = (ticker, value) => {
    setQuantidades((prevState) => ({
      ...prevState,
      [ticker]: value, 
    }));
  };

  const handleComprar = async (ticker, price) => {
    const quantidade = parseInt(quantidades[ticker], 10);
    if (!quantidade || quantidade <= 0) {
      alert('Por favor, insira uma quantidade válida.');
      return;
    }

    try {
      const response = await fetch('http://192.168.0.178:1234/comprar', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId,
          ticker,
          price,
          quantidade,
        }),
      });

      const data = await response.json();
      if (response.ok) {
        alert(data.message);

        await carregarSaldo();
        await carregarHistorico();
        await atualizarAcoes();
      } else {
        alert(data.message || 'Erro ao realizar compra.');
      }
    } catch (error) {
      console.error('Erro ao comprar ação:', error);
      alert('Erro ao realizar compra.');
    }

    setQuantidades((prevState) => ({
      ...prevState,
      [ticker]: '', 
    }));
  };

  useEffect(() => {
    fetchDataForTickers(); 
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.nome}>{item.ticker}</Text>
      <Text style={styles.cotacao}>Preço Atual: R$ {item.price.toFixed(2)}</Text>
      <TextInput
        style={styles.input}
        placeholder="Quantidade"
        keyboardType="numeric"
        value={quantidades[item.ticker] || ''} 
        onChangeText={(value) => handleChangeQuantidade(item.ticker, value)}
      />
      <Button title="Comprar" onPress={() => handleComprar(item.ticker, item.price)} />
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Lista de Ações</Text>
      <FlatList
        data={acoes}
        renderItem={renderItem}
        keyExtractor={(item) => item.ticker}
        contentContainerStyle={styles.lista}
      />
    </View>
  );
};

export default AcoesView;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#4A4A4A',
  },
  lista: {
    paddingBottom: 20,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  nome: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 10,
  },
  cotacao: {
    fontSize: 16,
    color: '#666666',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
    width: '100%',
  },
});
