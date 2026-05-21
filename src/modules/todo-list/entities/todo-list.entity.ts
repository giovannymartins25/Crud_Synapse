import { StatusTarefa, PrioridadeTarefa } from '../enums/todo-list.enum';

export class TodoList {
  id: number;
  titulo: string;
  descricao: string;
  status: StatusTarefa;
  prioridade: PrioridadeTarefa;
  dataEntrega: Date;
  projetoId: number;
}
