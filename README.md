# React, Node.js, FastAPI, and MongoDB Learning Workspace

This workspace is organized as a guided learning path from basic concepts to intermediate full-stack patterns.

## What is included

1. [01-react-foundations](01-react-foundations/README.md) - a React task board that covers components, props, reducers, custom hooks, controlled forms, filters, sorting, localStorage, and derived UI state.
2. [02-nodejs-rest-api](02-nodejs-rest-api/README.md) - a Node.js and Express notes API that covers routing, controllers, services, validation, query filtering, pagination, stats endpoints, and error handling.
3. [03-fastapi-crud-api](03-fastapi-crud-api/README.md) - a FastAPI books API that covers Pydantic models, APIRouter, query params, CRUD endpoints, stats endpoints, and idiomatic Python API structure.
4. [04-mongodb-express-api](04-mongodb-express-api/README.md) - an Express and Mongoose products API that covers MongoDB modeling, schema validation, query filtering, pagination, aggregation, and database connection handling.

## How to use this workspace

Start with the React project if you want to build frontend confidence first. Then move to the Node.js REST API, because it teaches HTTP, routing, and backend structure with the smallest moving parts. After that, study the FastAPI project to compare the Python approach. Finish with the MongoDB project to learn how a database-backed backend is organized.

Each project is intentionally commented so you can read the code like a lesson instead of a black box.

## Suggested learning order

1. Start with [01-react-foundations/README.md](01-react-foundations/README.md) and trace how local state, reducer state, and derived state move through the component tree.
2. Move to [02-nodejs-rest-api/README.md](02-nodejs-rest-api/README.md) and follow a request from route to controller to service, then compare list filters and stats calculations.
3. Continue with [03-fastapi-crud-api/README.md](03-fastapi-crud-api/README.md) and compare the Python data models, router layer, and query-based list handling to the Node.js version.
4. Finish with [04-mongodb-express-api/README.md](04-mongodb-express-api/README.md) and inspect how Mongoose schemas, filters, and aggregation endpoints define the shape of stored data.

## Concepts you will learn

### React

- Component composition
- Props and state
- Reducer-driven state
- Custom hooks
- Form handling
- Conditional rendering
- List rendering and keys
- `useState` and `useEffect`
- Local persistence with `localStorage`
- Derived UI state such as filters, counters, completion rates, and overdue tasks

### Node.js

- Express application setup
- Route grouping
- Controller and service separation
- Input validation
- Query filtering and pagination
- Summary or stats endpoints
- REST conventions
- Centralized error handling

### FastAPI

- Path operations
- Request and response models
- `APIRouter` organization
- Query parameter handling
- Validation with Pydantic
- CRUD patterns
- Summary or stats endpoints
- Automatic API docs

### MongoDB

- Schemas and models with Mongoose
- Database connection lifecycle
- Query filtering and pagination
- Aggregation pipelines
- Create, read, update, and delete flows
- Environment-based configuration

## Project documentation

Each project folder also contains its own README with run instructions and a short explanation of the learning goals.
