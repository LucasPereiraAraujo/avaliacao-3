import { useEffect, useState } from 'react';
import { View, Text, FlatList, Button, StyleSheet } from 'react-native';
import { Tarefa } from '../types/Tarefa';
import { carregarTarefas, salvarTarefas } from '../services/armazenamento';
import TarefaItem from '../components/TarefaItem';

export default function TelaLista() {
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);

  useEffect(() => {
    carregarTarefas().then(setTarefas);
  }, []);


  async function adicionarTeste() {
    const nova: Tarefa = {
      id: Date.now().toString(),
      titulo: 'tarefa teste ' + (tarefas.length + 1),
      descricao: '',
      prioridade: 'media',
      concluida: false,
    };
    const lista = [...tarefas, nova];
    setTarefas(lista);
    await salvarTarefas(lista);
  }

  return (
    <View style={styles.container}>
      <Button title="Adicionar teste" onPress={adicionarTeste} />
      <FlatList
        data={tarefas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) =>
         <TarefaItem tarefa={item} onPress={() => {}} />   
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