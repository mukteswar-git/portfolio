export const SKILLS = {
  badge: "Skills",

  title: "Technologies I use to build modern web applications.",

  categories: [
    {
      title: "Frontend",
      skills: [
        "React",
        "Next.js",
        "TypeScript",
        "JavaScript",
        "Tailwind CSS",
        "HTML5",
        "CSS3",
      ],
    },
    {
      title: "Backend & Languages",
      skills: ["Node.js", "Express", "REST APIs", "Python", "Zod"],
    },
    {
      title: "Database, Cache & ORM",
      skills: ["PostgreSQL", "Redis", "Prisma ORM", "Drizzle ORM"],
    },
    {
      title: "Testing",
      skills: ["Vitest", "Jest", "Supertest"],
    },
    {
      title: "Tools & Platforms",
      skills: [
        "Git",
        "GitHub",
        "Docker",
        "Linux",
        "Vercel",
        "Postman",
        "Figma",
      ],
    },
  ],
} as const;
