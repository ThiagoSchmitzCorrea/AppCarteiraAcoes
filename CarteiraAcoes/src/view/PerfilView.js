import React, { useContext } from 'react';
import { View, StyleSheet } from 'react-native';
import { UserContext } from '../context/UserContext';
import PerfilComponent from '../components/Perfil';

export default function PerfilView({ navigation }) {
  const { userId } = useContext(UserContext);

  const handleLogout = () => {
    navigation.navigate('Login');
  };

  return (
    <View style={styles.container}>
      <PerfilComponent userId={userId} onLogout={handleLogout} userName="Usuário Logado" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f2f5', padding: 20, justifyContent: 'center' },
});
