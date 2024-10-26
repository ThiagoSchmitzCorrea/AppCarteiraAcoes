import React from 'react';
import { View, Text, Button, TouchableOpacity, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Perfil({ route, navigation }) {
  const { nome } = route.params;

  const logout = async () => {
    await AsyncStorage.removeItem('userToken');
    navigation.navigate('Login');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.welcomeText}>Bem-vindo, {nome}!</Text>
      <TouchableOpacity style={styles.logoutButton} onPress={logout}>
        <Text style={styles.buttonPrimaryText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
container: {
  flex: 1,
  backgroundColor: '#f0f2f5',
  padding: 20,
  justifyContent: 'center',
},
title: {
  fontSize: 32,
  fontWeight: 'bold',
  color: '#004d40',
  textAlign: 'center',
  marginBottom: 20,
},
input: {
  backgroundColor: '#ffffff',
  borderColor: '#e0e0e0',
  borderWidth: 1,
  borderRadius: 8,
  padding: 10,
  marginVertical: 8,
  fontSize: 16,
},
buttonPrimary: {
  backgroundColor: '#4caf50',
  padding: 15,
  borderRadius: 8,
  alignItems: 'center',
  marginVertical: 10,
},
buttonPrimaryText: {
  color: '#ffffff',
  fontSize: 16,
  fontWeight: 'bold',
},
buttonSecondary: {
  backgroundColor: '#ffffff',
  borderColor: '#4caf50',
  borderWidth: 1,
  padding: 15,
  borderRadius: 8,
  alignItems: 'center',
  marginVertical: 10,
},
buttonSecondaryText: {
  color: '#4caf50',
  fontSize: 16,
  fontWeight: 'bold',
},
errorText: {
  color: '#d32f2f',
  fontSize: 14,
  textAlign: 'center',
  marginVertical: 10,
},
welcomeText: {
  fontSize: 24,
  fontWeight: 'bold',
  color: '#004d40',
  textAlign: 'center',
  marginVertical: 20,
},
logoutButton: {
  backgroundColor: '#d32f2f',
  padding: 15,
  borderRadius: 8,
  alignItems: 'center',
  marginVertical: 10,
},
});
