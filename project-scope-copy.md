# AI-Powered Ticket Management System. 



## Problem

We receive hundreds of support emails daily. Our agents manually read, classify, and respond to each ticket -  which is slow and leads to impersonal canned responses. 

## Solution 

Build a ticket management system that uses AI to automatically classify, respond to, and route support tickets - delivering faster, more personalized responses to students while freeing up agents for complex issues. 

## Features

- Receive support emails and create tickets. 
- Auto-generate human-friendly responses using a knowledge base. 
- Ticket list with filtering and sorting. 
- Ticket Detail View. 
- AI-powered ticket classification 
- AI summaries 
- AI-suggested replies
- User management (admin only). 
- Dashboard to view and manage all tickets. 


***
claude
read @project-scope.md , review it and ask me claryfying questions. Help me     
find gaps or things I haven't thought through.                                    
  ⎿  Read project-scope.md (23 lines)                                             
                                                                                  
⏺ I've read it. The scope is clear at a high level but has several important gaps.
   Here are my clarifying questions:                                              
                                                                                  
  ---                                                                             
  Email Ingestion                                                                 
  - How do emails come in? (webhook from SendGrid/Mailgun, IMAP polling, Gmail    
  API?)                                                                       
  - Do you need to handle attachments (screenshots, documents)?                   
  - Should the system send replies from your support email address, or just draft
  them?                                                                           
                                                                                  
  AI Response Workflow
  - Does the AI auto-send responses, or does an agent review and approve first?   
  This is a critical design decision — fully automated vs. human-in-the-loop.     
  - What is the knowledge base? A set of docs/articles? A spreadsheet? Who        
  maintains it?                                                                   
                                                                                  
  Ticket Lifecycle & Routing
  - What are the ticket statuses? (e.g., open → in progress → resolved → closed)  
  - What does "routing" mean here — assigning to specific agents, teams, or       
  departments?                                                             
  - What triggers routing — classification category, keywords, something else?    
                  
  User Roles                                                                      
  - You mention "admin only" for user management. What other roles exist? (e.g.,
  agent, supervisor?) What can each role do?                                      
                  
  Classification                                                                  
  - What categories are tickets classified into? Do you already have a taxonomy,
  or does AI define it?                                                           
                       
  Notifications & Communication                                                   
  - How are agents notified of new/updated tickets? (email, in-app, Slack?)       
  - Can students/customers check their ticket status, or is this internal-only?
                                                                                  
  Tech Stack                                                                      
  - Any preferences or constraints? (frontend framework, backend language,        
  database, hosting)                                                              
  - Is this greenfield or integrating with existing tools?                        
                  
  Scale & Priority                                                                
  - "Hundreds daily" — closer to 100 or 900? Matters for infrastructure decisions.
  - Do you need SLAs or priority levels (urgent, normal, low)?                    
                                                              
  The most architecturally consequential question is auto-send vs. human approval 
  — everything else flows from that.                 
***

***
❯ Tickets can have a few statuses: open, resolved, and closed.  
                                                                                  
  Tickets can belong to a single category: general question, technical question,  
  refund request.                                                                 
                                                                                  
  This system should be deployed with an admin. The admin can then create         
  additional agents.   
***





********

❯ suggest a tech stack for this project                                           
                                                                                
⏺ Given the project requirements, here's what I'd recommend:                      
                                                                                
  ---                                                                             
  Frontend
  - Next.js (App Router) — handles both UI and API routes in one project, great   
  for dashboards                                                               
  - Tailwind CSS + shadcn/ui — fast to build with, polished out of the box        
   
  Backend                                                                         
  - Next.js API Routes / Route Handlers — keeps the stack simple; no separate
  backend needed at this scale                                                    
  - Prisma — type-safe ORM, pairs well with Next.js
                                                                                  
  Database                                                                        
  - PostgreSQL — solid relational fit for tickets, users, categories, statuses
                                                                                  
  Auth            
  - Clerk — handles admin/agent roles, sessions, and user management with minimal 
  setup; the "admin creates agents" flow maps well to it                          
   
  AI                                                                              
  - Claude API (Anthropic) — for classification, summaries, and suggested replies

  Email
  - Resend — for sending replies from your support address
  - Inbound email via webhook (Resend or SendGrid) — parses incoming emails and   
  POSTs to your API to create tickets                                          
                                                                                  
  Deployment      
  - Vercel — zero-config for Next.js, easy env management                         
                  
  ---                                                                             
  Why this works well here:
  - Single repo, single deploy — less operational overhead                        
  - Prisma + Postgres handles the relational data (tickets → categories, users →
  roles) cleanly                                                                  
  - Clerk removes the need to build auth from scratch, including the              
  admin-seeds-agents flow                                           
  - Claude API covers all three AI features with one integration                  
                                                                
  Want me to update the scope doc with this, or move on to planning the data      
  model?                                                                          
                                                                                  
