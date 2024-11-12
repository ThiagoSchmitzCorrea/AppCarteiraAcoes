import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { realizarLogin } from '../../services/oauth';

export default function Login({ navigation }) {
  const { control, handleSubmit } = useForm();

  const onSubmit = async (data) => {
    const response = await realizarLogin(data.email, data.senha);
    if (response.sucesso) {
      await AsyncStorage.setItem('userToken', response.token);
      navigation.navigate('Home', { nome: response.nome });
    } else {
      alert(response.mensagem);
    }
  };

  return (
    <View>
      <Text style={styles.title}>Login</Text>
      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={styles.input}
            placeholder="Email"
            onChangeText={onChange}
            value={value}
          />
        )}
      />
      <Controller
        control={control}
        name="senha"
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={styles.input}
            placeholder="Senha"
            secureTextEntry
            onChangeText={onChange}
            value={value}
          />
        )}
      />
      <TouchableOpacity style={styles.buttonPrimary} onPress={handleSubmit(onSubmit)}>
        <Text style={styles.buttonPrimaryText}>Entrar</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.buttonSecondary} onPress={() => navigation.navigate('Registro')}>
        <Text style={styles.buttonSecondaryText}>Registrar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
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
});
