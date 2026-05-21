# 📚 Documentação de Estudo: API NestJS (Projeto Synapse)

Bem-vindo à documentação técnica! Este guia foi feito para você entender **passo a passo** como o backend em NestJS que criamos funciona. Vamos mergulhar na arquitetura, no fluxo das requisições e no código.

---

## 1. 🗺️ Visão Geral e Arquitetura Visual

O NestJS é inspirado no Angular e utiliza uma arquitetura baseada em **Módulos**, separando responsabilidades (Controllers e Services). Veja o caminho que uma requisição faz ao chegar na nossa API:

```mermaid
sequenceDiagram
    participant Cliente as 📱 Cliente (Insomnia/Navegador)
    participant main as 🚀 main.ts (Entrada)
    participant Pipe as 🛡️ ValidationPipe (Validação)
    participant Controller as 🚦 Controller (Rotas)
    participant Service as ⚙️ Service (Regra de Negócio)
    participant Dados as 💾 Mock Data (Arrays na Memória)

    Cliente->>main: GET /aluno
    main->>Pipe: Passa pelos Pipes Globais
    Pipe->>Controller: Requisição Válida
    Controller->>Service: findAll()
    Service->>Dados: Busca alunos no Array
    Dados-->>Service: Retorna [ {id, nome...} ]
    Service-->>Controller: Retorna dados formatados
    Controller-->>Cliente: Resposta HTTP 200 OK (JSON)
```

---

## 2. 📂 Estrutura de Pastas

A organização das pastas no NestJS segue o princípio da **modularidade**. Cada funcionalidade (Aluno, Grupo, TodoList) fica em sua própria pasta dentro de `src/modules`.

```text
📦 src
 ┣ 📂 modules                 # Aqui ficam nossas funcionalidades
 ┃ ┣ 📂 aluno                 # Tudo sobre Aluno (CRUD completo)
 ┃ ┃ ┣ 📂 dto                 # Regras de validação de entrada (Data Transfer Object)
 ┃ ┃ ┣ 📂 entities            # Representação do "Modelo" de dados
 ┃ ┃ ┣ 📜 aluno.controller.ts # Rotas e endpoints HTTP do Aluno
 ┃ ┃ ┣ 📜 aluno.module.ts     # Agrupador do contexto do Aluno
 ┃ ┃ ┗ 📜 aluno.service.ts    # Lógica de negócio e banco de dados fake do Aluno
 ┃ ┣ 📂 grupo-projeto         # Módulo de Grupos...
 ┃ ┣ 📂 participacao-projeto  # Módulo de Relacionamentos...
 ┃ ┗ 📂 todo-list             # Módulo de Tarefas...
 ┣ 📜 app.module.ts           # 📦 MÓDULO RAIZ (Importa todos os outros módulos)
 ┗ 📜 main.ts                 # 🚀 PONTO DE ENTRADA (Inicia o servidor, Swagger, Pipes)
```

**Por que dividir em Modules/Controllers/Services?**
Isso se chama **SoC (Separation of Concerns - Separação de Responsabilidades)**. 
- Se a regra de negócio mudar, você altera o `Service`.
- Se a rota da URL mudar, você altera o `Controller`.
- O código fica limpo, testável e fácil de dar manutenção.

---

## 3. 🔍 Explorando os Arquivos Principais Linha por Linha

### 🚀 `src/main.ts` (O Ponto de Partida)
Este é o primeiro arquivo que roda quando damos `npm run start:dev`.

```typescript
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  // 1. Cria a instância da aplicação a partir do AppModule
  const app = await NestFactory.create(AppModule);

  // 2. Configura a Validação Global (ValidationPipe)
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,            // Remove campos que não estão no DTO (Segurança)
      forbidNonWhitelisted: true, // Retorna Erro 400 se enviarem campos a mais
      transform: true,            // Transforma o JSON de entrada na Classe do DTO
    }),
  );

  // 3. Configura o Swagger (Documentação Interativa)
  const config = new DocumentBuilder()
    .setTitle('API Projetos Acadêmicos')
    .setDescription('API para gerenciamento de projetos acadêmicos')
    .setVersion('1.0')
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, documentFactory); // A documentação fica em localhost:3000/api

  // 4. Inicia o servidor na porta 3000
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap(); // Executa a função
```

