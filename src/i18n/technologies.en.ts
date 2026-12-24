import type { TechnologyIconName } from "../types";
import type { Locale } from "./config";
import { technologyDescriptions } from "../data/technologies";

export const technologyDescriptionsEn: Record<TechnologyIconName, string> = {
  css: "Defines the visual presentation and layout of web pages.",
  django: "Python framework for building secure, maintainable web applications.",
  drizzle: "TypeScript ORM for working with SQL databases through typed queries.",
  html5: "Markup language that structures content on the web.",
  javascript: "Programming language for building interactive web experiences and applications.",
  mysql: "Relational database system for storing and querying structured data.",
  nestjs: "Node.js framework for building modular, scalable server-side applications.",
  nextjs: "React framework for full-stack web applications and server-side rendering.",
  postgresql: "Reliable, extensible open-source relational database.",
  prisma: "Typed database toolkit with an auto-generated TypeScript client.",
  python: "Versatile programming language focused on code readability.",
  react: "Library for building user interfaces with reusable components.",
  shadcn: "Accessible, composable UI components designed for customization.",
  tailwind: "Utility-first CSS framework for rapidly building custom interfaces.",
  "tanstack-query": "Library for fetching, caching, and synchronizing server state.",
  "tanstack-router": "Type-safe router for JavaScript and full-stack React applications.",
  "better-auth": "Comprehensive, type-safe authentication library for TypeScript.",
  bun: "JavaScript runtime and toolkit focused on speed and developer experience.",
  clerk: "Authentication and user-management platform with prebuilt UI components.",
  convex: "Backend-as-a-service with a reactive database and serverless functions.",
  sqlite: "Lightweight, embedded SQL database engine.",
  vite: "Build tool and dev server for modern web applications.",
  elysia: "Fast, end-to-end type-safe web framework for Bun.",
  typescript: "Statically typed JavaScript for safer, more maintainable code.",
  zod: "Schema validation library for TypeScript with static type inference.",
};

export function getTechnologyDescriptions(
  locale: Locale,
): Record<TechnologyIconName, string> {
  return locale === "en" ? technologyDescriptionsEn : technologyDescriptions;
}
