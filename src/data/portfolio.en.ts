import type { PortfolioData, Technology } from "../types";
import type { Locale } from "../i18n/config";
import { portfolioData } from "./portfolio";
import memsystemsNotebook from "../assets/projects/memsystems-notebook.webp";
import memsystemsMindmap from "../assets/projects/memsystems-mindmap.webp";
import memsystemsLibrary from "../assets/projects/memsystems-library.webp";
import memsystemsFlashcards from "../assets/projects/memsystems-flashcards.webp";
import memsystemsQuiz from "../assets/projects/memsystems-quiz.webp";
import tasklaneBoard from "../assets/projects/tasklane-board.webp";
import tasklaneCardDetail from "../assets/projects/tasklane-card-detail.webp";
import tasklaneDashboard from "../assets/projects/tasklane-dashboard.webp";
import tasklaneDark from "../assets/projects/tasklane-dark.webp";
import tasklanePreview from "../assets/projects/tasklane-preview.webp";
import nimboCatalog from "../assets/projects/nimbo-catalog.webp";
import nimboDetail from "../assets/projects/nimbo-detail.webp";
import nimboHome from "../assets/projects/nimbo-home.webp";
import nimboDark from "../assets/projects/nimbo-dark.webp";
import nimboCart from "../assets/projects/nimbo-cart.webp";

const memsystemsIcons = [
  { name: "React", icon: "react" },
  { name: "Vite", icon: "vite" },
  { name: "TanStack Router", icon: "tanstack-router" },
  { name: "NestJS", icon: "nestjs" },
  { name: "PostgreSQL", icon: "postgresql" },
  { name: "Drizzle", icon: "drizzle" },
  { name: "TypeScript", icon: "typescript" },
] satisfies Technology[];

const tasklaneIcons = [
  { name: "TanStack Start", icon: "tanstack-router" },
  { name: "React", icon: "react" },
  { name: "Tailwind", icon: "tailwind" },
  { name: "Bun", icon: "bun" },
  { name: "Elysia", icon: "elysia" },
  { name: "Better Auth", icon: "better-auth" },
  { name: "SQLite", icon: "sqlite" },
  { name: "Drizzle", icon: "drizzle" },
  { name: "TypeScript", icon: "typescript" },
] satisfies Technology[];

const nimboIcons = [
  { name: "TanStack Start", icon: "tanstack-router" },
  { name: "React", icon: "react" },
  { name: "Tailwind", icon: "tailwind" },
  { name: "shadcn", icon: "shadcn" },
  { name: "PostgreSQL", icon: "postgresql" },
  { name: "Drizzle", icon: "drizzle" },
  { name: "Zod", icon: "zod" },
  { name: "TypeScript", icon: "typescript" },
] satisfies Technology[];

const radIcons = [
  { name: "Next.js", icon: "nextjs" },
  { name: "Prisma", icon: "prisma" },
  { name: "MariaDB", icon: "mysql" },
  { name: "Better Auth", icon: "better-auth" },
  { name: "Tailwind", icon: "tailwind" },
  { name: "shadcn", icon: "shadcn" },
  { name: "Zod", icon: "zod" },
  { name: "TypeScript", icon: "typescript" },
] satisfies Technology[];

const memsystemsMarkdownEn = `## From Scattered Material to Connected Knowledge

Studying with notes, documents, and web pages usually means switching between tools and piecing together context for each topic. Memsystems brings that workflow into a single workspace: it lets you organize sources, ask questions about their content, and turn them into study materials, with direct access to the passages backing every answer.

## An End-to-End Study Workflow

- **Gather information:** workspaces for organizing text, files, and web content by topic inside a folder-based library.
- **Query with context:** notebook-scoped chat with streaming responses and interactive citations so you can verify the original material.
- **Prepare for review:** generation of quizzes, flashcards, learning paths, mind maps, presentations, and audio summaries. Presentations can be exported to PowerPoint.

## Engineering Decisions

The solution pairs a React, Vite, and TanStack Router frontend with a NestJS API in a TypeScript monorepo. Separating the interface, source processing, and persistence layers lets each stage of the workflow evolve independently.

**Information retrieval with RAG.** Search combines semantic and full-text retrieval on PostgreSQL with pgvector to select the most relevant passages for the model. Citations link each answer back to its source excerpts so users can verify facts instead of relying solely on generated text.

**Purpose-built integrations.** Vercel AI Gateway provides access to chat models; Voyage AI powers embeddings and retrieval; Firecrawl handles web ingestion and extraction for supported documents. TXT and Markdown files are processed locally.

**Persistence and local environment.** Drizzle manages the database schema and migrations. Docker Compose orchestrates the frontend, API, and PostgreSQL with migrations, seed data, and hot reload for a streamlined local setup.

## Current Scope

A project in active development, designed for single-user local usage. AI features and parts of source ingestion require configuring credentials for the corresponding services.`;

