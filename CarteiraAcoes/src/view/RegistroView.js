import React from 'react';
import { View, StyleSheet } from 'react-native';
import Registro from '../components/Registro';

export default function RegistroView({ navigation }) {
  return (
    <View style={styles.container}>
      <Registro navigation={navigation} />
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
});
