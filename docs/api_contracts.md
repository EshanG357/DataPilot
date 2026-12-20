
# DataPilot API Contracts

## 1. General Information

Base URL (development):

http://127.0.0.1:8000

API prefix:

/api/v1

Communication format: JSON

## 2. Health API

### GET /api/v1/health

Purpose:
Check whether the backend application is running.

Successful response: 200 OK

```json
{
  "status": "healthy",
  "application": "DataPilot API",
  "version": "0.1.0"
}
```

## 3. Root API

### GET /

Purpose:
Return basic backend information.

Successful response: 200 OK

```json
{
  "message": "Welcome to DataPilot API",
  "docs": "/docs"
}
```

## 4. API Documentation

Interactive documentation:

/docs

OpenAPI specification:

/openapi.json

## 5. API Conventions

- REST-style HTTP endpoints.
- JSON request and response bodies.
- Appropriate HTTP status codes.
- Consistent error response structures.
- Versioned API routes under /api/v1.

## 6. Planned API Modules

The following are planned and not yet implemented:

- Dataset upload and management
- Data profiling and exploration
- Data cleaning
- Machine learning
- Model evaluation
- Explainability
- Report generation

Endpoint definitions for these modules will be
added before their implementation.
