import { IsInt, IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateParticipacaoProjetoDto {
  @ApiProperty({ example: 'Desenvolvedor Backend', description: 'Função/Atividade do aluno no projeto' })
  @IsNotEmpty()
  @IsString()
  atividade: string;

  @ApiProperty({ example: 1, description: 'ID do Aluno' })
  @IsNotEmpty()
  @IsInt()
  alunoId: number;

  @ApiProperty({ example: 1, description: 'ID do Grupo de Projeto' })
  @IsNotEmpty()
  @IsInt()
  projetoId: number;
}