### 🚦 O que um Controller faz? (`aluno.controller.ts`)
O Controller **NÃO TEM regra de negócio**. A única função dele é ser o porteiro: **Receber a requisição HTTP (GET/POST) e delegar para o Service**.

```typescript
// Os decorators dizem pro Nest que isso é um controlador para a rota "/aluno"
@Controller('aluno')
@ApiTags('Alunos') // Tag do Swagger
export class AlunoController {
  
  // INJEÇÃO DE DEPENDÊNCIA: O Nest cria o AlunoService e injeta no Controller automaticamente
  constructor(private readonly alunoService: AlunoService) {}

  // Quando alguém fizer POST em http://localhost:3000/aluno, esse método é chamado
  @Post()
  create(@Body() createAlunoDto: CreateAlunoDto) {
    // Repassa os dados validados pelo DTO para o Service criar o aluno
    return this.alunoService.create(createAlunoDto);
  }

  // Quando alguém fizer GET em http://localhost:3000/aluno
  @Get()
  findAll() {
    return this.alunoService.findAll(); // Pega tudo no Service
  }

  // O ":id" vira um parâmetro de rota. Ex: GET /aluno/1
  @Get(':id')
  findOne(@Param('id') id: string) {
    // O "+" transforma a string '1' em um número 1
    return this.alunoService.findOne(+id);
  }
}
```

### ⚙️ O que um Service faz? (`aluno.service.ts`)
O Service é o "Cérebro". Ele contém a lógica (ifs, buscas, criação de IDs). Como não temos banco de dados real ainda, estamos usando **Mock Data** (Dados Falsos salvos na memória/arrays).

```typescript
@Injectable() // Significa que essa classe pode ser "Injetada" em outros lugares (como no Controller)
export class AlunoService {
  // Nosso "Banco de Dados" temporário. Um Array na memória RAM.
  private alunos: Aluno[] = [
    { id: 1, nome: 'Giovanny', matricula: '2023001', email: 'giovanny@email.com', curso: 'Eng. Software' },
    //...
  ];

  // Regra para criar: pega o último ID, soma + 1, e adiciona no array
  create(createAlunoDto: CreateAlunoDto) {
    const novoId = this.alunos.length > 0 ? this.alunos[this.alunos.length - 1].id + 1 : 1;
    
    // Junta o novo ID com os dados enviados pelo usuário
    const novoAluno = { id: novoId, ...createAlunoDto };
    
    this.alunos.push(novoAluno); // Salva no array
    return novoAluno; // Retorna para o Controller
  }

  findAll() {
    return this.alunos; // Apenas retorna o array
  }
}
```

---

## 4. 🛡️ DTOs (Data Transfer Object) e ValidationPipe

**O problema:** Como garantir que quando o usuário tentar cadastrar um Aluno, ele envie um Email válido e um Nome que não seja um número?

**A Solução: DTOs e Decorators do `class-validator`**.

```typescript
// create-aluno.dto.ts
import { IsString, IsEmail, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateAlunoDto {
  @ApiProperty({ example: 'João Silva' }) // Como vai aparecer no Swagger
  @IsString()                             // Garante que é uma string (texto)
  @IsNotEmpty()                           // Garante que não foi enviado vazio ("")
  nome: string;

  @ApiProperty({ example: 'joao@email.com' })
  @IsEmail()                              // Valida se o formato é de fato um e-mail com @
  @IsNotEmpty()
  email: string;
}
```
**Como o ValidationPipe funciona?**
Lembra do `main.ts`? Ele intercepta todas as requisições ANTES de chegar no Controller. Ele pega o corpo da requisição, compara com o `CreateAlunoDto`, e roda os decorators (`@IsEmail()`). Se estiver errado, ele devolve um **Erro 400 (Bad Request)** e a requisição nem chega no Controller!

---

## 5. 🧲 Métodos HTTP e o CRUD

