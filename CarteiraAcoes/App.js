import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import LoginTela from './src/telas/LoginTela';
import RegistroTela from './src/telas/RegistroTela';
import PerfilTela from './src/telas/PerfilTela';
import CarteiraTela from './src/telas/CarteiraTela';
import MinhasAcoesTela from './src/telas/MinhasAcoesTela';
import AcoesTela from './src/telas/AcoesTela';
import DividendoTela from './src/telas/DividendoTela'; 
import DashboardTela from './src/telas/DashboardTela'; 
import { UserProvider } from './src/context/UserContext';

const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();

function DrawerNavigator() {
  return (
    <Drawer.Navigator initialRouteName="Perfil">
      <Drawer.Screen name="Perfil" component={PerfilTela} />
      <Drawer.Screen name="Carteira" component={CarteiraTela} />
      <Drawer.Screen name="Minhas Ações" component={MinhasAcoesTela} />
      <Drawer.Screen name="Ações" component={AcoesTela} />
      <Drawer.Screen name="Dividendo" component={DividendoTela} /> 
      <Drawer.Screen name="Dashboard" component={DashboardTela} /> 
    </Drawer.Navigator>
  );
}

export default function App() {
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
