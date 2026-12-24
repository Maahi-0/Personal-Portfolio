import { motion } from "framer-motion";
import { LuGraduationCap, LuLayers } from "react-icons/lu";

const details = [
    { label: "Expected graduation", value: "2027" },
    { label: "Core concepts", value: "DSA, OOP, DBMS, SDLC" },
    { label: "Location", value: "Indore, India" },
];

const tags = ["Full-Stack", "Cloud & Serverless", "Authentication & Access Control", "Secure APIs"];

const Education = () => {
    return (
        <section id="education" className="py-24 md:py-32 border-b border-[var(--line)]">
            <div className="max-w-6xl mx-auto px-6 md:px-10">
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-12 md:mb-14"
                >
                    <span className="section-label">03 — Education</span>
                    <h2 className="section-title">
                        Academic foundation,
                        <br />
                        practical orientation.
                    </h2>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-6 md:gap-7 items-start">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                        className="paper-block p-6 md:p-7"
                    >
                        <div className="flex items-center justify-between gap-4 mb-6">
                            <span
                                className="flex items-center justify-center w-9 h-9 border"
                                style={{
                                    background: "var(--paper)",
                                    borderColor: "var(--line)",
                                    color: "var(--accent)",
                                }}
                                aria-hidden="true"
                            >
                                <LuGraduationCap size={17} />
                            </span>
                            <span className="meta-line" style={{ color: "var(--accent)" }}>
                                2023 — 2027
                            </span>
                        </div>

                        <h3
                            className="text-3xl md:text-4xl font-semibold mb-1"
                            style={{ fontFamily: "var(--font-serif)", color: "var(--text-primary)" }}
                        >
                            Bachelor of Technology
                        </h3>
                        <p className="text-sm mb-6" style={{ color: "var(--text-secondary)" }}>
                            Computer Science &amp; Engineering · SAGE University Indore
                        </p>

                        <div className="border-t border-[var(--line)] divide-y divide-[var(--line)]">
                            {details.map((detail) => (
                                <div
                                    key={detail.label}
                                    className="py-3 flex flex-wrap items-baseline justify-between gap-2"
                                >
                                    <span className="meta-line">{detail.label}</span>
                                    <span
                                        className="text-sm"
                                        style={{ color: "var(--text-primary)" }}
                                    >
                                        {detail.value}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                        className="paper-block p-6 md:p-7 flex flex-col justify-center gap-5"
                    >
                        <div className="flex items-center gap-3">
                            <span
                                className="flex items-center justify-center w-9 h-9 border"
                                style={{
                                    background: "var(--paper)",
                                    borderColor: "var(--line)",
                                    color: "var(--accent)",
                                }}
                                aria-hidden="true"
                            >
                                <LuLayers size={17} />
                            </span>
                            <h4
                                className="text-3xl font-semibold"
                                style={{ fontFamily: "var(--font-serif)", color: "var(--text-primary)" }}
                            >
                                Technical Focus
                            </h4>
                        </div>
                        <p className="text-sm md:text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                            Project work spans serverless AWS backends, relational and vector data stores, and AI-assisted workflows with explicit authorization and human approval gates.
                        </p>
                        <div className="flex flex-wrap gap-2 pt-1">
                            {tags.map((t) => (
                                <span key={t} className="tag">{t}</span>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Education;
