import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import TelaLista from './src/screens/TelaLista';

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <TelaLista />
      </SafeAreaView>
      <StatusBar style="auto" />
    </SafeAreaProvider>
  );
}