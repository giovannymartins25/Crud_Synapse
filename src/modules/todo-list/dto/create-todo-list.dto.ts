import { IsDateString, IsEnum, IsInt, IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { StatusTarefa, PrioridadeTarefa } from '../enums/todo-list.enum';

export class CreateTodoListDto {
  @ApiProperty({ example: 'Configurar Banco de Dados', description: 'Título da tarefa' })
  @IsNotEmpty()
  @IsString()
  titulo: string;

  @ApiProperty({ example: 'Instalar PostgreSQL e criar schema inicial.', description: 'Descrição da tarefa' })
  @IsNotEmpty()
  @IsString()
  descricao: string;

  @ApiProperty({ enum: StatusTarefa, example: StatusTarefa.PENDENTE, description: 'Status da tarefa' })
  @IsEnum(StatusTarefa)
  status: StatusTarefa;

  @ApiProperty({ enum: PrioridadeTarefa, example: PrioridadeTarefa.ALTA, description: 'Prioridade da tarefa' })
  @IsEnum(PrioridadeTarefa)
  prioridade: PrioridadeTarefa;

  @ApiProperty({ example: '2026-12-31T23:59:59Z', description: 'Data de entrega' })
  @IsNotEmpty()
  @IsDateString()
  dataEntrega: string | Date;

  @ApiProperty({ example: 1, description: 'ID do Grupo de Projeto' })
  @IsNotEmpty()
  @IsInt()
  projetoId: number;
}
