import { IsInt, IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateAlunoDto {
  @ApiProperty({ example: 'João da Silva', description: 'Nome do aluno' })
  @IsNotEmpty()
  @IsString()
  nome: string;

  @ApiProperty({ example: 1, description: 'ID do grupo ao qual o aluno pertence' })
  @IsNotEmpty()
  @IsInt()
  grupoId: number;
}
