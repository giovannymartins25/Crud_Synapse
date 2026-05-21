import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, Query } from '@nestjs/common';
import { TodoListService } from './todo-list.service';
import { CreateTodoListDto } from './dto/create-todo-list.dto';
import { UpdateTodoListDto } from './dto/update-todo-list.dto';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';

@ApiTags('Todo List (Tarefas)')
@Controller('todo-list')
export class TodoListController {
  constructor(private readonly todoListService: TodoListService) {}

  @Post()
  @ApiOperation({ summary: 'Criar uma nova tarefa' })
  @ApiResponse({ status: 201, description: 'Tarefa criada com sucesso.' })
  create(@Body() createTodoListDto: CreateTodoListDto) {
    return this.todoListService.create(createTodoListDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todas as tarefas' })
  @ApiQuery({ name: 'projetoId', required: false, type: Number, description: 'Filtrar tarefas por ID do projeto' })
  findAll(@Query('projetoId') projetoId?: string) {
    return this.todoListService.findAll(projetoId ? Number(projetoId) : undefined);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar uma tarefa por ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.todoListService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualizar uma tarefa' })
  update(@Param('id', ParseIntPipe) id: number, @Body() updateTodoListDto: UpdateTodoListDto) {
    return this.todoListService.update(id, updateTodoListDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remover uma tarefa' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.todoListService.remove(id);
  }
}
