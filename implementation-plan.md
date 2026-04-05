# Implementation Plan

## Phase 1: Project Setup

- Initialize monorepo structure, (`/client`, `/server`). 
- Set up Express server with TypeScript. 
- Set up React app with TypeScript. 
- Set up PostgreSQL database
- Configure ESLint and Prettier for both projects

## Phase 2: Database Schema

- Define Prisma models: User, Session, Ticket
- Add enums for ticket status (open, resolved, closed) and category (general question, technical issue, refund request)
- Add roles to User model (admin, agent)
- Run initial migration
- Seed the database with the default admin user

## Phase 3: Authentication


- Build backend auth endpoints: POST /auth/login, POST /auth/logout, GET /auth/me
- Implement database session creation and validation
- Build auth middleware to protect routes
- Build the login page on the frontend
- Implement auth context and protected routes on the frontend

## Phase 4: Ticket Management

- Build backend CRUD endpoints for tickets (create, list, get by ID, update)
- Support filtering by status and category, and sorting by date on the list endpoint
- Build the ticket list page with filters and sorting controls
- Build the ticket detail page showing full content, status, and category
- Allow agents to update ticket status from the detail page

## Phase 5: User Management (Admin Only)

- Build backend endpoints: create agent, list users, deactivate user
- Build the user management page (admin only)
- Enforce role-based access control on both frontend and backend

## Phase 6: Email Integration

- Set up inbound email webhook (SendGrid or Mailgun) to receive emails and create tickets
- Parse sender, subject, and body from the inbound payload
- Build outbound email sending to reply from the support address
- Connect reply submission on the ticket detail page to outbound email

## Phase 7: AI Features

- Integrate the Claude API into the backend
- Auto-classify tickets by category on creation
- Generate an AI summary for each ticket on creation
- Generate AI-suggested replies on the ticket detail page
- Build the knowledge base (static documents or structured content) used to ground AI responses

## Phase 8: Dashboard

- Build backend endpoint for ticket stats (counts by status and category)
- Build the dashboard page with summary counts and key metrics

## Phase 9: Deployment

- Write Dockerfiles for frontend and backend
- Configure environment variables for production
- Deploy to chosen cloud provider (Railway, Fly.io, AWS, etc.)
- Smoke test all features in the production environment
