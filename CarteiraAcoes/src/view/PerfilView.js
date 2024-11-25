import React, { useContext, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { UserContext } from '../context/UserContext';
import Perfil from '../components/Perfil';

export default function PerfilView() {
  const { userId, carregarHistorico } = useContext(UserContext);

  useEffect(() => {
    carregarHistorico(); 
  }, [userId]);

  return (
    <View style={styles.container}>
      <Perfil userId={userId} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#f0f2f5', 
    padding: 20, 
    justifyContent: 'center' 
  },
});
