import AsyncStorage from '@react-native-async-storage/async-storage';
import { Tarefa } from '../types/Tarefa';

const CHAVE = '@gerenciador:tarefas';

export async function carregarTarefas(): Promise<Tarefa[]> {
  try {
    const texto = await AsyncStorage.getItem(CHAVE);
    if (texto === null) {
      console.log('Não há tarefas salvas');
      return [];
    }
    return JSON.parse(texto); 
  } catch (erro) {
    console.error('erro ao carregar tarefas', erro);
    return [];
  }
}

export async function salvarTarefas(tarefas: Tarefa[]): Promise<void> {
  await AsyncStorage.setItem(CHAVE, JSON.stringify(tarefas));
}   