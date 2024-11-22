import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { getEmpresas, getCotacoesComLimite, getNomeEmpresaPorTicker } from '../../services/polygon';

const AcoesView = () => {
    const [acoes, setAcoes] = useState([]);
    const [nomesEmpresas, setNomesEmpresas] = useState({});

    useEffect(() => {
        const fetchAcoes = async () => {
            try {
                // Obtém os tickers das empresas
                const empresas = await getEmpresas();
                const tickers = empresas.map((empresa) => empresa.ticker);

                // Obtém as cotações com limite de 5 tickers
                const cotacoes = await getCotacoesComLimite(tickers);
                setAcoes(cotacoes);

                // Busca os nomes das empresas para os tickers obtidos
                const nomes = {};
                for (const acao of cotacoes) {
                    const nome = await getNomeEmpresaPorTicker(acao.T);
                    nomes[acao.T] = nome;
                }
                setNomesEmpresas(nomes);
            } catch (error) {
                console.error('Erro ao buscar dados das ações:', error);
            }
        };

        fetchAcoes();
    }, []);

    const renderItem = ({ item }) => {
        const nomeEmpresa = nomesEmpresas[item.T] || item.T;

        return (
            <View style={styles.card}>
                <Text style={styles.nome}>{nomeEmpresa}</Text>
                <Text style={styles.cotacao}>
                    Última cotação: {item.c ? `$${item.c.toFixed(2)}` : 'N/A'}
                </Text>
            </View>
        );
    };

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Lista de Ações</Text>
            <FlatList
                data={acoes}
                renderItem={renderItem}
                keyExtractor={(item, index) => `${item.T}-${index}`}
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
});
