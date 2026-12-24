import { motion } from "framer-motion";
import { FaGithub, FaArrowUpRightFromSquare } from "react-icons/fa6";
import { TechIcon } from "./TechIcon";

const projects = [
  {
    num: "01",
    title: "PayProof",
    subtitle: "AI-Powered Milestone Payment Platform",
    label: "PayPal AI Hackathon",
    description:
      "AI-gated milestone payouts for freelancers and clients, built around PayPal Orders and Payouts.",
    highlights: [
      "Integrated PayPal Orders and Payouts APIs for milestone-based payments.",
      "Implemented server-side authorization, Zod input validation, and controlled payment state transitions.",
      "Developed an append-only audit ledger for payment traceability.",
      "Integrated AI-powered proof evaluation using Vercel AI SDK and OpenRouter, with mandatory human approval before payouts.",
    ],
    tech: ["Next.js", "TypeScript", "PayPal Orders & Payouts", "Zod", "Vercel AI SDK", "OpenRouter", "SQLite"],
    github: "https://github.com/muskan-wagh/paypal-ai-hackathon",
    demo: "https://paypal-ai-hackathon-rouge.vercel.app/",
  },
  {
    num: "02",
    title: "CampusFlow",
    subtitle: "Campus Placement Management Platform",
    label: "Deployed",
    description:
      "A completed and deployed multi-role placement platform for students, recruiters, and placement officers.",
    highlights: [
      "Built role-specific workflows for students, recruiters, and placement officers.",
      "Developed a serverless AWS backend using Lambda, API Gateway, Cognito, and DynamoDB.",
      "Implemented private S3 storage, pre-signed URLs, and role-based authentication.",
      "Developed web and mobile workflows using Next.js, TypeScript, React Native, and Expo.",
    ],
    tech: ["Next.js", "TypeScript", "React Native", "Expo", "AWS Lambda", "API Gateway", "Cognito", "DynamoDB", "S3", "AWS SAM"],
    github: "https://github.com/muskan-wagh/campusFlow-",
    demo: "https://campus-flow-beta-azure.vercel.app/",
  },
  {
    num: "03",
    title: "HireStack",
    subtitle: "AI Recruitment Platform",
    label: "Deployed",
    description:
      "Recruiter and candidate management with semantic candidate discovery and explainable ranking.",
    highlights: [
      "Built recruiter and candidate management workflows.",
      "Integrated Qdrant vector search and LLM-based resume parsing.",
      "Implemented authentication and role-based access control using Supabase and PostgreSQL.",
    ],
    tech: ["Next.js", "TypeScript", "Express.js", "Qdrant", "RAG", "OpenRouter", "PostgreSQL", "Supabase", "Redis"],
    github: "https://github.com/Muskan-wagh/rag-system",
    demo: "https://hirestack-vert.vercel.app/",
  },
  {
    num: "04",
    title: "Orbit",
    subtitle: "Gmail-Driven Application Pipeline",
    label: "Deployed",
    description:
      "A productivity workspace that turns job-related Gmail activity into a structured application pipeline.",
    highlights: [
      "Built with Next.js and TypeScript on Supabase, with PostgreSQL storage and row-level security.",
      "Integrated Google OAuth and Gmail API access with server-side token handling.",
      "Implemented application tracking and AI-based classification and extraction of job-related email events.",
    ],
    tech: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Google OAuth", "Gmail API", "OpenAI"],
    github: "https://github.com/Muskan-wagh/Orbit",
    demo: "https://orbit-lovat-six.vercel.app/",
  },
  {
    num: "05",
    title: "Echo",
    subtitle: "CI/CD Reliability Monitor",
    label: "Deployed",
    description:
      "Monitors GitHub Actions test failures, groups recurring causes, and ranks which test to fix first.",
    highlights: [
      "Ingests JUnit XML through a composite GitHub Action and verifies and deduplicates signed GitHub webhooks.",
      "Fingerprints normalized failures and computes deterministic flake scores and reliability states.",
      "Built a Fastify API, Next.js dashboard, and Supabase PostgreSQL persistence with tenant-scoped access.",
      "Includes automated test suites covering fingerprinting, scoring, signatures, webhooks, redaction, and tenancy, plus optional OpenRouter-backed investigation.",
    ],
    tech: ["TypeScript", "Node.js", "Fastify", "Next.js", "Supabase", "PostgreSQL", "GitHub Actions", "OpenRouter"],
    github: "https://github.com/Muskan-wagh/CI-CD-reliability-monitor",
    demo: "https://echo-cicd.vercel.app/",
    wide: true,
  },
];

const ProjectCard = ({ project, index }) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        delay: index * 0.08,
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`paper-block flex flex-col h-full p-6 md:p-7 transition-colors duration-300 hover:border-[var(--accent)] ${project.wide ? "md:col-span-2" : ""}`}
    >
      <div className="flex items-start justify-between gap-4 mb-5">
        <span
          className="text-[10px] tabular-nums px-2.5 py-1 border"
          style={{
            background: "var(--paper)",
            color: "var(--text-primary)",
            fontFamily: "var(--font-mono)",
            borderColor: "var(--line)",
          }}
        >
          {project.num}
        </span>
        <span className="meta-line" style={{ color: "var(--accent)" }}>
          {project.label}
        </span>
      </div>

      <h3
        className="text-3xl md:text-4xl font-semibold text-[var(--text-primary)]"
        style={{ fontFamily: "var(--font-serif)" }}
      >
        {project.title}
      </h3>
      <p className="meta-line mt-1 mb-4">{project.subtitle}</p>
      <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-5">
        {project.description}
      </p>

      <ul className="space-y-3 mb-6">
        {project.highlights.map((point) => (
          <li
            key={point}
            className="flex items-start gap-3 text-sm leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            <span
              className="mt-[7px] w-1.5 h-1.5 rounded-full shrink-0"
              style={{ background: "var(--accent)" }}
            />
            {point}
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-5 border-t border-[var(--line)] flex flex-col gap-5">
        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              title={t}
              className="inline-flex items-center gap-2 px-2.5 py-1.5 border border-[var(--line)] bg-[var(--paper)] transition-colors duration-200 hover:border-[var(--accent)]"
            >
              <TechIcon name={t} size={15} />
              <span
                className="text-[10px] uppercase tracking-[0.12em] text-[var(--text-secondary)]"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {t}
              </span>
            </span>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
            aria-label={`View ${project.title} on GitHub`}
          >
            GitHub <FaGithub size={12} />
          </a>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              aria-label={`View ${project.title} live demo`}
            >
              Live Demo <FaArrowUpRightFromSquare size={10} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
};

const Projects = () => {
  return (
    <section
      id="projects"
      className="py-24 md:py-32 border-b border-[var(--line)]"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 md:mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <span className="section-label">06 — Work</span>
            <h2 className="section-title">
              Selected projects
              <br />
              and engineering work.
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed">
            Full-stack, cloud, and AI-assisted systems with source code and live demos.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-7">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
