import { Injectable, NotFoundException } from '@nestjs/common';
import { ParticipacaoProjeto } from './entities/participacao-projeto.entity';
import { CreateParticipacaoProjetoDto } from './dto/create-participacao-projeto.dto';
import { UpdateParticipacaoProjetoDto } from './dto/update-participacao-projeto.dto';

@Injectable()
export class ParticipacaoProjetoService {
  private participacoes: ParticipacaoProjeto[] = [
    // Grupo 1
    { id: 1, atividade: 'Desenvolvedor Backend', alunoId: 1, projetoId: 1 },
    { id: 2, atividade: 'Desenvolvedor Frontend', alunoId: 2, projetoId: 1 },
    { id: 3, atividade: 'Scrum Master', alunoId: 3, projetoId: 1 },
    // Grupo 2
    { id: 4, atividade: 'PO', alunoId: 4, projetoId: 2 },
    { id: 5, atividade: 'Desenvolvedor Fullstack', alunoId: 5, projetoId: 2 },
    { id: 6, atividade: 'QA', alunoId: 6, projetoId: 2 },
    { id: 7, atividade: 'Designer UI/UX', alunoId: 7, projetoId: 2 },
    // Grupo 3
    { id: 8, atividade: 'Tech Lead', alunoId: 8, projetoId: 3 },
    { id: 9, atividade: 'Desenvolvedor Backend', alunoId: 9, projetoId: 3 },
    { id: 10, atividade: 'Desenvolvedor Frontend', alunoId: 10, projetoId: 3 },
    { id: 11, atividade: 'DevOps', alunoId: 11, projetoId: 3 },
  ];
  private nextId = 12;

  create(createParticipacaoProjetoDto: CreateParticipacaoProjetoDto): ParticipacaoProjeto {
    const novaParticipacao: ParticipacaoProjeto = {
      id: this.nextId++,
      ...createParticipacaoProjetoDto,
    };
    this.participacoes.push(novaParticipacao);
    return novaParticipacao;
  }

  findAll(): ParticipacaoProjeto[] {
    return this.participacoes;
  }

  findOne(id: number): ParticipacaoProjeto {
    const participacao = this.participacoes.find((p) => p.id === id);
    if (!participacao) {
      throw new NotFoundException(`ParticipacaoProjeto com ID ${id} não encontrado`);
    }
    return participacao;
  }

  update(id: number, updateParticipacaoProjetoDto: UpdateParticipacaoProjetoDto): ParticipacaoProjeto {
    const index = this.participacoes.findIndex((p) => p.id === id);
    if (index === -1) {
      throw new NotFoundException(`ParticipacaoProjeto com ID ${id} não encontrado`);
    }

    this.participacoes[index] = {
      ...this.participacoes[index],
      ...updateParticipacaoProjetoDto,
    };
    return this.participacoes[index];
  }

  remove(id: number): void {
    const index = this.participacoes.findIndex((p) => p.id === id);
    if (index === -1) {
      throw new NotFoundException(`ParticipacaoProjeto com ID ${id} não encontrado`);
    }
    this.participacoes.splice(index, 1);
  }
}
