# GraphQL Interview Challenge

A GraphQL API built with Apollo Server and TypeScript, featuring in-memory data, a full test suite, and Docker support.

## Setup

```bash
npm install
```

## Running the server

```bash
# Development (with watch mode)
npm run dev

# Production
npm run build && npm start
```

The server starts on `http://localhost:4000`.

## Running tests

```bash
npm test
```

## Docker

```bash
# Build
docker build -t graphql-interview .

# Run
docker run -p 4000:4000 graphql-interview
```

## Available queries

```graphql
# List all users (optional limit)
query {
  listUsers(limit: 1) {
    id
    name
    email
    age
  }
}

# Get a user by ID
query {
  getUser(id: "1") {
    id
    name
    email
    age
  }
}
```
