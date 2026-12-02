export const CREDENTIALS = {
  badge: "Education & Certifications",

  title: "Academic foundation and verified engineering credentials.",

  education: {
    degree: "B.Tech in Computer Science & Engineering",
    institution: "Gandhi Institute for Technology, Bhubaneswar",
    duration: "Nov 2021 – May 2025",
    score: "CGPA: 8.12 / 10",
    coursework: [
      "Data Structures & Algorithms",
      "Operating Systems",
      "Database Management Systems",
      "Computer Networks",
      "Object-Oriented Programming",
    ],
  },

  certifications: [
    {
      title: "Full Stack Open: Relational Databases (1 ECTS)",
      issuer: "University of Helsinki",
      date: "Sep 2026",
      description:
        "Graded university coursework covering PostgreSQL schema design, migrations, and relational query optimization.",
      verifyUrl:
        "https://courses.mooc.fi/certificates/validate/2t46taphix3d2fn",
    },
    {
      title: "Full Stack Open: Next.js (1 ECTS)",
      issuer: "University of Helsinki",
      date: "Sep 2026",
      description:
        "Graded university coursework focused on Next.js App Router, server/client rendering boundaries, and full-stack TypeScript patterns.",
      verifyUrl:
        "https://courses.mooc.fi/certificates/validate/bnwbaq6hbzf8f2y",
    },
    {
      title: "Backend System Design & PostgreSQL",
      issuer: "Frontend Masters",
      date: "Sep 2026",
      description:
        "Completed intensive engineering tracks on distributed backend architecture, caching layers, indexing, and SQL performance.",
    },
    {
      title: "Containers & Linux Systems",
      issuer: "Frontend Masters",
      date: "Aug – Sep 2026",
      description:
        "Hands-on containerization workflows, Docker image optimization, and Linux command-line server administration.",
    },
  ],
} as const;