O padrão RESTful usa métodos HTTP específicos para o CRUD:
- **`@Post()` (C - Create)**: Criar um novo recurso.
- **`@Get()` (R - Read)**: Ler recursos. Se tiver ID (`@Get(':id')`), busca um específico. Se não, busca todos.
- **`@Patch()` ou `@Put()` (U - Update)**: O `Patch` é usado para atualização PARCIAL (só alguns campos). O `Put` atualiza inteiro.
- **`@Delete()` (D - Delete)**: Remove um recurso pelo ID.

---

## 6. 🪄 Magia do NestJS (Decorators e Injeção de Dependência)

### Decorators
Os Decorators (`@Nome`) são uma funcionalidade do TypeScript usada extensamente pelo NestJS. Eles **adicionam metadados ou modificam o comportamento** de classes e propriedades sem precisar escrever muito código. 
- **`@Module()`**: Diz que uma classe é um pacote com imports e exports.
- **`@Controller()`**: Associa a classe a uma rota HTTP.
- **`@Injectable()`**: Diz que a classe pode ser criada e gerenciada pelo próprio NestJS.

### Injeção de Dependência (DI)
Em Node.js comum, você faria algo como `const service = new AlunoService()`. No NestJS, você NUNCA dá `new` em um Service dentro do Controller. Você apenas coloca no `constructor(private service: Service)`, e o NestJS vai criar a classe para você, passar pra frente, e se um dia o Service precisar de um Banco de Dados, o Nest gerencia isso automaticamente. Isso evita dependências acopladas e facilita testes automatizados.

---

## 7. 🔗 Relacionamentos entre Entidades

Como estamos sem banco de dados (usando Mock), os relacionamentos funcionam armazenando os `IDs` de referência.
No módulo **ParticipacaoProjeto**, nós simulamos um relacionamento "Muitos-para-Muitos" (N:N).
Uma participação tem:
- `alunoId`: Qual aluno está participando.
- `grupoProjetoId`: De qual grupo ele faz parte.
- `papel`: Se ele é Líder ou Membro.

Em um banco de dados real (usando TypeORM ou Prisma), você criaria chaves estrangeiras. Aqui, nós apenas buscamos nos arrays correspondentes quando precisamos cruzar os dados!

---

## 8. 📝 Resumo e Próximos Passos

### ✅ O que você aprendeu com esse projeto:
1. A criar e estruturar um projeto Backend modular do zero.
2. O padrão **Controller -> Service**. Controller só trata entrada/saída, Service faz o trabalho pesado.
3. Como criar um **CRUD** completo (Create, Read, Update, Delete) em arrays de memória.
4. O poder do **TypeScript**, tipando os objetos para ter autocompletar e pegar erros antes mesmo de rodar o código.
5. Como os **DTOs** e o `class-validator` evitam dados corrompidos.
6. A maravilha de usar o **Swagger** para gerar documentação sem esforço.

### 💡 Conceitos Importantes do NestJS:
- **Modules**: Caixas que organizam seu código.
- **Providers (Services)**: Regras de negócio Injetáveis.
- **Pipes**: Funções que rodam antes do Controller para *transformar* ou *validar* dados (ex: `ValidationPipe`).
- **Decorators**: `@Get`, `@Body`, etc., que dão "superpoderes" ao seu código de forma declarativa.

### 🚀 Próximos Passos para Evoluir no Backend:
Para levar esse projeto ou seus conhecimentos para o nível "Avançado/Mercado", recomendo focar nos seguintes tópicos nesta ordem:
1. **Conectar um Banco de Dados**: Trocar os arrays (Mock) por um ORM real. Aprender **Prisma ORM** ou **TypeORM** com PostgreSQL ou MySQL.
2. **Autenticação (JWT)**: Impedir que pessoas sem estar logadas criem ou deletem alunos (estudar `@nestjs/jwt` e `Guards`).
3. **Tratamento Global de Erros**: Criar `Exception Filters` para formatar os erros quando algo der errado (ex: retornar "Aluno não encontrado" formatado certinho).
4. **Testes Automatizados**: Escrever testes Unitários usando o Jest (`*.spec.ts`) para garantir que o service funciona.
