import { motion } from "framer-motion";
import { FaGithub, FaArrowUpRightFromSquare } from "react-icons/fa6";
import { LuAward, LuBadgeCheck, LuCalendar } from "react-icons/lu";
import certSIH from "../assets/cert-sih.webp";

const hackathons = [
    {
        title: "PayPal AI Hackathon",
        subtitle: "PayProof — AI-Powered Milestone Payment Platform",
        tag: "Project Built",
        description: "Built an AI-gated milestone payout platform for freelancers and clients.",
        highlights: [
            "Integrated PayPal Orders and Payouts APIs for milestone-based payments.",
            "Implemented server-side authorization, Zod input validation, and controlled payment state transitions.",
            "Maintained an append-only audit ledger for payment traceability.",
            "Integrated AI-powered proof evaluation using Vercel AI SDK and OpenRouter, with mandatory human approval before payouts.",
        ],
        github: "https://github.com/muskan-wagh/paypal-ai-hackathon",
        demo: "https://paypal-ai-hackathon-rouge.vercel.app/",
    },
    {
        title: "Paranox 2.O Hackathon",
        subtitle: "TechXNinjas",
        tag: "Participation",
        period: "20 August 2025 — 16 November 2025",
        description: "Participated in the Paranox 2.O hackathon organized by TechXNinjas.",
        meta: "Participation credential issued on 12 November 2025.",
    },
    {
        title: "Smart India Hackathon 2025",
        subtitle: "SAGE University Indore",
        tag: "Internal Qualification",
        description: "Qualified through the internal college hackathon at SAGE University Indore held on 18 September 2025.",
        credential: certSIH,
    },
];

const Hackathons = () => {
    return (
        <section id="hackathons" className="py-24 md:py-32 border-b border-[var(--line)]">
            <div className="max-w-6xl mx-auto px-6 md:px-10">
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-12 md:mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6"
                >
                    <div>
                        <span className="section-label">04 — Hackathons</span>
                        <h2 className="section-title">
                            Hackathons &amp;
                            <br />
                            credentials.
                        </h2>
                    </div>
                    <p className="max-w-xs text-sm leading-relaxed">
                        Hackathon projects, participation, and issued credentials.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {hackathons.map((item, i) => (
                        <motion.article
                            key={item.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.07, duration: 0.6 }}
                            className="paper-block p-6 md:p-7 flex flex-col transition-colors duration-300 hover:border-[var(--accent)]"
                        >
                            <div className="flex items-center justify-between gap-3 mb-5">
                                <span className="tag">{item.tag}</span>
                                <span
                                    className="flex items-center justify-center w-8 h-8 border"
                                    style={{
                                        background: "var(--paper)",
                                        borderColor: "var(--line)",
                                        color: "var(--accent)",
                                    }}
                                    aria-hidden="true"
                                >
                                    <LuAward size={15} />
                                </span>
                            </div>

                            {item.period && (
                                <div className="flex items-center gap-2 mb-3" style={{ color: "var(--accent)" }}>
                                    <LuCalendar size={13} aria-hidden="true" />
                                    <span className="meta-line">{item.period}</span>
                                </div>
                            )}

                            <h3
                                className="text-3xl font-semibold mb-1 text-[var(--text-primary)]"
                                style={{ fontFamily: "var(--font-serif)" }}
                            >
                                {item.title}
                            </h3>
                            <p className="meta-line mb-4">{item.subtitle}</p>
                            <p className="text-sm leading-relaxed mb-5">{item.description}</p>

                            {item.highlights && (
                                <ul className="space-y-3 mb-6">
                                    {item.highlights.map((point) => (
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
                            )}

                            {item.meta && (
                                <div className="flex items-start gap-2.5 mb-6">
                                    <span className="mt-0.5 shrink-0" style={{ color: "var(--accent)" }} aria-hidden="true">
                                        <LuBadgeCheck size={15} />
                                    </span>
                                    <p className="text-sm leading-relaxed">{item.meta}</p>
                                </div>
                            )}

                            <div className="mt-auto flex flex-wrap items-center gap-3 pt-4 border-t border-[var(--line)]">
                                {item.github && (
                                    <a
                                        href={item.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn-ghost"
                                    >
                                        GitHub <FaGithub size={12} />
                                    </a>
                                )}
                                {item.demo && (
                                    <a
                                        href={item.demo}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn-primary"
                                    >
                                        Live <FaArrowUpRightFromSquare size={10} />
                                    </a>
                                )}
                                {item.credential && (
                                    <a
                                        href={item.credential}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn-ghost"
                                    >
                                        Credential <FaArrowUpRightFromSquare size={10} />
                                    </a>
                                )}
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Hackathons;
