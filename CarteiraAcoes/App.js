import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import LoginTela from './src/telas/LoginTela';
import RegistroTela from './src/telas/RegistroTela';
import HistoricoTela from './src/telas/HistoricoTela';
import CarteiraTela from './src/telas/CarteiraTela';
import MinhasAcoesTela from './src/telas/MinhasAcoesTela';
import AcoesTela from './src/telas/AcoesTela';
import DividendoTela from './src/telas/DividendoTela';
import DashboardTela from './src/telas/DashboardTela';
import { UserProvider } from './src/context/UserContext';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();

function DrawerNavigator() {
  return (
    <Drawer.Navigator initialRouteName="Dashboard">
      <Drawer.Screen name="Dashboard" component={DashboardTela} />
      <Drawer.Screen name="Histórico" component={HistoricoTela} />
      <Drawer.Screen name="Carteira" component={CarteiraTela} />
      <Drawer.Screen name="Minhas Ações" component={MinhasAcoesTela} />
      <Drawer.Screen name="Ações" component={AcoesTela} />
      <Drawer.Screen name="Dividendo" component={DividendoTela} />
    </Drawer.Navigator>
  );
}

export default function App() {
  useEffect(() => {
    const carregarToken = async () => {
      const token = await AsyncStorage.getItem('token');
      if (token) {
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      }
    };
    carregarToken();
  }, []);

  return (
    <UserProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Login" component={LoginTela} />
          <Stack.Screen name="Registro" component={RegistroTela} />
          <Stack.Screen name="Home" component={DrawerNavigator} />
        </Stack.Navigator>
      </NavigationContainer>
    </UserProvider>
  );
}
