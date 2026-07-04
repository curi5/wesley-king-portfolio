export const site = {
  brandName: "Wesley King",
  name: "Wesley King",
  title: "Senior Power Platform Architect & Agentic AI Consultant",
  heroLabel: "Power Platform • Azure • Agentic AI",
  tagline:
    "Building intelligent, governed solutions with Power Platform, Copilot Studio, and Azure.",
  description:
    "Senior Power Platform Architect specialising in Agentic AI solutions. Microsoft Certified in PL-600, AB-100 and more. Passionate about building secure, scalable intelligent applications and automation for enterprise clients.",
  url: "https://curi5.github.io/wesley-king-portfolio/",
  cvPath: "cv.pdf",
  cvButtonLabel: "CV",
  profileImage: "images/wesley-king-profile.png",
  certificationsUrl:
    "https://learn.microsoft.com/api/credentials/share/en-us/WesleyKing-7085/133729B48967CEF7?sharingId=DEBCB373B1B81C8B",
  expertiseEvidenceUrl: "success-stories/",
  expertiseEvidenceLabel: "See this expertise in action — browse success stories",
  certifications: [
    {
      code: "AB-100",
      name: "Agentic AI Business Solutions Architect",
      featured: true,
    },
    {
      code: "AB-620",
      name: "Configuring Copilot & Agent Solutions",
      featured: true,
    },
    {
      code: "PL-600",
      name: "Power Platform Solution Architect",
      featured: true,
    },
    {
      code: "AB-730",
      name: "Azure AI Apps and Agents Developer Associate",
      featured: true,
    },
    {
      code: "AZ-400",
      name: "DevOps Engineer Expert",
      featured: true,
    },
    {
      code: "PL-200",
      name: "Microsoft Power Platform Functional Consultant",
      featured: true,
    },
  ],
  skills: [
    {
      name: "Power Platform Architecture and Design",
      color: "power-platform" as const,
      successStory: "automated-invoice-processing",
    },
    {
      name: "Business Automations",
      color: "power-platform" as const,
      successStory: "azure-migration-legacy-crm",
    },
    {
      name: "Integrations & Advanced Automations",
      color: "azure" as const,
      successStory: "automated-invoice-processing",
    },
    {
      name: "Data Architecture and Modelling",
      color: "power-platform" as const,
      successStory: "azure-migration-legacy-crm",
    },
    {
      name: "Agentic AI & Copilot Studio",
      color: "ai-teal" as const,
      successStory: "automated-invoice-processing",
    },
    {
      name: "Pipeline Architecture & Azure DevOps",
      color: "azure" as const,
      successStory: "azure-migration-legacy-crm",
    },
    {
      name: "Development Standards & CoE",
      color: "power-platform" as const,
      successStory: "automated-invoice-processing",
    },
    {
      name: "Data Mining & App Insights",
      color: "azure" as const,
      successStory: "azure-migration-legacy-crm",
    },
    {
      name: "Responsible AI & Governance",
      color: "ai-teal" as const,
      successStory: "automated-invoice-processing",
    },
    {
      name: "Scripting & PowerShell",
      color: "azure" as const,
      successStory: "azure-migration-legacy-crm",
    },
    {
      name: "Custom Plugins (C#)",
      color: "power-platform" as const,
      successStory: "automated-invoice-processing",
    },
  ],
  contact: {
    email: "kingwesley2002@gmail.com",
    phone: "07422 504 064",
    location: "Lancashire, UK (Open to Remote / Hybrid)",
  },
  social: [
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/wesley-king-80269921b/",
      icon: "linkedin",
    },
    {
      name: "GitHub",
      url: "https://github.com/curi5",
      icon: "github",
    },
  ],
} as const;

export type SkillColor = (typeof site.skills)[number]["color"];
