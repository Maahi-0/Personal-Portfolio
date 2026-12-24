import { motion } from "framer-motion";
import { TechIcon } from "./TechIcon";

const groups = [
    {
        title: "Languages",
        items: ["JavaScript", "TypeScript", "C", "C++"],
    },
    {
        title: "Backend & Cloud",
        items: [
            "Node.js",
            "Express.js",
            "REST APIs",
            "HTTP",
            "AWS Lambda",
            "API Gateway",
            "Cognito",
            "S3",
            "DynamoDB",
            "SAM",
            "Redis",
            "PostgreSQL",
            "MySQL",
            "Supabase",
            "SQLite",
        ],
    },
    {
        title: "Security & Core Concepts",
        items: [
            "Authentication",
            "Authorization",
            "RBAC",
            "Server-Side Validation",
            "Access Control",
            "Audit Logging",
            "DSA",
            "OOP",
            "DBMS",
            "SDLC",
        ],
    },
    {
        title: "Tools & AI",
        items: [
            "Git",
            "GitHub",
            "Linux",
            "Command Line",
            "Postman",
            "LLMs",
            "RAG",
            "Qdrant",
            "Vercel AI SDK",
            "OpenRouter",
        ],
    },
];

const Skills = () => {
    return (
        <section
            id="skills"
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
                        <span className="section-label">05 — Skills</span>
                        <h2 className="section-title">
                            Technical
                            <br />
                            skills.
                        </h2>
                    </div>
                    <p className="max-w-xs text-sm leading-relaxed">
                        Languages, cloud services, security fundamentals, and AI tooling.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-6">
                    {groups.map((group, i) => (
                        <motion.div
                            key={group.title}
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.06, duration: 0.6 }}
                            className="paper-block p-6 md:p-7"
                        >
                            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[var(--line)]">
                                <span
                                    className="meta-line tabular-nums"
                                    style={{ color: "var(--accent)" }}
                                >
                                    {String(i + 1).padStart(2, "0")}
                                </span>
                                <h3
                                    className="text-2xl md:text-3xl font-semibold text-[var(--text-primary)]"
                                    style={{ fontFamily: "var(--font-serif)" }}
                                >
                                    {group.title}
                                </h3>
                            </div>

                            <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5">
                                {group.items.map((skill) => (
                                    <div
                                        key={skill}
                                        className="flex items-center gap-2.5 px-3 py-2.5 border border-[var(--line)] bg-[var(--paper)] transition-colors duration-200 hover:border-[var(--accent)]"
                                    >
                                        <span className="shrink-0 flex items-center justify-center">
                                            <TechIcon name={skill} size={19} />
                                        </span>
                                        <span
                                            className="text-[10px] uppercase tracking-[0.1em] leading-tight text-[var(--text-secondary)]"
                                            style={{ fontFamily: "var(--font-mono)" }}
                                        >
                                            {skill}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
