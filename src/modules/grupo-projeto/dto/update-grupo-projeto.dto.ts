import { PartialType } from '@nestjs/swagger';
import { CreateGrupoProjetoDto } from './create-grupo-projeto.dto';

export class UpdateGrupoProjetoDto extends PartialType(CreateGrupoProjetoDto) {}
