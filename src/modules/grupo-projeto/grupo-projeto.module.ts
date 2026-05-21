import { Module } from '@nestjs/common';
import { GrupoProjetoController } from './grupo-projeto.controller';
import { GrupoProjetoService } from './grupo-projeto.service';

@Module({
  controllers: [GrupoProjetoController],
  providers: [GrupoProjetoService]
})
export class GrupoProjetoModule {}
