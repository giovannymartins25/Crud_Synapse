import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { ParticipacaoProjetoService } from './participacao-projeto.service';
import { CreateParticipacaoProjetoDto } from './dto/create-participacao-projeto.dto';
import { UpdateParticipacaoProjetoDto } from './dto/update-participacao-projeto.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('Participação Projetos')
@Controller('participacao-projeto')
export class ParticipacaoProjetoController {
  constructor(private readonly participacaoProjetoService: ParticipacaoProjetoService) {}

  @Post()
  @ApiOperation({ summary: 'Criar uma nova participação em projeto' })
  @ApiResponse({ status: 201, description: 'Participação criada com sucesso.' })
  create(@Body() createParticipacaoProjetoDto: CreateParticipacaoProjetoDto) {
    return this.participacaoProjetoService.create(createParticipacaoProjetoDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todas as participações em projetos' })
  findAll() {
    return this.participacaoProjetoService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar uma participação por ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.participacaoProjetoService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualizar uma participação' })
  update(@Param('id', ParseIntPipe) id: number, @Body() updateParticipacaoProjetoDto: UpdateParticipacaoProjetoDto) {
    return this.participacaoProjetoService.update(id, updateParticipacaoProjetoDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remover uma participação' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.participacaoProjetoService.remove(id);
  }
}