const tasklaneMarkdownEn = `## Project Context

Tasklane is a visual work-management web app built for high-performing teams. Its core goal is to deliver smooth, instant collaboration: any change made by a teammate is immediately reflected across every connected user's screen with no page refresh required.

The app is structured around boards, lists, and cards, following a strict ubiquitous language to keep the codebase, database, and user interface aligned.

### Core Features

1. **Identity & Sessions**: Secure sign-up and sign-in with Better Auth, handling persistent sessions and access control.
2. **Dashboard**: Overview of user boards with quick creation and guided onboarding for new projects.
3. **Boards, Lists, and Cards**: Full CRUD with drag-and-drop reordering, dynamic movement across lists, and inline editing.
4. **Card Details**: Rich Markdown descriptions, discipline labels, due dates, member assignments, and comments.
5. **Real-Time Collaboration**: Instant event syncing and active member presence on the board over WebSockets.

## Tech Stack

- **Frontend**: TanStack Start (React 19) with server-side rendering (SSR) and end-to-end typed routing.
- **Design**: Tailwind CSS and accessible components built on shadcn/ui.
- **Backend**: High-performance API with Bun and Elysia, optimized for low latency.
- **Database & ORM**: SQLite with Drizzle ORM for typed queries, declarative migrations, and fast I/O.
- **Authentication**: Better Auth for modern authentication, secure session management, and direct control over persistence.
- **Real-Time**: Bidirectional syncing powered by native Bun and Elysia WebSockets.

## Architecture Decisions

Development prioritizes simplicity, speed, and full control over the stack:

1. **High-Performance Runtime & Server**: Bun and Elysia deliver near-instant startup, minimal memory footprint, and native support for high-concurrency WebSockets.
2. **Lightweight, Typed Persistence**: SQLite and Drizzle ORM ensure zero network latency on local queries, strict TypeScript types inferred from the schema, and predictable migrations.
3. **Self-Hosted Authentication**: Better Auth removes external SaaS auth dependencies while keeping user and session data directly in the database.
4. **Typed Routing & SSR**: TanStack Start unifies server data loading with client interactivity for instant transitions without sacrificing SEO or initial load performance.`;

const radMarkdownEn = `## Project Context

Management system for the Clinical Teaching Relationship (RAD) unit at Hospital Regional de Rancagua. Built to centralize and streamline tracking of students, clinical rotations, departments, and partner universities, replacing a manual Excel-based workflow.

### Core Features

1. **Training Institutions & Programs**: Registration and management of academic agreements.
2. **Training Capacity**: Quota management by clinical service, shift, and academic level.
3. **Student Management**: Bulk roster imports and individual tracking.
4. **Adverse Events**: Secure incident logging with protected evidence uploads.
5. **Document Repository**: Centralized library for regulations and guidelines.

## Tech Stack

- **Frontend & Backend**: Next.js 16 (App Router, Server Components).
- **Database**: MariaDB with Prisma ORM.
- **Authentication**: Better-Auth.
- **Styling**: Tailwind CSS and shadcn/ui.
- **Validation**: Zod.

## Security & Storage

Sensitive files are stored in the \`.storage/\` directory outside the public folder. Access is controlled via encrypted tokens and session validation to safeguard clinical data privacy.

## Deployment

The repository includes utilities under \`/scripts\`, such as an Excel generator for bulk-import testing and an automated deployment script.`;

const nimboMarkdownEn = `## Project Context

Nimbo is a Chilean comic and manga web store designed to offer a fast, smooth, friction-free shopping experience. It addresses the slow performance and visual clutter common in traditional editorial catalogs through a clean editorial design and modern server-rendered architecture.

The platform unifies a reactive catalog, dynamic filtering, persistent cart management, and structured checkout with end-to-end shared types.

### Core Features

1. **Faceted Catalog**: Real-time browsing and search across 40+ titles with combined filters for publisher (Norma, Panini, Ivrea, DC), genre, format, and price range.
2. **Rich Product Details**: Product pages with real-time stock tracking, quantity selector, complete publishing metadata, and contextual genre-based recommendations.
3. **Reactive, Persistent Cart**: Global state managed with Zustand and local storage persistence to keep orders intact across sessions.
4. **Automated Asset Pipeline**: Decoupled storage with object-bucket-compatible keys and automated generation of responsive AVIF and WebP variants.

## Tech Stack

- **Frontend**: TanStack Start (React 19) with SSR, file-based routing, and Nitro-optimized rendering.
- **API & Typing**: tRPC with React Query for end-to-end typed communication without duplicating interfaces.
- **Database & ORM**: Local PostgreSQL managed with Drizzle ORM, declarative migrations, and typed SQL queries.
- **State Management**: Zustand with persistence middleware for the shopping cart.
- **Design & Styling**: Tailwind CSS v4, accessible shadcn/ui components, and paired typography (Space Grotesk and Oxanium).
- **Validation**: Zod for data schemas on both client and server.

## Architecture Decisions

1. **Unified Typing with tRPC**: Ensures any change to the database schema or server procedures immediately surfaces on the client, catching errors at compile time.
2. **Decoupled Cover Pipeline**: Catalog images are managed through abstract object-storage keys, producing optimized resolution and format variants to minimize bandwidth usage.
3. **Hybrid Server-Client State**: Catalog loading leverages SSR for fast initial renders, while the cart stays reactive on the client with instant local persistence.`;

