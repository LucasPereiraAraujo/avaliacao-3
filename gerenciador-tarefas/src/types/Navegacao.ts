import { Tarefa } from './Tarefa';

export type RootStackParamList = {
  Lista: undefined;                              
  Formulario: { tarefa?: Tarefa } | undefined;  
};