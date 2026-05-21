import { Injectable, NotFoundException } from '@nestjs/common';
import { TodoList } from './entities/todo-list.entity';
import { CreateTodoListDto } from './dto/create-todo-list.dto';
import { UpdateTodoListDto } from './dto/update-todo-list.dto';
import { StatusTarefa, PrioridadeTarefa } from './enums/todo-list.enum';

@Injectable()
export class TodoListService {
  private tarefas: TodoList[] = [
    {
      id: 1,
      titulo: 'Configurar Repositório',
      descricao: 'Criar repositório no GitHub e configurar branch protection.',
      status: StatusTarefa.CONCLUIDA,
      prioridade: PrioridadeTarefa.ALTA,
      dataEntrega: new Date('2026-05-20'),
      projetoId: 1,
    },
    {
      id: 2,
      titulo: 'Criar Backend',
      descricao: 'Implementar a API em NestJS.',
      status: StatusTarefa.EM_ANDAMENTO,
      prioridade: PrioridadeTarefa.ALTA,
      dataEntrega: new Date('2026-06-01'),
      projetoId: 2,
    },
    {
      id: 3,
      titulo: 'Design UI',
      descricao: 'Fazer protótipos de alta fidelidade.',
      status: StatusTarefa.PENDENTE,
      prioridade: PrioridadeTarefa.MEDIA,
      dataEntrega: new Date('2026-06-15'),
      projetoId: 3,
    },
  ];
  private nextId = 4;

  create(createTodoListDto: CreateTodoListDto): TodoList {
    const novaTarefa: TodoList = {
      id: this.nextId++,
      ...createTodoListDto,
      dataEntrega: new Date(createTodoListDto.dataEntrega),
    };
    this.tarefas.push(novaTarefa);
    return novaTarefa;
  }

  findAll(projetoId?: number): TodoList[] {
    if (projetoId) {
      return this.tarefas.filter((t) => t.projetoId === projetoId);
    }
    return this.tarefas;
  }

  findOne(id: number): TodoList {
    const tarefa = this.tarefas.find((t) => t.id === id);
    if (!tarefa) {
      throw new NotFoundException(`TodoList com ID ${id} não encontrado`);
    }
    return tarefa;
  }

  update(id: number, updateTodoListDto: UpdateTodoListDto): TodoList {
    const index = this.tarefas.findIndex((t) => t.id === id);
    if (index === -1) {
      throw new NotFoundException(`TodoList com ID ${id} não encontrado`);
    }

    const updatedData: any = { ...updateTodoListDto };
    if (updatedData.dataEntrega) {
      updatedData.dataEntrega = new Date(updatedData.dataEntrega);
    }

    this.tarefas[index] = {
      ...this.tarefas[index],
      ...updatedData,
    };
    return this.tarefas[index];
  }

  remove(id: number): void {
    const index = this.tarefas.findIndex((t) => t.id === id);
    if (index === -1) {
      throw new NotFoundException(`TodoList com ID ${id} não encontrado`);
    }
    this.tarefas.splice(index, 1);
  }
}
