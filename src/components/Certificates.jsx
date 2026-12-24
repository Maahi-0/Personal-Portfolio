import { motion } from "framer-motion";
import { LuExternalLink, LuMegaphone, LuUsers } from "react-icons/lu";
import certCodingBlocks from "../assets/cert-codingblocks.webp";
import certGDGFounding from "../assets/cert-gdg-founding.webp";
import certproject from "../assets/cer-project.jpeg";
import certproduct from "../assets/cert-product.png";
import cicdCertificate from "../assets/cert-CiCd.png";
import webdevCertificate from "../assets/cert-webDev.png";

const leadership = [
    {
        role: "Sponsorship Lead",
        organization: "GDG on Campus",
        summary: "Coordinated sponsors across 15+ technology events.",
        icon: LuUsers,
    },
    {
        role: "Google Student Ambassador for Gemini",
        organization: "Google",
        summary: "Conducted 5+ AI awareness campaigns.",
        icon: LuMegaphone,
    },
];

const certificates = [
    {
        title: "Ultimate Web Development Course 2026",
        issuer: "Udemy",
        year: "May 2026",
        image: webdevCertificate,
    },
    {
        title: "DevOps, CI/CD for Beginners",
        issuer: "Udemy",
        year: "June 2026",
        image: cicdCertificate,
    },
    {
        title: "Great Product Manager: Product Management",
        issuer: "Udemy",
        year: "May 2026",
        image: certproduct,
    },
    {
        title: "Full Stack Development Summer Training",
        issuer: "Coding Blocks · SAGE University Indore",
        year: "2024",
        image: certCodingBlocks,
    },
    {
        title: "Founding Team Member",
        issuer: "GDG on Campus SUI Indore",
        year: "2024 — 2025",
        image: certGDGFounding,
    },
    {
        title: "Project Design and Development",
        issuer: "SAGE Winter School",
        year: "March 2026",
        image: certproject,
    },
];

const Certificates = () => {
    return (
        <section
            id="certificates"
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
                        <span className="section-label">07 — Leadership &amp; Certifications</span>
                        <h2 className="section-title">
                            Leadership
                            <br />
                            and certifications.
                        </h2>
                    </div>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-4 mb-10">
                    {leadership.map((item, i) => {
                        const Icon = item.icon;
                        return (
                            <motion.div
                                key={item.role}
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.08, duration: 0.6 }}
                                className="paper-block p-5 flex items-start gap-4"
                            >
                                <span
                                    className="flex items-center justify-center w-9 h-9 border shrink-0"
                                    style={{
                                        background: "var(--paper)",
                                        borderColor: "var(--line)",
                                        color: "var(--accent)",
                                    }}
                                    aria-hidden="true"
                                >
                                    <Icon size={16} />
                                </span>
                                <div>
                                    <span className="meta-line" style={{ color: "var(--accent)" }}>
                                        {item.organization}
                                    </span>
                                    <h3
                                        className="text-2xl font-semibold mt-1 mb-1 text-[var(--text-primary)]"
                                        style={{ fontFamily: "var(--font-serif)" }}
                                    >
                                        {item.role}
                                    </h3>
                                    <p className="text-sm leading-relaxed">{item.summary}</p>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                <div className="grid md:grid-cols-2 gap-3">
                    {certificates.map((cert, i) => (
                        <motion.a
                            key={cert.title}
                            href={cert.image}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View ${cert.title} certificate`}
                            initial={{ opacity: 0, y: 14 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.05, duration: 0.5 }}
                            className="paper-block flex items-center gap-4 p-3.5 transition-colors duration-300 hover:border-[var(--accent)]"
                        >
                            <img
                                src={cert.image}
                                alt=""
                                loading="lazy"
                                decoding="async"
                                className="w-16 h-11 object-contain border border-[var(--line)] bg-[var(--paper)] p-1 shrink-0"
                            />
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between gap-2">
                                    <span
                                        className="meta-line"
                                        style={{ color: "var(--accent)" }}
                                    >
                                        {cert.issuer}
                                    </span>
                                    <span className="meta-line shrink-0">{cert.year}</span>
                                </div>
                                <h3
                                    className="text-xl md:text-2xl font-semibold leading-tight mt-1"
                                    style={{
                                        fontFamily: "var(--font-serif)",
                                        color: "var(--text-primary)",
                                    }}
                                >
                                    {cert.title}
                                </h3>
                            </div>
                            <span style={{ color: "var(--text-muted)" }} aria-hidden="true">
                                <LuExternalLink size={14} />
                            </span>
                        </motion.a>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Certificates;
