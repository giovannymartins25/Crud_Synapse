import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AlunoModule } from './modules/aluno/aluno.module';
import { GrupoProjetoModule } from './modules/grupo-projeto/grupo-projeto.module';
import { TodoListModule } from './modules/todo-list/todo-list.module';
import { ParticipacaoProjetoModule } from './modules/participacao-projeto/participacao-projeto.module';

@Module({
  imports: [AlunoModule, GrupoProjetoModule, TodoListModule, ParticipacaoProjetoModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
