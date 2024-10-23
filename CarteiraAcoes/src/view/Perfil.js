import React, { useEffect, useState } from 'react';
import { View, Text, Button } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Perfil({ route, navigation }) {
  const { nome } = route.params;

  const logout = async () => {
    await AsyncStorage.removeItem('userToken');
    navigation.navigate('Login');
  };

  return (
    <View>
      <Text>Bem-vindo, {nome}!</Text> { }
      <Button title="Logout" onPress={logout} />
    </View>
  );
}

