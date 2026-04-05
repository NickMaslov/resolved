# Helpdesk Project

AI-powered ticket management system. See `project-scope.md` for full feature list and `implementation-plan.md` for the phased build plan.

## Tech Stack

- **Frontend**: React + Vite + TypeScript (`/client`)
- **Backend**: Express + TypeScript, run with Bun (`/server`)
- **Database**: PostgreSQL + Prisma
- **Auth**: Database sessions
- **AI**: Claude API (Anthropic)
- **Email**: SendGrid or Mailgun

## Running the Project

```bash
bun run dev:client   # React app → http://localhost:5173
bun run dev:server   # Express API → http://localhost:3000
```

## Documentation

Always use Context7 MCP to fetch current documentation before writing code that uses a library or framework. Do not rely on training data for API references.

1. Call `resolve-library-id` with the library name and the question
2. Call `query-docs` with the resolved ID and the full question
3. Use the returned docs to write the code
