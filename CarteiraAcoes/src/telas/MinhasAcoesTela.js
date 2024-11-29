import React, { useState, useEffect, useContext } from 'react';
import { View, Text, FlatList, TextInput, Alert, TouchableOpacity, StyleSheet } from 'react-native';
import { UserContext } from '../context/UserContext';
import { obterAcoesDoUsuario, venderAcao } from '../services/oauth';

const MinhasAcoesTela = () => {
  const { userId, carregarSaldo, atualizarAcoes, carregarHistorico, notas, carregarNotas, adicionarNota, atualizarNota } =
    useContext(UserContext);
  const [acoes, setAcoes] = useState([]);
  const [quantidade, setQuantidade] = useState('');
  const [tickerSelecionado, setTickerSelecionado] = useState('');
  const [notaAtual, setNotaAtual] = useState('');

  const fetchAcoes = async () => {
    try {
      const response = await obterAcoesDoUsuario(userId);
      setAcoes(response);
    } catch (error) {
      console.error('Erro ao buscar ações do usuário:', error);
    }
  };

  useEffect(() => {
    if (userId) {
      fetchAcoes();
      atualizarAcoes();
    }
  }, [userId]);

  const filtrarAcoesValidas = (acoes) => acoes.filter((acao) => acao.quantidade > 0);

  const selecionarTicker = (ticker) => {
    setTickerSelecionado(ticker);
    const notaExistente = notas.find((nota) => nota.ticker === ticker);
    setNotaAtual(notaExistente ? notaExistente.note : '');
  };

  const alterarQuantidade = (valor) => {
    if (/^\d+$/.test(valor) || valor === '') {
      setQuantidade(valor);
    } else {
      Alert.alert('Erro', 'Digite apenas números.');
    }
  };

  const handleVender = async () => {
    if (!tickerSelecionado) {
      Alert.alert('Erro', 'Selecione uma ação para vender.');
      return;
    }

    if (!quantidade || quantidade <= 0) {
      Alert.alert('Erro', 'Insira uma quantidade válida.');
      return;
    }

    try {
      const response = await venderAcao(userId, tickerSelecionado, parseInt(quantidade, 10));
      Alert.alert('Sucesso', response.message);

      setQuantidade('');
      setTickerSelecionado('');
      await fetchAcoes();
      await carregarSaldo();
      await carregarHistorico();
    } catch (error) {
      console.error('Erro ao vender ação:', error);
      Alert.alert('Erro', 'Erro ao realizar a venda.');
    }
  };

  const handleSalvarNota = async () => {
    if (!tickerSelecionado) {
      Alert.alert('Erro', 'Selecione um ativo para adicionar ou editar uma nota.');
      return;
    }

    try {
      const notaExistente = notas.find((nota) => nota.ticker === tickerSelecionado);
      if (notaExistente) {
        await atualizarNota(tickerSelecionado, notaAtual);
      } else {
        await adicionarNota(tickerSelecionado, notaAtual);
      }

      await carregarNotas(); // Atualiza as notas no contexto
      Alert.alert('Sucesso', 'Nota salva com sucesso.');
      setNotaAtual('');
    } catch (error) {
      Alert.alert('Erro', 'Erro ao salvar a nota.');
    }
  };

  const renderItem = ({ item }) => {
    const nota = notas.find((n) => n.ticker === item.ticker)?.note || '';

    return (
      <View style={styles.acaoContainer}>
        <Text style={styles.ticker}>{item.ticker}</Text>
        <Text>Preço: $ {item.price.toFixed(2)}</Text>
        <Text>Quantidade: {item.quantidade}</Text>
        <Text style={[styles.nota, nota && { color: '#4caf50' }]}>
          Nota: {nota || 'Sem nota'}
        </Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => selecionarTicker(item.ticker)}
          accessible
          accessibilityLabel={`Selecionar a ação ${item.ticker}`}
        >
          <Text style={styles.buttonText}>Selecionar</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Minhas Ações</Text>
      <FlatList
        data={filtrarAcoesValidas(acoes)}
        renderItem={renderItem}
        keyExtractor={(item) => item.ticker}
        ListEmptyComponent={<Text style={styles.emptyText}>Você ainda não possui ações.</Text>}
      />
      {tickerSelecionado ? (
        <View style={styles.actionsContainer}>
          <Text style={styles.selected}>Selecionado: {tickerSelecionado}</Text>
          <TextInput
            style={styles.input}
            placeholder="Quantidade para vender"
            keyboardType="numeric"
            value={quantidade}
            onChangeText={alterarQuantidade}
          />
          <TouchableOpacity style={styles.button} onPress={handleVender}>
            <Text style={styles.buttonText}>Vender</Text>
          </TouchableOpacity>
          <TextInput
            style={styles.input}
            placeholder="Adicionar ou editar nota"
            value={notaAtual}
            onChangeText={setNotaAtual}
          />
          <TouchableOpacity style={styles.button} onPress={handleSalvarNota}>
            <Text style={styles.buttonText}>Salvar Nota</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <Text style={styles.prompt}>Selecione uma ação para gerenciar.</Text>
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
  acaoContainer: {
    backgroundColor: '#ffffff',
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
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
  nota: {
    fontSize: 16,
    color: '#555',
    marginVertical: 5,
  },
  actionsContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  selected: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 10,
    width: '100%',
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#4caf50',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginVertical: 5,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  prompt: {
    marginTop: 20,
    fontSize: 16,
    textAlign: 'center',
    color: '#666',
  },
  emptyText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#999',
  },
});

export default MinhasAcoesTela;
