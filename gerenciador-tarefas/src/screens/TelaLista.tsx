import { useCallback, useState } from 'react';
import { View, Text, FlatList, Button, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Tarefa } from '../types/Tarefa';
import { RootStackParamList } from '../types/Navegacao';
import { carregarTarefas } from '../services/armazenamento';
import TarefaItem from '../components/TarefaItem';

type Props = NativeStackScreenProps<RootStackParamList, 'Lista'>;

export default function TelaLista({ navigation }: Props) {
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);

  useFocusEffect(
    useCallback(() => {
      carregarTarefas().then(setTarefas);
    }, [])
  );

    return (
    <View style={styles.container}>
      <Button title="Nova tarefa" onPress={() => navigation.navigate('Formulario')} />
      <FlatList
        data={tarefas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) =>
          <TarefaItem tarefa={item} onPress={() => navigation.navigate('Formulario', { tarefa: item })} />
        }
        ListEmptyComponent={<Text style={styles.vazio}>Nenhuma tarefa cadastrada.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f2f2', paddingTop: 8 },
  vazio: { textAlign: 'center', marginTop: 40, color: '#888' },
});