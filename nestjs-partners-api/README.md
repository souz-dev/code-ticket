# NestJS Partners API

## 📋 Sobre o Projeto

Este é um sistema de gerenciamento de eventos e ingressos desenvolvido com **NestJS** em uma arquitetura **monorepo**. O projeto implementa duas APIs distintas (**Partner1** e **Partner2**) que compartilham a mesma lógica de negócio através de bibliotecas comuns, demonstrando como diferentes parceiros podem ter interfaces diferentes para o mesmo sistema.

### 🏗️ Arquitetura

O projeto utiliza uma arquitetura monorepo com:
- **2 Aplicações** (Partner1 e Partner2) 
- **1 Biblioteca Core compartilhada**
- **Banco de dados MySQL** com Prisma ORM
- **Docker** para containerização

## ✨ Funcionalidades

### Gestão de Eventos
- ✅ Criar eventos
- ✅ Listar eventos
- ✅ Atualizar eventos
- ✅ Excluir eventos
- ✅ Visualizar detalhes do evento

### Gestão de Lugares/Spots
- ✅ Criar lugares para eventos
- ✅ Listar lugares disponíveis
- ✅ Atualizar status dos lugares
- ✅ Reservar lugares

### Gestão de Ingressos
- ✅ Reservar ingressos
- ✅ Diferentes tipos de ingresso (inteiro/meia)
- ✅ Histórico de reservas

## 🛠️ Tecnologias Utilizadas

