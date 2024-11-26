import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import Login from './src/view/LoginView';
import Registro from './src/view/RegistroView';
import Perfil from './src/view/PerfilView';
import Carteira from './src/view/CarteiraView';
import MinhasAcoes from './src/view/MinhasAcoesView';
import Acoes from './src/view/AcoesView';
import Dividendo from './src/view/DividendoView'; 
import Dashboard from './src/view/DashboardView'; 
import { UserProvider } from './src/context/UserContext';

const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();

function DrawerNavigator() {
  return (
    <Drawer.Navigator initialRouteName="Perfil">
      <Drawer.Screen name="Perfil" component={Perfil} />
      <Drawer.Screen name="Carteira" component={Carteira} />
      <Drawer.Screen name="Minhas Ações" component={MinhasAcoes} />
      <Drawer.Screen name="Ações" component={Acoes} />
      <Drawer.Screen name="Dividendo" component={Dividendo} /> 
      <Drawer.Screen name="Dashboard" component={Dashboard} /> 
    </Drawer.Navigator>
  );
}

export default function App() {
  return (
    <UserProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Login" component={Login} />
          <Stack.Screen name="Registro" component={Registro} />
          <Stack.Screen name="Home" component={DrawerNavigator} />
          <Stack.Screen name="Dividendo" component={Dividendo} /> 
        </Stack.Navigator>
      </NavigationContainer>
    </UserProvider>
  );
}
