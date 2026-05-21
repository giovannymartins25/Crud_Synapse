import { Injectable, NotFoundException } from '@nestjs/common';
import { GrupoProjeto } from './entities/grupo-projeto.entity';
import { CreateGrupoProjetoDto } from './dto/create-grupo-projeto.dto';
import { UpdateGrupoProjetoDto } from './dto/update-grupo-projeto.dto';

@Injectable()
export class GrupoProjetoService {
  private grupos: GrupoProjeto[] = [
    { id: 1, nomeProjeto: 'Grupo 1', descricao: 'Projeto do Grupo 1', tecnologiaUtilizada: 'NestJS, Vue' },
    { id: 2, nomeProjeto: 'Grupo 2', descricao: 'Projeto do Grupo 2', tecnologiaUtilizada: 'NestJS, React' },
    { id: 3, nomeProjeto: 'Grupo 3', descricao: 'Projeto do Grupo 3', tecnologiaUtilizada: 'NestJS, Angular' },
  ];
  private nextId = 4;

  create(createGrupoProjetoDto: CreateGrupoProjetoDto): GrupoProjeto {
    const novoGrupo: GrupoProjeto = {
      id: this.nextId++,
      ...createGrupoProjetoDto,
    };
    this.grupos.push(novoGrupo);
    return novoGrupo;
  }

  findAll(): GrupoProjeto[] {
    return this.grupos;
  }

  findOne(id: number): GrupoProjeto {
    const grupo = this.grupos.find((g) => g.id === id);
    if (!grupo) {
      throw new NotFoundException(`GrupoProjeto com ID ${id} não encontrado`);
    }
    return grupo;
  }

  update(id: number, updateGrupoProjetoDto: UpdateGrupoProjetoDto): GrupoProjeto {
    const grupoIndex = this.grupos.findIndex((g) => g.id === id);
    if (grupoIndex === -1) {
      throw new NotFoundException(`GrupoProjeto com ID ${id} não encontrado`);
    }

    this.grupos[grupoIndex] = {
      ...this.grupos[grupoIndex],
      ...updateGrupoProjetoDto,
    };
    return this.grupos[grupoIndex];
  }

  remove(id: number): void {
    const grupoIndex = this.grupos.findIndex((g) => g.id === id);
    if (grupoIndex === -1) {
      throw new NotFoundException(`GrupoProjeto com ID ${id} não encontrado`);
    }
    this.grupos.splice(grupoIndex, 1);
  }
}