❯ suggest a tech stack for this project if i want to have separate frontend and   
backend                                                                           
                                                                                  
⏺ Frontend                                                                        
  - React + Vite — lightweight, fast dev experience without Next.js overhead
  - React Router — client-side routing for the dashboard/ticket views             
  - Tailwind CSS + shadcn/ui — consistent, polished UI components    
  - TanStack Query — data fetching, caching, and server state management          
                  
  Backend                                                                         
  - Node.js + Express (or Fastify for better performance) — straightforward REST
  API                                                                             
  - Prisma — type-safe ORM
  - PostgreSQL — relational fit for tickets, users, categories                    
                  
  Auth                                                                            
  - JWT (access + refresh tokens) — stateless, works cleanly across a separate
  frontend/backend                                                                
  - Or Clerk — still works in a split setup, just requires their SDK on both sides
                                                                                  
  AI                                                                              
  - Claude API (Anthropic) — classification, summaries, suggested replies
                                                                                  
  Email           
  - Resend — outbound replies                                                     
  - Inbound webhook (Resend or SendGrid) — POST to your Express API to create
  tickets
                                                                                  
  Deployment
  - Frontend → Vercel or Netlify                                                  
  - Backend → Railway or Render (easy Postgres + Node hosting)

  ---                                                                             
  Tradeoff vs. the monorepo approach:
  - More flexibility — frontend and backend can evolve independently              
  - Slightly more setup — CORS, separate deploys, managing two codebases
  - Better if you anticipate the backend serving multiple clients (e.g., a mobile 
  app later)                                                                     
                                                                                  
  Want me to update the scope doc, or jump into the data model?


  **********

  .md

  # Tech Stack

## Frontend

- React with TypeScript
- Tailwind CSS
- React Router

## Backend

- Node.js with Express and TypeScript
- Database sessions for authentification

## Database

- PostgreSQL

## ORM

- Prisma

## AI
- Claude API (Anthropic) for  ticket classification, summaries, and suggested replies

## Email

- SendGrid or Mailgun for outbound replies and inbound webhooks

## Deployment

- Docker + cloud provider (AWS, Railway, Fly.io, etc.)



***********



❯ create and implementation plan. break the project into small  
tasks and group them into phases.                               

  Read 1 file (ctrl+o to expand)

⏺ Write(implementation-plan.md)
  ⎿  Wrote 66 lines to implementation-plan.md
      1 # Implementation Plan
      2 
      3 ## Phase 1: Project Setup                               
      4 
      5 - Initialize the backend: Node.js + Express + Typ       
        eScript   
      6 - Initialize the frontend: React + Vite + TypeScr
        ipt + Tailwind CSS + React Router
      7 - Set up PostgreSQL database
      8 - Set up Prisma and connect to the database
      9 - Configure ESLint and Prettier for both projects
     … +56 lines (ctrl+o to expand)

⏺ Created implementation-plan.md with 9 phases:

  1. Project Setup — initialize both apps, Prisma, tooling      
  2. Database Schema — models, enums, migrations, admin seed
  3. Authentication — session-based auth, login page, protected 
  routes                                                        
  4. Ticket Management — CRUD, filtering/sorting, status updates
  5. User Management — admin creates/manages agents, RBAC       
  6. Email Integration — inbound webhook to create tickets,
  outbound replies                                              
  7. AI Features — classification, summaries, suggested replies,
   knowledge base                                               
  8. Dashboard — ticket stats and metrics
  9. Deployment — Docker, env config, cloud deploy
                                                                
  The order is intentional — each phase builds on the last, and 
  you get a working (non-AI) ticket system by Phase 5 before    
  layering in email and AI.        


  ******

────────────────────────────────────────────────────────────────
❯ create a full-stack project with express, react, typescript, 
  and bun. use context7 for up-to-date docs.     


  *****


❯ create the project memory file claude.md                      
  add context7 to fetch up-to-date documentation   


  ****



`


❯ set up prisma wit postgress. connect the app  to helpdesk database     




***********


❯ set up better auth with email/password and use database sessions. 




*******


                           
 run server and test the authentification flow     


 *****