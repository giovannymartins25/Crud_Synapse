import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { GrupoProjetoService } from './grupo-projeto.service';
import { CreateGrupoProjetoDto } from './dto/create-grupo-projeto.dto';
import { UpdateGrupoProjetoDto } from './dto/update-grupo-projeto.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('Grupo Projetos')
@Controller('grupo-projeto')
export class GrupoProjetoController {
  constructor(private readonly grupoProjetoService: GrupoProjetoService) {}

  @Post()
  @ApiOperation({ summary: 'Criar um novo grupo de projeto' })
  @ApiResponse({ status: 201, description: 'Grupo criado com sucesso.' })
  create(@Body() createGrupoProjetoDto: CreateGrupoProjetoDto) {
    return this.grupoProjetoService.create(createGrupoProjetoDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos os grupos de projeto' })
  findAll() {
    return this.grupoProjetoService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar um grupo por ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.grupoProjetoService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualizar um grupo' })
  update(@Param('id', ParseIntPipe) id: number, @Body() updateGrupoProjetoDto: UpdateGrupoProjetoDto) {
    return this.grupoProjetoService.update(id, updateGrupoProjetoDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remover um grupo' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.grupoProjetoService.remove(id);
  }
}
