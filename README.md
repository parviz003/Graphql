# GraphQL API Sandbox

A small **code-first GraphQL API** built with NestJS, Apollo Server, and Prisma.

This repository is an experimental backend project focused on modeling GraphQL queries and mutations for users, posts, and comments. It is a supporting project in the portfolio, rather than the main product showcase.

## Features

- Code-first GraphQL schema generation with NestJS.
- Apollo Server integration.
- CRUD queries and mutations for:
  - Users
  - Posts
  - Comments
- Prisma data access with PostgreSQL.
- Modular NestJS structure with separate feature modules.

## Technology stack

- Node.js and TypeScript
- NestJS 11
- GraphQL
- Apollo Server
- Prisma ORM
- PostgreSQL
- Jest

## Project structure

```text
src/
├── comments/    # Comment resolver, service, DTOs, and entities
├── db/          # Prisma module and service
├── posts/       # Post resolver, service, DTOs, and entities
├── users/       # User resolver, service, DTOs, and entities
├── app.module.ts
└── main.ts
```

## Getting started

### Requirements

- Node.js
- pnpm
- PostgreSQL

### Install dependencies

```bash
pnpm install
```

Configure a PostgreSQL connection through `DATABASE_URL` in the local environment, then generate the Prisma client using the repository's Prisma configuration:

```bash
pnpm exec prisma generate
```

### Run the API

```bash
pnpm start:dev
```

The application listens on port `3000` by default. The GraphQL endpoint and interactive GraphiQL interface are available at:

```text
http://localhost:3000/graphql
```

## Example query

```graphql
query {
  posts {
    id
    title
    description
  }
}
```

## Available scripts

| Command | Description |
| --- | --- |
| `pnpm start:dev` | Run in watch mode |
| `pnpm build` | Build the application |
| `pnpm start:prod` | Run the production build |
| `pnpm test` | Run unit tests |
| `pnpm test:e2e` | Run end-to-end tests |
| `pnpm test:cov` | Run tests with coverage |

---

Maintained by [Parviz Xolikov](https://github.com/parviz003).
