# Express API Starter

A production-ready Express.js backend starter with TypeScript, pnpm, Docker, CI/CD, testing, and comprehensive middleware.

## Features

- **TypeScript**: Full type safety with strict mode
- **Express.js**: Fast, minimalist web framework
- **TSX**: Development runtime for TypeScript
- **pnpm**: Fast, disk space efficient package manager
- **Environment Configuration**: dotenv with typed config
- **Logging**: Morgan for request logging
- **Error Handling**: Centralized error middleware
- **API Versioning**: `/api/v1` structure for future compatibility
- **Health Checks**: Kubernetes/Docker ready health endpoint
- **Request Validation**: Zod schema validation
- **Security**: Helmet, CORS, compression middleware
- **Testing**: Vitest with Supertest
- **Linting**: ESLint with TypeScript support
- **Formatting**: Prettier
- **Git Hooks**: Husky with lint-staged
- **Docker**: Multi-stage Dockerfile
- **CI/CD**: GitHub Actions workflow

## Project Structure

```
express-api-starter
│
├── src
│   ├── app.ts                 # Express app configuration
│   ├── server.ts              # Server bootstrap
│   ├── config
│   │   ├── env.ts            # Environment variables
│   │   └── constants.ts      # Application constants
│   ├── routes
│   │   ├── index.ts          # Route aggregator
│   │   └── health.route.ts   # Health check routes
│   ├── controllers
│   │   └── health.controller.ts
│   ├── middleware
│   │   ├── error.middleware.ts
│   │   ├── notFound.middleware.ts
│   │   └── requestLogger.middleware.ts
│   ├── validators
│   │   ├── validation.middleware.ts
│   │   └── index.ts
│   ├── services
│   ├── utils
│   ├── types
│   └── tests
│       └── health.test.ts
│
├── .env
├── .env.example
├── .gitignore
├── tsconfig.json
├── package.json
├── Dockerfile
├── docker-compose.yml
├── README.md
└── .github
    └── workflows
        └── ci.yml
```

## Setup

### Prerequisites

- Node.js 20+
- pnpm 9+

### Installation

```bash
# Install dependencies
pnpm install

# Copy environment file
cp .env.example .env

# Start development server
pnpm dev
```

The API will be available at `http://localhost:3000`

## Scripts

```bash
# Development
pnpm dev          # Start development server with tsx watch

# Production
pnpm build        # Compile TypeScript to dist/
pnpm start        # Run compiled server

# Testing
pnpm test         # Run Vitest tests

# Code Quality
pnpm lint         # Run ESLint
pnpm format       # Format code with Prettier
```

## API

### Health Check

```http
GET /api/v1/health
```

**Response:**

```json
{
  "status": "ok",
  "uptime": 120,
  "timestamp": "2026-01-01T00:00:00.000Z"
}
```

## Docker

### Build

```bash
docker build -t express-api .
```

### Run

```bash
docker run -p 3000:3000 express-api
```

### Docker Compose

```bash
docker-compose up
```

## Testing

Run tests with Vitest:

```bash
pnpm test
```

Tests are located in `src/tests/` and use Supertest for API testing.

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| NODE_ENV | development | Environment mode |
| PORT | 3000 | Server port |

## Future Enhancements

### Phase 2
- PostgreSQL integration
- Prisma ORM
- Redis caching
- Authentication (JWT)
- OpenAPI / Swagger documentation
- Background jobs with queue workers
- Metrics with Prometheus
- OpenTelemetry tracing

### Phase 3
- Multi-tenant architecture
- Role-Based Access Control (RBAC)
- Event-driven services
- Microservices support

## License

ISC
