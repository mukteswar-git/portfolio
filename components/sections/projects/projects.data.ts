import type { StaticImageData } from "next/image";
import ArkRealmPreview from "@/app/assets/images/projects/arkrealm.png";
import ClashLensDashboard from "@/app/assets/images/projects/clashlens-dashboard.png";
import TeamAccessControlApi from "@/app/assets/images/projects/team-access-control-api.png";

export type ProjectLink = {
  label: string;
  href: string;
};

export type ProjectItem = {
  title: string;
  subtitle: string;
  description: string;
  image: StaticImageData;
  features: readonly string[];
  technologies: readonly string[];
  github: string;
  live: string;
  liveLabel?: string;
  secondaryLinks?: readonly ProjectLink[];
};

export const PROJECTS = {
  badge: "Projects",

  title: "Production systems, developer tooling, and full-stack applications.",

  items: [
    {
      title: "ArkRealm",
      subtitle: "Self-Hosted Authentication Ecosystem & CLI",
      description:
        "A production-grade authentication starter suite and npm CLI (npx arkrealm) combining an Express 5 + Redis stateful session API with a Next.js App Router frontend, built for multi-device session security and modular scaffolding.",
      image: ArkRealmPreview,
      features: [
        "Stateful HttpOnly Redis session cookies with multi-device revocation",
        "Argon2id hashing, TOTP 2FA, and Google OAuth 2.0 (PKCE) architecture",
        "Manifest-driven CLI (npx arkrealm) published on npm with OIDC provenance",
        "Live interactive session dashboard and OpenAPI documentation",
      ],
      technologies: [
        "Next.js",
        "TypeScript",
        "Node.js",
        "Express",
        "PostgreSQL",
        "Prisma",
        "Redis",
        "Docker",
      ],
      github: "https://github.com/arkrealm",
      live: "https://arkrealm.mukteswar.me",
      liveLabel: "Explore ArkRealm",
      secondaryLinks: [
        { label: "Live Auth Demo", href: "https://auth.mukteswar.me" },
        { label: "npm CLI", href: "https://www.npmjs.com/package/arkrealm" },
      ],
    },
    {
      title: "ClashLens",
      subtitle: "Clash of Clans Analytics Platform",
      description:
        "A full-stack analytics platform providing clan leaders with real-time player insights, donation tracking, Town Hall distribution, and war analytics powered by a secure proxy over the official Clash of Clans API.",
      image: ClashLensDashboard,
      features: [
        "Live clan and player progression analytics",
        "Town Hall, hero, and league distribution breakdowns",
        "Current war snapshot and donation tracking",
        "98+ Lighthouse performance score with Vercel + Linux VPS deployment",
      ],
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Node.js",
        "Express",
        "Linux",
      ],
      github: "https://github.com/mukteswar-git/clashlens",
      live: "https://clashlens.app",
      liveLabel: "Live Demo",
    },
    {
      title: "Team Access Control API",
      subtitle: "Multi-Tenant Identity & Access Management",
      description:
        "A multi-tenant backend IAM API built with Node.js, TypeScript, Express, PostgreSQL, and Prisma. Enforces organization-scoped role permissions, team memberships, invitations, and audit logging.",
      image: TeamAccessControlApi,
      features: [
        "Multi-tenant organization and workspace membership management",
        "Granular role- and permission-based authorization checks",
        "Organization-scoped audit logging and Redis session backing",
        "Automated integration testing with Jest and Supertest",
      ],
      technologies: [
        "Node.js",
        "TypeScript",
        "Express",
        "PostgreSQL",
        "Prisma",
        "Redis",
        "Docker",
        "Jest",
      ],
      github: "https://github.com/mukteswar-git/team-access-control-api",
      live: "https://team-access-control-api-o2cn.onrender.com/api-docs",
      liveLabel: "API Docs",
    },
  ] satisfies readonly ProjectItem[],

  github: "https://github.com/mukteswar-git",
} as const;