- **[NestJS](https://nestjs.com/)** - Framework Node.js
- **[Prisma](https://www.prisma.io/)** - ORM para banco de dados
- **[MySQL](https://www.mysql.com/)** - Banco de dados
- **[TypeScript](https://www.typescriptlang.org/)** - Linguagem de programação
- **[Docker](https://www.docker.com/)** - Containerização
- **[Docker Compose](https://docs.docker.com/compose/)** - Orquestração de containers

## 📁 Estrutura do Projeto

```
nestjs-partners-api/
├── apps/                          # Aplicações
│   ├── partner1/                  # API Partner 1 (inglês)
│   │   ├── src/
│   │   │   ├── events/           # Módulo de eventos
│   │   │   ├── spots/            # Módulo de lugares
│   │   │   └── main.ts           # Entrada da aplicação
│   │   └── tsconfig.app.json
│   └── partner2/                  # API Partner 2 (português)
│       ├── src/
│       │   ├── eventos/          # Módulo de eventos
│       │   ├── lugares/          # Módulo de lugares
│       │   └── main.ts           # Entrada da aplicação
│       └── tsconfig.app.json
├── libs/                          # Bibliotecas compartilhadas
│   └── core/                      # Lógica de negócio compartilhada
│       ├── src/
│       │   ├── auth/             # Sistema de autenticação
│       │   ├── events/           # Serviços de eventos
│       │   ├── spots/            # Serviços de lugares
│       │   └── prisma/           # Configuração do Prisma
│       └── tsconfig.lib.json
├── prisma/                        # Configuração do banco
│   ├── schema.prisma             # Schema do banco
│   └── migrations/               # Migrações
├── docker-compose.yaml           # Configuração Docker
├── Dockerfile                    # Imagem Docker
└── package.json                  # Dependências do projeto
```

## 🚀 Como Executar o Projeto

### Pré-requisitos

- **Node.js** (versão 18+)
- **Docker** e **Docker Compose**
- **Git**

### 1. Clone o Repositório

```bash
git clone <url-do-repositorio>
cd nestjs-partners-api
```

### 2. Instale as Dependências

```bash
npm install
```

### 3. Configure o Ambiente

Crie os arquivos de ambiente se não existirem:

```bash
# .env.partner1
DATABASE_URL="mysql://root:root@localhost:3306/partner1"

# .env.partner2  
DATABASE_URL="mysql://root:root@localhost:3306/partner2"
```

### 4. Inicie o Banco de Dados

```bash
# Subir apenas o MySQL
docker-compose up -d db
```

### 5. Execute as Migrações

```bash
# Migração Partner1
npm run migrate:partner1

# Migração Partner2
npm run migrate:partner2
```

### 6. Inicie as Aplicações

#### Desenvolvimento Local

```bash
# Partner1 (porta 3000)
npm run start:dev partner1

# Partner2 (porta 3002) - em outro terminal
npm run start:dev partner2
```

#### Com Docker

```bash
# Subir todos os serviços
docker-compose up -d
```

## 🔗 Endpoints das APIs

### Partner1 API (localhost:3000)

#### Eventos
- `GET /events` - Listar eventos
- `POST /events` - Criar evento
- `GET /events/:id` - Buscar evento por ID
- `PATCH /events/:id` - Atualizar evento
- `DELETE /events/:id` - Excluir evento
- `POST /events/:id/reserve` - Reservar ingresso

#### Spots
- `GET /events/:eventId/spots` - Listar lugares do evento
- `POST /events/:eventId/spots` - Criar lugar
- `GET /events/:eventId/spots/:spotId` - Buscar lugar
- `PATCH /events/:eventId/spots/:spotId` - Atualizar lugar
- `DELETE /events/:eventId/spots/:spotId` - Excluir lugar

### Partner2 API (localhost:3002)

#### Eventos (em português)
- `GET /eventos` - Listar eventos
- `POST /eventos` - Criar evento
- `GET /eventos/:id` - Buscar evento por ID
- `PATCH /eventos/:id` - Atualizar evento
- `DELETE /eventos/:id` - Excluir evento
- `POST /eventos/:id/reservar` - Reservar lugar

#### Lugares
- `GET /eventos/:eventoId/lugares` - Listar lugares do evento
- `POST /eventos/:eventoId/lugares` - Criar lugar
- `GET /eventos/:eventoId/lugares/:lugarId` - Buscar lugar
- `PATCH /eventos/:eventoId/lugares/:lugarId` - Atualizar lugar
- `DELETE /eventos/:eventoId/lugares/:lugarId` - Excluir lugar

## 📊 Modelo de Dados

### Event (Evento)
```typescript
{
  id: string
  name: string
  description: string
  date: DateTime
  price: number
  createdAt: DateTime
  updatedAt: DateTime
}
```

### Spot (Lugar)
```typescript
{
  id: string
  name: string
  eventId: string
  status: 'available' | 'reserved'
  createdAt: DateTime
  updatedAt: DateTime
}
```

### Ticket (Ingresso)
```typescript
{
  id: string
  email: string
  ticketKind: 'full' | 'half'
  spotId: string
  createdAt: DateTime
  updatedAt: DateTime
}
```

## 🧪 Scripts Disponíveis

```bash
# Desenvolvimento
npm run start:dev           # Iniciar em modo desenvolvimento
npm run start:debug         # Iniciar com debug

# Build
npm run build              # Compilar o projeto
npm run start:prod         # Executar versão de produção

# Banco de dados
npm run migrate:partner1   # Migração Partner1
npm run migrate:partner2   # Migração Partner2

# Qualidade de código
npm run lint              # Executar linting
npm run format            # Formatar código
npm run test              # Executar testes
npm run test:cov          # Testes com cobertura
```

## 🐳 Docker

### Serviços Disponíveis

- **app**: Aplicação NestJS
- **db**: Banco MySQL 8.0

### Comandos Docker Úteis

```bash
# Subir todos os serviços
docker-compose up -d

# Subir apenas o banco
docker-compose up -d db

# Ver logs
docker-compose logs -f

# Parar todos os serviços  
docker-compose down

# Acessar o container do banco
docker exec -it nestjs-partners-api-db-1 mysql -u root -proot
```

## 🔧 Configuração de Desenvolvimento

### Variáveis de Ambiente

O projeto utiliza arquivos `.env` específicos para cada partner:

- `.env.partner1` - Configurações do Partner1
- `.env.partner2` - Configurações do Partner2

### Portas Utilizadas

- **3000**: Partner1 API
- **3002**: Partner2 API  
- **3306**: MySQL Database

## 📝 Exemplos de Uso

### Criar um Evento (Partner1)

```bash
curl -X POST http://localhost:3000/events \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Concerto de Rock",
    "description": "Grande show de rock",
    "date": "2025-12-31T20:00:00Z",
    "price": 50.00
  }'
```

### Criar um Evento (Partner2)

```bash
curl -X POST http://localhost:3002/eventos \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Show de Música",
    "descricao": "Apresentação musical especial",
    "data": "2025-12-31T20:00:00Z",
    "preco": 45.00
  }'
```

## 🤝 Contribuindo

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Adiciona MinhaFeature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença [MIT](LICENSE).

## 📞 Suporte

Para dúvidas ou problemas, abra uma [issue](../../issues) no repositório.

---

**Desenvolvido com ❤️ usando NestJS e TypeScript**
