import React, { useContext } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { UserContext } from '../context/UserContext';
import axios from 'axios';

const realizarLogin = async (email, senha) => {
    try {
        console.log('Fazendo requisição para login com:', { email, senha });
        const response = await axios.post('http://192.168.0.178:1234/login', { email, senha });
        console.log('Resposta do backend:', response.data);
        return response.data;
    } catch (error) {
        console.error('Erro na requisição:', error);
        throw error;
    }
};

export default function Login({ navigation }) {
  const { setUserId } = useContext(UserContext);
  const { control, handleSubmit } = useForm();

  const onSubmit = async (data) => {
      try {
          const response = await realizarLogin(data.email, data.senha);
          if (response.sucesso) {
              console.log('Login bem-sucedido, userId:', response.userId, 'userName:', response.nome);
              setUserId(response.userId);
              navigation.navigate('Home', { nome: response.nome }); 
          } else {
              alert(response.mensagem);
          }
      } catch (error) {
          alert('Erro ao tentar realizar login.');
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
