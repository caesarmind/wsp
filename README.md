# Workspace

An open-source team collaboration and messaging platform. Workspace brings real-time chat, file sharing, integrations, and workflow automation into a single self-hosted solution, giving organizations full control over their communication infrastructure.

## What it does

- **Real-time messaging** — channels, direct messages, group conversations, and threaded replies
- **File sharing** — drag-and-drop uploads with previews, search across shared files
- **Integrations** — incoming/outgoing webhooks, slash commands, bot accounts, and a plugin system
- **Search** — full-text search across messages, files, and channels with filters
- **Authentication** — LDAP/AD, SAML 2.0, OAuth 2.0, MFA, and guest accounts
- **Administration** — system console for managing users, teams, permissions, compliance, and audit logs
- **Notifications** — desktop, email, and mobile push notifications with per-channel controls
- **Internationalization** — localized in 20+ languages

## Architecture

The platform is a monorepo with a Go backend serving a REST API and WebSocket connections, and a React single-page application on the frontend.

```
server/          Go backend — API handlers, business logic, database layer, jobs
webapp/          React frontend — channels UI, system console, component library
e2e-tests/       End-to-end test suites (Playwright, Cypress)
docs/            Product documentation — admin guides, deployment, security
tools/           Development utilities (code generation, testing helpers)
libs/            Vendored Go dependencies
api/             OpenAPI specifications
i18n/            Internationalization string bundles
```

## Tech stack

| Layer       | Technology                                      |
|-------------|--------------------------------------------------|
| Backend     | Go                                               |
| Frontend    | React, TypeScript, Redux                         |
| Database    | PostgreSQL, MySQL                                |
| Search      | Bleve (built-in), Elasticsearch (optional)       |
| Real-time   | WebSockets                                       |
| Storage     | Local disk, S3, MinIO                            |
| Auth        | LDAP, SAML 2.0, OAuth 2.0                       |
| Testing     | Go test, Jest, Playwright, Cypress               |

## Getting started

### Prerequisites

- Go 1.21+
- Node.js 18+ and npm
- PostgreSQL 13+ or MySQL 8+
- Make

### Build and run

```bash
# Backend
cd server
make build
./bin/workspace server

# Frontend
cd webapp
npm install
npm run dev
```

The server runs on port **8065** and the web app dev server on port **9005** by default.

## Documentation

The `docs/` directory contains the full product documentation, including:

- **Admin guides** — installation, configuration, upgrade procedures
- **Deployment** — Docker, Kubernetes, high availability setups
- **Security** — TLS, data encryption, compliance, audit logging
- **Developer setup** — building from source, contributing, running tests

## License

This project is licensed under the [MIT License](LICENSE). You are free to use, modify, and distribute this code for any purpose, including commercial products.