export const portfolioDataEn: PortfolioData = {
  hero: {
    greeting: "Hi, I'm",
    name: "Johan Carrasco",
    location: "Rancagua, Chile",
    description:
      "Software Engineer focused on building scalable, reliable end-to-end web applications. Experienced in shipping projects to production, with a strong emphasis on quality, maintainability, and user experience.",
  },
  experience: [
    {
      title: "Software Engineering Intern",
      company: "Hospital Dr. Franco Ravera Zunino",
      start: "January 2026",
      end: "March 2026",
      bullets: [
        "Participated in designing and developing a production web application for the Clinical Teaching Relationship (RAD) department, replacing a manual Excel-based workflow with a centralized system with role-based access control.",
        "Contributed to the project from its early stages through production deployment as part of a five-person team.",
        "Designed the data architecture and built the core modules of the system.",
        "Implemented authentication, role-based authorization, and end-to-end data validation.",
        "Collaborated with hospital staff to turn operational processes into software solutions.",
      ],
    },
  ],
  projects: [
    {
      slug: "memsystems",
      title: "Memsystems",
      subtitle:
        "From your sources to cited answers and AI-powered study materials.",
      description:
        "Study application that connects documents, cited Q&A, and AI review materials. Combines React, NestJS, and PostgreSQL with pgvector to retrieve information from your sources and ground every answer in context.",
      detailsMarkdown: memsystemsMarkdownEn,
      year: "2026",
      role: "Full Stack Development",
      githubUrl: "https://github.com/johandev21/Memsystems-AI",
      icons: [...memsystemsIcons],
      sections: [
        {
          title: "From Sources to Review",
          content:
            "A workflow that gathers documents and web content, lets you query them with citations to the original passages, and transforms them into AI study materials.",
        },
      ],
      media: [
        {
          type: "image",
          title: "Workspace and contextual RAG chat",
          caption: "Source querying with streaming responses and live citations.",
          src: memsystemsNotebook.src,
          image: memsystemsNotebook,
        },
        {
          type: "image",
          title: "Interactive mind map generation",
          caption: "Visual breakdown of key concepts extracted with AI.",
          src: memsystemsMindmap.src,
        },
        {
          type: "image",
          title: "Notebook library organized in folders",
          caption:
            "Covers generated from each notebook's banners and attached sources.",
          src: memsystemsLibrary.src,
        },
        {
          type: "image",
          title: "Flashcard review sessions",
          caption:
            "Active study session with prompts, solutions, and navigation across notebook-generated cards.",
          src: memsystemsFlashcards.src,
        },
        {
          type: "image",
          title: "AI-generated practice quizzes",
          caption:
            "Multiple-choice questions with progress tracking grounded in source content.",
          src: memsystemsQuiz.src,
        },
      ],
    },
    {
      slug: "tasklane",
      title: "Tasklane",
      subtitle: "Visual project management and real-time collaboration.",
      description:
        "Visual work-management web app with boards, lists, and cards featuring instant collaboration and real-time presence.",
      detailsMarkdown: tasklaneMarkdownEn,
      year: "2026",
      role: "Full Stack Development",
      githubUrl: "https://github.com/johandev21/Tasklane",
      icons: [...tasklaneIcons],
      sections: [
        {
          title: "Instant Collaboration",
          content:
            "Every change made by a teammate is immediately reflected on every connected user's screen with no page refresh required.",
        },
      ],
      media: [
        {
          type: "image",
          title: "Real-time collaborative Kanban board",
          caption:
            "Task management, discipline labels, and live member presence.",
          src: tasklaneBoard.src,
          image: tasklaneBoard,
        },
        {
          type: "image",
          title: "Card details with Markdown descriptions",
          caption: "Assignees, labels, descriptions, and comments in one view.",
          src: tasklaneCardDetail.src,
        },
        {
          type: "image",
          title: "Boards overview and telemetry dashboard",
          caption:
            "Summary of boards, active cards, lists, and members per board.",
          src: tasklaneDashboard.src,
        },
        {
          type: "image",
          title: "Board in dark mode",
          caption:
            "Dark theme preserving the same visual hierarchy and card states.",
          src: tasklaneDark.src,
        },
        {
          type: "image",
          title: "Product overview and architecture",
          caption: "Landing page with interactive board preview.",
          src: tasklanePreview.src,
          image: tasklanePreview,
        },
      ],
    },
    {
      slug: "nimbo",
      title: "Nimbo",
      subtitle: "Chilean comic and manga store with a reactive catalog.",
      description:
        "E-commerce platform built with TanStack Start, React 19, tRPC, PostgreSQL, and Drizzle ORM, featuring faceted search, a persistent cart, and a responsive image pipeline.",
      detailsMarkdown: nimboMarkdownEn,
      year: "2026",
      role: "Full Stack Development",
      githubUrl: "https://github.com/johandev21/nimbo",
      icons: [...nimboIcons],
      sections: [
        {
          title: "Editorial & E-Commerce Experience",
          content:
            "Real-time catalog, faceted filters, persistent Zustand cart, and an automated AVIF and WebP image pipeline.",
        },
      ],
      media: [
        {
          type: "image",
          title: "Interactive catalog and faceted search",
          caption:
            "Instant filtering by publisher, genre, and format.",
          src: nimboCatalog.src,
          image: nimboCatalog,
        },
        {
          type: "image",
          title: "Product detail page and purchase controls",
          caption:
            "Live stock checks, quantity selector, and contextual recommendations.",
          src: nimboDetail.src,
        },
        {
          type: "image",
          title: "Homepage and featured editorial picks",
          caption:
            "Direct access to the catalog and highlighted titles with optimized covers.",
          src: nimboHome.src,
          image: nimboHome,
        },
        {
          type: "image",
          title: "Catalog in dark mode",
          caption:
            "Faceted filters and product grid tuned for dark-theme contrast.",
          src: nimboDark.src,
        },
        {
          type: "image",
          title: "Cart with subtotal and quantity controls",
          caption:
            "Selected items, quantities, and order summary before checkout.",
          src: nimboCart.src,
        },
      ],
    },
    {
      slug: "gestor-rad",
      title: "Gestor RAD",
      subtitle: "Centralized management for clinical teaching relationships.",
      description:
        "Management system for the Clinical Teaching Relationship (RAD) unit at Hospital Regional de Rancagua, centralizing student tracking, rotations, clinical services, and partner universities.",
      detailsMarkdown: radMarkdownEn,
      year: "2026",
      role: "Full Stack Development",
      icons: [...radIcons],
      sections: [
        {
          title: "Rotation Management",
          content:
            "Partner university records, training capacity, student rosters, adverse event logs, and a centralized document repository.",
        },
      ],
      media: [],
    },
  ],
  techCategories: [
    {
      label: "Languages",
      technologies: [
        { name: "TypeScript", icon: "typescript" },
        { name: "JavaScript", icon: "javascript" },
        { name: "Python", icon: "python" },
      ],
    },
    {
      label: "Frontend",
      technologies: [
        { name: "React", icon: "react" },
        { name: "Next.js", icon: "nextjs" },
        { name: "Tailwind CSS", icon: "tailwind" },
        { name: "HTML5", icon: "html5" },
        { name: "CSS", icon: "css" },
      ],
    },
    {
      label: "Backend & Data",
      technologies: [
        { name: "NestJS", icon: "nestjs" },
        { name: "Django", icon: "django" },
        { name: "PostgreSQL", icon: "postgresql" },
        { name: "MySQL", icon: "mysql" },
        { name: "Prisma", icon: "prisma" },
      ],
    },
  ],
  contact: {
    social: [
      { icon: "linkedin", href: "https://www.linkedin.com/in/johandev21/" },
      { icon: "github", href: "https://github.com/johandev21" },
    ],
    buttons: [
      { icon: "mail", label: "Email" },
      { icon: "file-user", label: "CV" },
    ],
    email: "johandev21@gmail.com",
    placeholder:
      "A role, a project, an idea, or just a quick hello. Tell me what you have in mind.",
    helperText: "All messages go straight to my inbox",
  },
};

export function getPortfolioData(locale: Locale): PortfolioData {
  return locale === "en" ? portfolioDataEn : portfolioData;
}
