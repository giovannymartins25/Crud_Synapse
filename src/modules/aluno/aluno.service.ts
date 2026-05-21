import { Injectable, NotFoundException } from '@nestjs/common';
import { Aluno } from './entities/aluno.entity';
import { CreateAlunoDto } from './dto/create-aluno.dto';
import { UpdateAlunoDto } from './dto/update-aluno.dto';

@Injectable()
export class AlunoService {
  private alunos: Aluno[] = [
    // Grupo 1
    { id: 1, nome: 'Joao', grupoId: 1 },
    { id: 2, nome: 'Kauan', grupoId: 1 },
    { id: 3, nome: 'Gustavo Batista', grupoId: 1 },
    // Grupo 2
    { id: 4, nome: 'Samuel', grupoId: 2 },
    { id: 5, nome: 'Luana', grupoId: 2 },
    { id: 6, nome: 'Felipe', grupoId: 2 },
    { id: 7, nome: 'Bruno', grupoId: 2 },
    // Grupo 3
    { id: 8, nome: 'Gustavo Negherbon', grupoId: 3 },
    { id: 9, nome: 'Raul', grupoId: 3 },
    { id: 10, nome: 'Giovanny', grupoId: 3 },
    { id: 11, nome: 'Renan', grupoId: 3 },
  ];
  private nextId = 12;

  create(createAlunoDto: CreateAlunoDto): Aluno {
    const novoAluno: Aluno = {
      id: this.nextId++,
      ...createAlunoDto,
    };
    this.alunos.push(novoAluno);
    return novoAluno;
  }

  findAll(): Aluno[] {
    return this.alunos;
  }

  findOne(id: number): Aluno {
    const aluno = this.alunos.find((a) => a.id === id);
    if (!aluno) {
      throw new NotFoundException(`Aluno com ID ${id} não encontrado`);
    }
    return aluno;
  }

  update(id: number, updateAlunoDto: UpdateAlunoDto): Aluno {
    const alunoIndex = this.alunos.findIndex((a) => a.id === id);
    if (alunoIndex === -1) {
      throw new NotFoundException(`Aluno com ID ${id} não encontrado`);
    }

    this.alunos[alunoIndex] = {
      ...this.alunos[alunoIndex],
      ...updateAlunoDto,
    };
    return this.alunos[alunoIndex];
  }

  remove(id: number): void {
    const alunoIndex = this.alunos.findIndex((a) => a.id === id);
    if (alunoIndex === -1) {
      throw new NotFoundException(`Aluno com ID ${id} não encontrado`);
    }
    this.alunos.splice(alunoIndex, 1);
  }
}
