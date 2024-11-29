import React, { useEffect, useState, useContext } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, Button, Alert } from 'react-native';
import { getDadosTickersEspecificos } from '../services/polygon';
import { comprarAcao } from '../services/oauth';
import { UserContext } from '../context/UserContext';

const AcoesTela = () => {
  const { userId, carregarSaldo, carregarHistorico, atualizarAcoes } = useContext(UserContext);
  const [acoes, setAcoes] = useState([]);
  const [quantidades, setQuantidades] = useState({});

  useEffect(() => {
    const fetchAcoes = async () => {
      try {
        console.log("Iniciando busca de ações...");
        const dados = await getDadosTickersEspecificos();
        console.log("Dados retornados pela API:", dados);
  
        const acoesFormatadas = dados.map((acao) => ({
          ticker: acao.T,
          price: acao.c,
        }));
  
        setAcoes(acoesFormatadas);
      } catch (error) {
        console.error("Erro ao buscar dados das ações:", error.message);
        Alert.alert("Erro", "Não foi possível carregar a lista de ações.");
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
      Alert.alert('Erro', 'Por favor, insira uma quantidade válida.');
      return;
    }

    if (!userId) {
      Alert.alert('Erro', 'Usuário não autenticado. Faça login novamente.');
      return;
    }

    try {
      const mensagem = await comprarAcao(userId, ticker, price, quantidade);
      Alert.alert('Sucesso', mensagem);

      await carregarSaldo();
      await carregarHistorico();
      await atualizarAcoes();
    } catch (error) {
      console.error('Erro ao realizar compra:', error);
      Alert.alert('Erro', 'Não foi possível completar a compra. Tente novamente mais tarde.');
    }

    setQuantidades((prevState) => ({
      ...prevState,
      [ticker]: '',
    }));
  };

  const renderItem = ({ item }) => {
    console.log("Renderizando item:", item);
  
    return (
      <View style={styles.card}>
        <Text style={styles.nome}>{item?.ticker || "Ticker indisponível"}</Text>
        <Text style={styles.cotacao}>
          Preço Atual: {item?.price !== undefined ? `R$ ${item.price.toFixed(2)}` : "N/A"}
        </Text>
        <TextInput
          style={styles.input}
          placeholder="Quantidade"
          keyboardType="numeric"
          value={quantidades[item?.ticker] || ""}
          onChangeText={(value) => handleChangeQuantidade(item?.ticker, value)}
        />
        <Button title="Comprar" onPress={() => handleComprar(item?.ticker, item?.price)} />
      </View>
    );
  };
  
  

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

export default AcoesTela;
