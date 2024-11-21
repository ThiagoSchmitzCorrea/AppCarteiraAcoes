import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function PerfilView() {

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Bem-vindo!</Text> 
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f0f2f5',
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#004d40',
    },
});
