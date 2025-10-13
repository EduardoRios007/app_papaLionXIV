import React from 'react';
import { createStackNavigator } from "@react-navigation/stack";
import Home from "./Home";
import Cadastro from "./Cadastro";
import Alterar from "./Alterar";
import SplashScreen from "./Splash";

const Stack = createStackNavigator();

export default function Rotas() {
  return (
    <Stack.Navigator initialRouteName="Splash">
      <Stack.Screen name="Splash" component={SplashScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Home" component={Home} options={{ title: 'Estoque', headerLeft: () => null, gestureEnabled: false }} />
      <Stack.Screen name="Cadastro" component={Cadastro} options={{ title: 'Novo Produto' }} />
      <Stack.Screen name="Alterar" component={Alterar} options={{ title: 'Alterar Produto' }} />
    </Stack.Navigator>
  );
}
