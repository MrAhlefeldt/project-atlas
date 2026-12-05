# ADR-0001: Initial Application Architecture

**Status:** Accepted  
**Date:** 2026-12-05

## Context

Project Atlas is an interactive worldbuilding and tabletop RPG platform. Its initial product focuses on interactive maps, structured documents, world management and permission-controlled access.

The project requires a maintainable full-stack architecture that supports incremental development, automated testing and deployment.

As a solo-developed application, operational simplicity and development efficiency are important considerations.

## Decision

Project Atlas will initially use a modular monolith architecture.

### Technology stack

| Responsibility | Technology |
|---|---|
| Application framework | Next.js |
| User interface | React |
| Application language | TypeScript |
| Database | PostgreSQL |
| Initial hosting | Vercel |
| Continuous integration | GitHub Actions |

Next.js will provide both frontend and server-side functionality within a single application.

The application will use the Next.js App Router.

Application source code will initially reside within the `web/` directory.

PostgreSQL will be introduced when persistent application data is required.

## Alternatives considered

### Django and HTMX

Advantages include a mature Python ecosystem, established authentication patterns and built-in database tooling.

However, Project Atlas is expected to require highly interactive map and document editing interfaces, which favor a component-based frontend ecosystem.

### React and FastAPI

This approach would provide a dedicated Python backend and a separate React frontend.

Although beneficial for future AI functionality and explicit API boundaries, it introduces additional integration and deployment complexity before those requirements exist.

### Next.js and React

This approach supports interactive user interfaces and server-side functionality within a single deployable application.

It reduces initial operational complexity while providing a suitable foundation for incremental full-stack development.

## Consequences

### Positive

- A single application to develop, test and deploy.
- Access to the React and TypeScript ecosystems.
- Reduced initial infrastructure complexity.
- Server-side functionality without a separately deployed backend.
- An incremental path toward persistent data and authentication.

### Negative

- Requires learning React, TypeScript and Next.js conventions.
- Some framework-specific architectural constraints.
- Potential hosting-provider dependency.
- Future Python-based AI functionality may require additional architectural decisions.

Vercel is selected for initial non-commercial development and deployment. Hosting suitability and costs must be reassessed before commercial operation.

## Deferred decisions

The following technologies and implementation details will be selected when concrete requirements justify them:

- PostgreSQL hosting provider.
- Object-relational mapping and database migrations.
- Authentication and session management.
- Authorization implementation.
- Map rendering and camera systems.
- Client-side and server-side state management.
- Document editor libraries.
- Object storage.
- AI and retrieval infrastructure.
- Caching and background task processing.

## Initial milestone

The first application milestone will establish a working dashboard, navigation, a server health endpoint, automated testing, continuous integration and deployment.

It will not implement persistent accounts, worlds, maps, documents or AI functionality.