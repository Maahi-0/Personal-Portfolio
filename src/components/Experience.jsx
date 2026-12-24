import { motion } from "framer-motion";
import { LuBriefcase, LuCpu } from "react-icons/lu";

const experiences = [
    {
        role: "Full-Stack Developer",
        company: "RoofOnClick",
        period: "April 2026 — November 2026",
        type: "Employment",
        icon: LuBriefcase,
        highlights: [
            "Developed authentication and email verification workflows for secure user access and account management.",
            "Optimized REST API endpoints and implemented Redis caching to improve backend performance and reduce repeated database requests.",
            "Improved frontend performance through React component optimization and lazy loading.",
        ],
    },
    {
        role: "AI/ML Intern",
        company: "Coding Blocks",
        period: "January 2026 — March 2026",
        type: "Internship",
        icon: LuCpu,
        highlights: [
            "Worked on two machine learning models involving data preparation, training, and performance evaluation.",
            "Integrated LLM APIs and experimented with prompt engineering and retrieval-based workflows.",
        ],
    },
];

const Experience = () => {
    return (
        <section id="experience" className="py-24 md:py-32 border-b border-[var(--line)]">
            <div className="max-w-6xl mx-auto px-6 md:px-10">
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-12 md:mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6"
                >
                    <div>
                        <span className="section-label">02 — Experience</span>
                        <h2 className="section-title">
                            Professional
                            <br />
                            experience.
                        </h2>
                    </div>
                    <p className="max-w-xs text-sm leading-relaxed">
                        Full-stack engineering and machine learning internship work.
                    </p>
                </motion.div>

                <div className="relative">
                    <div
                        className="hidden sm:block absolute left-4 top-3 bottom-3 w-px"
                        style={{ background: "var(--line)" }}
                    />

                    <div className="space-y-8">
                        {experiences.map((exp, index) => {
                            const Icon = exp.icon;
                            return (
                                <motion.div
                                    key={exp.company}
                                    initial={{ opacity: 0, y: 16 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.08, duration: 0.6 }}
                                    className="relative sm:pl-14"
                                >
                                    <div
                                        className="hidden sm:flex absolute left-0 top-6 w-9 h-9 items-center justify-center border"
                                        style={{
                                            background: "var(--paper)",
                                            borderColor: "var(--line)",
                                            color: "var(--accent)",
                                        }}
                                    >
                                        <Icon size={16} />
                                    </div>

                                    <div className="paper-block p-6 md:p-7 transition-colors duration-300 hover:border-[var(--accent)]">
                                        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                                            <div className="flex items-center gap-3">
                                                <span className="tag">{exp.type}</span>
                                                <span
                                                    className="sm:hidden flex items-center justify-center w-7 h-7 border"
                                                    style={{
                                                        background: "var(--paper)",
                                                        borderColor: "var(--line)",
                                                        color: "var(--accent)",
                                                    }}
                                                >
                                                    <Icon size={14} />
                                                </span>
                                            </div>
                                            {exp.period && (
                                                <span className="meta-line">{exp.period}</span>
                                            )}
                                        </div>

                                        <h3
                                            className="text-3xl md:text-4xl font-semibold text-[var(--text-primary)]"
                                            style={{ fontFamily: "var(--font-serif)" }}
                                        >
                                            {exp.role}
                                        </h3>
                                        <p
                                            className="meta-line mt-1 mb-5"
                                            style={{ color: "var(--accent)" }}
                                        >
                                            {exp.company}
                                        </p>

                                        <ul className="space-y-3">
                                            {exp.highlights.map((item) => (
                                                <li
                                                    key={item}
                                                    className="flex items-start gap-3 text-sm md:text-base leading-relaxed"
                                                    style={{ color: "var(--text-secondary)" }}
                                                >
                                                    <span
                                                        className="mt-[8px] w-1.5 h-1.5 rounded-full shrink-0"
                                                        style={{ background: "var(--accent)" }}
                                                    />
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
