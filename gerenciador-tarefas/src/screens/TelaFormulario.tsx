import { useState } from 'react';
import { ScrollView, View, Text, TextInput, Button, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Prioridade, Tarefa } from '../types/Tarefa';
import { RootStackParamList } from '../types/Navegacao';
import { carregarTarefas, salvarTarefas } from '../services/armazenamento';
import SelecionadorFoto from '../components/SelecionadorFoto';

type Props = NativeStackScreenProps<RootStackParamList, 'Formulario'>;

const PRIORIDADES: Prioridade[] = ['baixa', 'media', 'alta'];

export default function TelaFormulario({ navigation, route }: Props) {
  const tarefaEditando = route.params?.tarefa;

  const [titulo, setTitulo] = useState(tarefaEditando?.titulo ?? '');
  const [descricao, setDescricao] = useState(tarefaEditando?.descricao ?? '');
  const [prioridade, setPrioridade] = useState<Prioridade>(tarefaEditando?.prioridade ?? 'media');
  const [foto, setFoto] = useState<string | undefined>(tarefaEditando?.foto);
  const [erro, setErro] = useState('');

  async function salvar() {
    if (titulo.trim() === '') {
      setErro('O texto não pode estar vazio.');
      return;
    }

    const lista = await carregarTarefas();

    if (tarefaEditando) {
      const atualizada = lista.map((t) =>
        t.id === tarefaEditando.id ? { ...t, titulo: titulo.trim(), descricao, prioridade, foto } : t
      );
      await salvarTarefas(atualizada);
    } else {
      const nova: Tarefa = {
        id: Date.now().toString(),
        titulo: titulo.trim(),
        descricao,
        prioridade,
        foto,
        concluida: false,
      };
      lista.push(nova);
      await salvarTarefas(lista);
    }

    Alert.alert('Sucesso', 'Tarefa salva!');
    navigation.goBack();
  }

  async function alternarConcluida() {
    if (!tarefaEditando) return;
    const lista = await carregarTarefas();
    const atualizada = lista.map((t) =>
      t.id === tarefaEditando.id ? { ...t, concluida: !t.concluida } : t
    );
    await salvarTarefas(atualizada);
    navigation.goBack();
  }

  async function excluir() {
    if (!tarefaEditando) return;
    const lista = await carregarTarefas();
    const restante = lista.filter((t) => t.id !== tarefaEditando.id);
    await salvarTarefas(restante);
    navigation.goBack();
  }

  function confirmarExclusao() {
    Alert.alert('Excluir tarefa', 'Tem certeza? Essa ação tera consequências.', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Excluir', style: 'destructive', onPress: excluir },
    ]);
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      <Text style={styles.label}>Título *</Text>
      <TextInput
        style={[styles.input, erro !== '' && styles.inputErro]}
        value={titulo}
        onChangeText={(t) => { setTitulo(t); setErro(''); }}
        placeholder="Ex: estudar para a prova"
      />
      {erro !== '' && <Text style={styles.erro}>{erro}</Text>}

      <Text style={styles.label}>Descrição</Text>
      <TextInput
        style={[styles.input, { height: 80 }]}
        value={descricao}
        onChangeText={setDescricao}
        multiline
      />

      <Text style={styles.label}>Prioridade</Text>
      <View style={styles.linha}>
        {PRIORIDADES.map((p) => (
          <TouchableOpacity
            key={p}
            style={[styles.opcao, prioridade === p && styles.opcaoAtiva]}
            onPress={() => setPrioridade(p)}
          >
            <Text style={prioridade === p ? styles.textoAtivo : undefined}>{p}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Foto</Text>
      <SelecionadorFoto foto={foto} onChange={setFoto} />

      <View style={{ marginTop: 24 }}>
        <Button title="Salvar" onPress={salvar} />
      </View>

      {tarefaEditando && (
        <View style={{ marginTop: 12, gap: 12 }}>
          <Button
            title={tarefaEditando.concluida ? 'Reabrir tarefa' : 'Marcar como concluída'}
            color="#2a9d5c"
            onPress={alternarConcluida}
          />
          <Button title="Excluir" color="#d33" onPress={confirmarExclusao} />
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  label: { marginTop: 12, marginBottom: 4, fontWeight: 'bold' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 6, padding: 10 },
  inputErro: { borderColor: '#d33' },
  erro: { color: '#d33', marginTop: 4 },
  linha: { flexDirection: 'row', gap: 8 },
  opcao: { paddingVertical: 8, paddingHorizontal: 16, borderWidth: 1, borderColor: '#ccc', borderRadius: 20 },
  opcaoAtiva: { backgroundColor: '#2e7dd7', borderColor: '#2e7dd7' },
  textoAtivo: { color: '#fff' },
});