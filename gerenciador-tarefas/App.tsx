import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TelaLista from './src/screens/TelaLista';
import TelaFormulario from './src/screens/TelaFormulario';
import { RootStackParamList } from './src/types/Navegacao';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="Lista" component={TelaLista} options={{ title: 'OrganizaVida' }} />
          <Stack.Screen name="Formulario" component={TelaFormulario} options={{ title: 'Tarefa' }} />
        </Stack.Navigator>
      </NavigationContainer>
      <StatusBar style="auto" />
    </SafeAreaProvider>
  );
}