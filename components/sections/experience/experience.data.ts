export const EXPERIENCE = {
  badge: "Experience",

  title: "Hands-on experience in full-stack engineering and automation.",

  items: [
    {
      role: "Software Development Intern",
      company: "Intense Technologies Limited",
      duration: "Mar 2025 – Apr 2025",

      description: [
        "Developed modules for the Parent & Student Grievance Redressal System web application using React.js, React Router v6, and React Native under the Odisha Skill Development Authority program.",
        "Built and tested RESTful CRUD APIs with Spring Boot and Postman to manage institutional grievance workflows.",
        "Designed responsive UI views in Figma and collaborated with engineering mentors on component architecture and API integration.",
      ],

      technologies: [
        "React.js",
        "React Router",
        "React Native",
        "Java",
        "Spring Boot",
        "REST APIs",
        "Figma",
      ],
    },

    {
      role: "RPA Intern",
      company: "Infosys Foundation & ICT Academy",
      duration: "Dec 2024 – Jan 2025",

      description: [
        "Developed Robotic Process Automation (RPA) workflows using UiPath to automate repetitive operational tasks.",
        "Built automated email processing and structured data extraction pipelines.",
        "Tested, debugged, and optimized automation sequences for reliability.",
      ],

      technologies: ["UiPath", "RPA", "Process Automation", "Data Extraction"],
    },
  ],
} as const;
