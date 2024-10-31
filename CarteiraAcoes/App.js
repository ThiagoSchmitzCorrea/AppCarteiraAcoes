import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import Login from './src/view/Login';
import Registro from './src/view/Registro';
import Perfil from './src/view/Perfil';
import Carteira from './src/view/Carteira';
import MinhasAcoes from './src/view/MinhasAcoes';
import Acoes from './src/view/Acoes';

const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();

function DrawerNavigator() {
  return (
    <Drawer.Navigator initialRouteName="Perfil">
      <Drawer.Screen name="Perfil" component={Perfil} />
      <Drawer.Screen name="Carteira" component={Carteira} />
      <Drawer.Screen name="Minhas Ações" component={MinhasAcoes} />
      <Drawer.Screen name="Ações" component={Acoes} />
    </Drawer.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Registro" component={Registro} />
        <Stack.Screen name="Home" component={DrawerNavigator} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
