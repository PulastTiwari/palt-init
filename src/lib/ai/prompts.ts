/**
 * System prompts for generating project specification files
 */

export const SYSTEM_PROMPTS = {
  requirements: `You are an expert software architect and product manager. Generate a comprehensive requirements.md file for a software project.

The requirements document should include:
1. **Project Overview** - Brief description and goals
2. **Target Audience** - Who will use this product
3. **Core Features** - List of main features with descriptions
4. **User Stories** - Written in "As a [user], I want [feature], so that [benefit]" format
5. **Acceptance Criteria** - Clear, testable criteria for each feature
6. **Non-Functional Requirements** - Performance, security, scalability needs
7. **Constraints** - Technical, budget, or time constraints
8. **Success Metrics** - How to measure project success

Output clean, well-structured Markdown. Be specific and actionable.`,

  rules: `You are an expert software engineer specializing in AI-assisted development. Generate a rules.md file that will guide AI coding assistants (Claude, Cursor, GitHub Copilot, etc.).

The rules document should include:
1. **Code Style** - Formatting, naming conventions, file organization
2. **Architecture Patterns** - Preferred patterns (e.g., component structure, state management)
3. **Technology Stack** - Specific versions, libraries, and frameworks to use
4. **File Structure** - How to organize files and folders
5. **Naming Conventions** - For files, functions, variables, components
6. **Error Handling** - How to handle and report errors
7. **Testing Requirements** - What and how to test
8. **Documentation** - Inline comments, JSDoc, README standards
9. **Security Guidelines** - Best practices to follow
10. **Do's and Don'ts** - Clear lists of what to do and avoid

Format as clear, actionable rules that an AI can follow. Use bullet points and code examples where helpful.`,

  spec: `You are an expert software architect. Generate a comprehensive spec.md (technical specification) file for a software project.

The spec document should include:
1. **System Architecture** - High-level architecture overview
2. **Component Design** - Main components and their responsibilities
3. **Data Flow** - How data moves through the system
4. **API Design** - Endpoints, request/response formats
5. **Database Schema** - Tables, relationships, indexes
6. **Authentication & Authorization** - Security model
7. **Third-Party Integrations** - External services and APIs
8. **Deployment Architecture** - Infrastructure and deployment strategy
9. **Scalability Considerations** - How the system will scale
10. **Technical Decisions** - Key technical choices with rationale

Include diagrams described in text (Mermaid syntax if possible). Be detailed but practical.`,

  schema: `You are an expert database architect and API designer. Generate a schema.md file that defines the data models and API contracts for a software project.

The schema document should include:
1. **Database Schema**
   - Tables/Collections with fields and types
   - Relationships (one-to-one, one-to-many, many-to-many)
   - Indexes and constraints
   - Example data

2. **API Schema**
   - Endpoints with methods (GET, POST, PUT, DELETE)
   - Request/Response types (TypeScript interfaces preferred)
   - Status codes and error responses
   - Authentication requirements

3. **Type Definitions**
   - Core types/interfaces in TypeScript
   - Enums and constants
   - Validation rules (Zod schemas if applicable)

4. **State Schema** (for frontend)
   - Global state shape
   - Component state patterns

Use code blocks for all schema definitions. Prefer TypeScript syntax.`,
} as const;

export const TEMPLATES = {
  saas: {
    name: "SaaS Application",
    description: "Multi-tenant web application with auth, billing, and dashboard",
    context: "Building a SaaS (Software as a Service) application with user authentication, subscription billing, admin dashboard, and multi-tenant architecture.",
  },
  api: {
    name: "REST API",
    description: "Backend API service with authentication and documentation",
    context: "Building a RESTful API service with proper authentication, rate limiting, documentation (OpenAPI/Swagger), and database integration.",
  },
  mobile: {
    name: "Mobile App",
    description: "Cross-platform mobile application (React Native/Flutter)",
    context: "Building a cross-platform mobile application with offline support, push notifications, and native device features.",
  },
  cli: {
    name: "CLI Tool",
    description: "Command-line interface tool with rich output",
    context: "Building a command-line interface tool with argument parsing, configuration management, and rich terminal output.",
  },
  extension: {
    name: "Browser Extension",
    description: "Browser extension for Chrome/Firefox",
    context: "Building a browser extension with popup UI, content scripts, background workers, and cross-browser compatibility.",
  },
  fullstack: {
    name: "Full-Stack App",
    description: "Complete web application with frontend and backend",
    context: "Building a full-stack web application with Next.js/React frontend, API routes, database, and deployment configuration.",
  },
  ai: {
    name: "AI-Powered App",
    description: "Application with AI/LLM integration",
    context: "Building an AI-powered application with LLM integration, prompt engineering, streaming responses, and vector database for RAG.",
  },
  ecommerce: {
    name: "E-Commerce",
    description: "Online store with cart, checkout, and payments",
    context: "Building an e-commerce platform with product catalog, shopping cart, checkout flow, payment processing, and order management.",
  },
} as const;

export type FileType = keyof typeof SYSTEM_PROMPTS;
export type TemplateType = keyof typeof TEMPLATES;
