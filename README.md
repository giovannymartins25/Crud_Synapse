# Sistema de Gerenciamento de Grupos do Synapse

Este é um projeto backend desenvolvido em **NestJS** e **TypeScript** para gerenciar grupos de alunos em projetos acadêmicos. Ele utiliza armazenamento em memória (arrays e mock data) sem a necessidade de um banco de dados real.

## Tecnologias Utilizadas

- **NestJS**: Framework Node.js progressivo para construir aplicações do lado do servidor eficientes, confiáveis e escaláveis.
- **TypeScript**: Superset de JavaScript que adiciona tipagem estática.
- **Swagger (@nestjs/swagger)**: Documentação interativa e gerada automaticamente para a API REST.
- **Class-Validator / Class-Transformer**: Validação de dados (DTOs) usando decorators (ex: `@IsString()`, `@IsEmail()`).

## Funcionalidades

O sistema possui operações completas de CRUD (Criar, Listar, Buscar por ID, Atualizar e Remover) para:

- **Alunos**: Gerenciamento de informações dos alunos.
- **Grupos de Projetos**: Gerenciamento das equipes e suas respectivas tecnologias.
- **Todo List (Tarefas)**: Gerenciamento das tarefas de cada projeto (com filtro por projeto), contendo status e prioridade através de Enums.

## Integrantes e Grupos Iniciais (Mock Data)

O sistema já é inicializado com dados baseados na seguinte estrutura:

- **Grupo 1**: Joao, Kauan, Gustavo Batista
- **Grupo 2**: Samuel, Luana, Felipe, Bruno
- **Grupo 3**: Gustavo Negherbon, Raul, Giovanny, Renan

## Comandos para Rodar o Projeto

1. **Instalar dependências** (caso ainda não tenha feito):
   ```bash
   npm install
   ```

2. **Rodar a aplicação em modo de desenvolvimento**:
   ```bash
   npm run start:dev
   ```

3. **Build para produção**:
   ```bash
   npm run build
   ```

## Acessando o Swagger

Após iniciar a aplicação, a documentação interativa da API (Swagger) estará disponível na seguinte URL:

👉 **[http://localhost:3000/api](http://localhost:3000/api)**

Através do Swagger, você poderá testar todos os endpoints (GET, POST, PATCH, DELETE) diretamente pelo navegador e verificar os modelos de dados e DTOs esperados.

## Exemplos de Endpoints

### 1. Listar Alunos
- **Rota**: `GET /alunos`
- **Retorno**: Lista de alunos mockados.

### 2. Criar uma Nova Tarefa (Todo List)
- **Rota**: `POST /todo-list`
- **Body Esperado**:
  ```json
  {
    "titulo": "Configurar Banco de Dados",
    "descricao": "Instalar PostgreSQL e criar schema inicial.",
    "status": "PENDENTE",
    "prioridade": "ALTA",
    "dataEntrega": "2026-12-31T23:59:59Z",
    "projetoId": 1
  }
  ```

### 3. Listar Tarefas por Projeto
- **Rota**: `GET /todo-list?projetoId=1`
- **Retorno**: Todas as tarefas vinculadas ao Projeto de ID 1.

### 4. Buscar Participação Específica
- **Rota**: `GET /participacao-projeto/1`
- **Retorno**:
  ```json
  {
    "id": 1,
    "atividade": "Desenvolvedor Backend",
    "alunoId": 1,
    "projetoId": 1
  }
  ```
