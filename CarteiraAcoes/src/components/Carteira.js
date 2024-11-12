import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function CarteiraComponent() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Carteira</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f2f5',
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#004d40',
    textAlign: 'center',
  },
});
