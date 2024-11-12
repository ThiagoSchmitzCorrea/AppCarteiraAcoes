import React from 'react';
import { View, StyleSheet } from 'react-native';
import Login from '../components/Login';

export default function LoginView({ navigation }) {
  return (
    <View style={styles.container}>
      <Login navigation={navigation} />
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
