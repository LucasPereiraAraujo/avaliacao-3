export type Prioridade = 'baixa' | 'media' | 'alta';  

export interface Tarefa {
  id: string;
  titulo: string;
  descricao: string;
  foto?: string;
  prioridade: Prioridade;
  concluida: boolean;
}