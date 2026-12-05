import { Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Tarefa } from '../types/Tarefa';

interface Props {
     tarefa: Tarefa;
     onPress: () => void;
}
export default function TarefaItem({ tarefa, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Text style={[styles.titulo, tarefa.concluida && styles.concluida]}>
        {tarefa.titulo}
      </Text>
      <Text style={styles.prioridade}>Prioridade: {tarefa.prioridade}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', padding: 16, marginHorizontal: 16, marginVertical: 6, borderRadius: 8, elevation: 2 },
  titulo: { fontSize: 16, fontWeight: 'bold' },
  concluida: { textDecorationLine: 'line-through', color: '#999' },
  prioridade: { marginTop: 4, color: '#555' },
});