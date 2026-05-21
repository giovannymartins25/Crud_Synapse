import { Module } from '@nestjs/common';
import { ParticipacaoProjetoController } from './participacao-projeto.controller';
import { ParticipacaoProjetoService } from './participacao-projeto.service';

@Module({
  controllers: [ParticipacaoProjetoController],
  providers: [ParticipacaoProjetoService]
})
export class ParticipacaoProjetoModule {}
