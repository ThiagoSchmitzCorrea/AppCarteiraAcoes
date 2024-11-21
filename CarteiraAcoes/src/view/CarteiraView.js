import React, { useContext, useEffect, useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { UserContext } from '../context/UserContext';
import * as Carteira from '../components/Carteira';

const CarteiraView = () => {
    const { userId } = useContext(UserContext);
    const [saldo, setSaldo] = useState(0);
    const [valor, setValor] = useState('');

    useEffect(() => {
        if (userId) {
            Carteira.getSaldo(userId, setSaldo);
            console.log('Contexto atual, userId:', userId);
        } else {
            console.error('Erro: userId está indefinido');
            alert('Erro: ID do usuário não encontrado.');
        }
    }, [userId]);

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Saldo Atual: R$ {saldo.toFixed(2)}</Text>
            <TextInput
                style={styles.input}
                placeholder="Digite o valor"
                keyboardType="numeric"
                value={valor}
                onChangeText={setValor}
            />
            <Button title="Depositar" onPress={() => Carteira.realizarDeposito(userId, parseFloat(valor), setSaldo, setValor)} />
            <Button title="Retirar" onPress={() => Carteira.realizarRetirada(userId, parseFloat(valor), setSaldo, setValor)} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    label: {
        fontSize: 18,
        marginBottom: 10,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 5,
        padding: 10,
        marginBottom: 10,
        width: '80%',
    },
});

export default CarteiraView;
