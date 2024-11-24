import React, { useContext, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, Button } from 'react-native';
import { UserContext } from '../context/UserContext';
import Acoes from '../components/Acoes';

const AcoesView = () => {
    const { userId } = useContext(UserContext);
    const { acoes, nomesEmpresas, comprarAcao } = Acoes();
    const [quantidade, setQuantidade] = useState('');
    const [tickerSelecionado, setTickerSelecionado] = useState('');

    const handleComprar = (ticker, price) => {
        if (!quantidade) {
            alert('Por favor, insira uma quantidade.');
            return;
        }
        comprarAcao(userId, ticker, price, parseInt(quantidade, 10));
        setQuantidade('');
    };

    const renderItem = ({ item }) => {
        const nomeEmpresa = nomesEmpresas[item.T] || item.T;

        return (
            <View style={styles.card}>
                <Text style={styles.nome}>{nomeEmpresa}</Text>
                <Text style={styles.cotacao}>
                    Última cotação: {item.c ? `$${item.c.toFixed(2)}` : 'N/A'}
                </Text>
                <TextInput
                    style={styles.input}
                    placeholder="Quantidade"
                    keyboardType="numeric"
                    value={quantidade}
                    onChangeText={setQuantidade}
                />
                <Button title="Comprar" onPress={() => handleComprar(item.T, item.c)} />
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
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 5,
        padding: 10,
        marginBottom: 10,
        width: '100%',
    },
});
