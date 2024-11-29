import React, { useContext, useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, Button, Dimensions, TouchableOpacity, Alert } from 'react-native';
import { PieChart, LineChart } from 'react-native-chart-kit';
import { UserContext } from '../context/UserContext';
import { obterRentabilidade, sincronizarPrecos } from '../services/oauth';

const DashboardTela = ({ navigation }) => {
  const { userId, saldo, carregarSaldo, acoes, setUserId } = useContext(UserContext);
  const [rentabilidade, setRentabilidade] = useState([]);
  const [totalAcoes, setTotalAcoes] = useState(0);
  const [loading, setLoading] = useState(false);
  const [dataGrafico, setDataGrafico] = useState([]);
  const [historicoSaldo, setHistoricoSaldo] = useState([]);

  const calcularTotalAcoes = () => {
    const total = acoes.reduce((sum, acao) => sum + (acao.quantidade || 0), 0);
    setTotalAcoes(total);
  };

  const fetchRentabilidade = async () => {
    try {
      const dadosRentabilidade = await obterRentabilidade(userId);
      setRentabilidade(dadosRentabilidade);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível carregar a rentabilidade.');
    }
  };

  const handleCalcularRentabilidade = async () => {
    setLoading(true);
    try {
      console.log('Sincronizando preços e calculando rentabilidade...');
      const mensagem = await sincronizarPrecos(userId);
      console.log('Resposta ao sincronizar preços:', mensagem);
      Alert.alert('Sucesso', mensagem);
      await fetchRentabilidade();
      await carregarSaldo();
    } catch (error) {
      console.error('Erro ao calcular rentabilidade:', error.message);
      Alert.alert('Erro', 'Erro ao calcular a rentabilidade.');
    } finally {
      setLoading(false);
    }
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

  const calcularValoresAcoes = () => {
    const dados = acoes.map((acao) => ({
      name: acao.ticker,
      population: acao.quantidade * acao.price,
      color: '#' + Math.floor(Math.random() * 16777215).toString(16),
      legendFontColor: '#7F7F7F',
      legendFontSize: 12,
    }));
    setDataGrafico(dados);
  };

  const registrarMudancaSaldo = (novoSaldo) => {
    const dataAtual = new Date().toLocaleDateString();
    setHistoricoSaldo((prev) => [
      ...prev,
      { data: dataAtual, saldo: novoSaldo },
    ]);
  };

  useEffect(() => {
    if (userId) {
      carregarSaldo();
      registrarMudancaSaldo(saldo);
      fetchRentabilidade();
    }
  }, [userId]);

  useEffect(() => {
    calcularTotalAcoes();
    calcularValoresAcoes();
  }, [acoes]);

  useEffect(() => {
    if (saldo) {
      registrarMudancaSaldo(saldo);
    }
  }, [saldo]);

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
        <Text style={styles.infoText}>Saldo Atual: R$ {saldo ? saldo.toFixed(2) : 'Carregando...'}</Text>
        <Text style={styles.infoText}>Total de Ações: {totalAcoes}</Text>
      </View>

      {dataGrafico.length > 0 ? (
        <PieChart
          data={dataGrafico}
          width={Dimensions.get('window').width - 40}
          height={220}
          chartConfig={{
            backgroundColor: '#1cc910',
            backgroundGradientFrom: '#eff3ff',
            backgroundGradientTo: '#efefef',
            decimalPlaces: 2,
            color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
            style: {
              borderRadius: 16,
            },
          }}
          accessor="population"
          backgroundColor="transparent"
          paddingLeft="15"
          absolute
        />
      ) : (
        <Text style={styles.noDataText}>Nenhuma ação para exibir.</Text>
      )}

      {historicoSaldo.length > 1 ? (
        <LineChart
          data={{
            labels: historicoSaldo.map((item) => item.data),
            datasets: [
              {
                data: historicoSaldo.map((item) => item.saldo),
                strokeWidth: 2,
              },
            ],
          }}
          width={Dimensions.get('window').width - 40}
          height={220}
          chartConfig={{
            backgroundColor: '#1cc910',
            backgroundGradientFrom: '#eff3ff',
            backgroundGradientTo: '#efefef',
            decimalPlaces: 2,
            color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
            labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
            style: {
              borderRadius: 16,
            },
            propsForDots: {
              r: '4',
              strokeWidth: '2',
              stroke: '#ffa726',
            },
          }}
          bezier
          style={{
            marginVertical: 8,
            borderRadius: 16,
          }}
        />
      ) : (
        <Text style={styles.noDataText}>Gráfico de saldo não disponível.</Text>
      )}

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

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.buttonPrimaryText}>Logout</Text>
      </TouchableOpacity>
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

export default DashboardTela;
