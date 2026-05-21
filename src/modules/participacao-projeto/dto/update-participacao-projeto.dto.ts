import { PartialType } from '@nestjs/swagger';
import { CreateParticipacaoProjetoDto } from './create-participacao-projeto.dto';

export class UpdateParticipacaoProjetoDto extends PartialType(CreateParticipacaoProjetoDto) {}
