import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateGrupoProjetoDto {
  @ApiProperty({ example: 'Sistema de Gestão', description: 'Nome do projeto' })
  @IsNotEmpty()
  @IsString()
  nomeProjeto: string;

  @ApiProperty({ example: 'Um sistema para gerenciar tarefas e projetos acadêmicos.', description: 'Descrição detalhada' })
  @IsNotEmpty()
  @IsString()
  descricao: string;

  @ApiProperty({ example: 'NestJS, TypeScript', description: 'Tecnologias utilizadas no projeto' })
  @IsNotEmpty()
  @IsString()
  tecnologiaUtilizada: string;
}
