import React, { useContext } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { UserContext } from '../context/UserContext';
import { realizarLogin } from '../services/oauth';

const LoginTela = ({ navigation }) => {
  const { setUserId } = useContext(UserContext);
  const { control, handleSubmit } = useForm();

  const onSubmit = async (data) => {
    try {
      const response = await realizarLogin(data.email, data.senha);
      if (response.sucesso) {
        setUserId(response.userId);
        navigation.navigate('Home');
      } else {
        alert(response.mensagem);
      }
    } catch (error) {
      alert('Erro ao tentar realizar login. Verifique sua conexão ou tente novamente.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bem-Vindo ao StockHub!</Text>
      <Controller
        control={control}
        name="email"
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
      <TouchableOpacity
        style={styles.buttonSecondary}
        onPress={() => navigation.navigate('Registro')}
      >
        <Text style={styles.buttonSecondaryText}>
          Não tem uma conta? Faça seu registro!
        </Text>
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

export default LoginTela;
