import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { adicionarUsuario } from '../services/oauth';

const RegistroTela = ({ navigation }) => {
  const { control, handleSubmit } = useForm();

  const onSubmit = async (data) => {
    if (!data.nome || !data.email || !data.senha) {
      Alert.alert('Erro', 'Todos os campos são obrigatórios.');
      return;
    }

    try {
      const response = await adicionarUsuario(data.nome, data.email, data.senha);
      if (response.sucesso) {
        Alert.alert('Sucesso', 'Usuário registrado com sucesso!', [
          { text: 'OK', onPress: () => navigation.navigate('Login') },
        ]);
      } else {
        Alert.alert('Erro', response.mensagem);
      }
    } catch (error) {
      Alert.alert('Erro', 'Erro ao registrar usuário. Tente novamente.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Junte-se a nós!</Text>
      <Controller
        control={control}
        name="nome"
        rules={{ required: 'O nome é obrigatório.' }}
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={styles.input}
            placeholder="Nome"
            onChangeText={onChange}
            value={value}
          />
        )}
      />
      <Controller
        control={control}
        name="email"
        rules={{
          required: 'O email é obrigatório.',
          pattern: {
            value: /^\S+@\S+\.\S+$/,
            message: 'Digite um email válido.',
          },
        }}
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={styles.input}
            placeholder="Email"
            keyboardType="email-address"
            onChangeText={onChange}
            value={value}
          />
        )}
      />
      <Controller
        control={control}
        name="senha"
        rules={{ required: 'A senha é obrigatória.' }}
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
        <Text style={styles.buttonPrimaryText}>Registrar</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.buttonSecondary}
        onPress={() => navigation.navigate('Login')}
      >
        <Text style={styles.buttonSecondaryText}>Já tem uma conta? Faça login</Text>
      </TouchableOpacity>
    </View>
  );
};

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
    color: '#4caf50',
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    backgroundColor: '#ffffff',
    borderColor: '#ccc',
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
    backgroundColor: 'transparent',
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

export default RegistroTela;
