import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function MinahsAcoes({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Minhas Ações</Text>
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
  menuButton: {
    position: 'absolute',
    top: 10,
    left: 10,
  },
  menuText: {
    fontSize: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#004d40',
    textAlign: 'center',
  },
});
