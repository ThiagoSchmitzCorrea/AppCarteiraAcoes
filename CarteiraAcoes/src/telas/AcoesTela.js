import React, { useEffect, useState, useContext } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, Button } from 'react-native';
import axios from 'axios';
import { getEmpresas, getDadosTickersEspecificos } from '../services/polygon';
import { UserContext } from '../context/UserContext';

const API_URL = 'http://192.168.0.178:1234';

const AcoesTela = () => {
  const { userId, carregarSaldo, carregarHistorico, atualizarAcoes } = useContext(UserContext);
  const [acoes, setAcoes] = useState([]);
  const [quantidades, setQuantidades] = useState({});

  useEffect(() => {
    const fetchAcoes = async () => {
      try {
        const empresas = await getEmpresas(); // Mantida a chamada para obter empresas
        const tickers = empresas.map((empresa) => empresa.ticker);

        const dados = await getDadosTickersEspecificos(); // Busca os dados das ações da API
        setAcoes(dados);

        const initialQuantidades = {};
        dados.forEach((acao) => {
          initialQuantidades[acao.ticker] = '';
        });
        setQuantidades(initialQuantidades);
      } catch (error) {
        console.error('Erro ao buscar dados das ações:', error);
      }
    };

    fetchAcoes();
  }, []);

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
      const response = await axios.post(`${API_URL}/comprar`, {
        userId,
        ticker,
        price,
        quantidade,
      });

      alert(response.data.message);

      await carregarSaldo();
      await carregarHistorico();
      await atualizarAcoes();
    } catch (error) {
      console.error('Erro ao comprar ação:', error);
      alert('Erro ao realizar compra.');
    }

    setQuantidades((prevState) => ({
      ...prevState,
      [ticker]: '',
    }));
  };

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

export default AcoesTela;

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
