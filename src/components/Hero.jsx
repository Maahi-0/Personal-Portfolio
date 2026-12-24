import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

const Hero = () => {
    return (
        <section id="top" className="relative min-h-screen pt-24 md:pt-28 pb-16 border-b border-[var(--line)]">
            <div className="max-w-6xl mx-auto px-6 md:px-10">
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, ease: "easeOut" }}
                    className="meta-line mb-8 md:mb-14"
                >
                    Computer Science &amp; Engineering / Class of 2027
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                >
                    <h1
                        className="font-semibold leading-[0.86] text-[var(--text-primary)]"
                        style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: 'clamp(3.7rem, 10vw, 8.8rem)',
                        }}
                    >
                        Muskan<br />
                        <span style={{ color: 'var(--text-secondary)', fontStyle: 'italic' }}>Wagh.</span>
                    </h1>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.75, delay: 0.3, ease: "easeOut" }}
                    className="mt-10 md:mt-14 grid md:grid-cols-[1.1fr_0.9fr] gap-10 md:gap-14"
                >
                    <p className="text-lg md:text-2xl leading-relaxed md:pr-10" style={{ fontFamily: 'var(--font-serif)' }}>
                        Computer Science undergraduate graduating in 2027 with hands-on experience in full-stack and cloud development, authentication, access control, and secure API workflows. Interested in software engineering, application security, and building reliable systems.
                    </p>

                    <div className="paper-block p-6 md:p-7 flex flex-col gap-6">
                        <p className="meta-line">B.Tech Computer Science &amp; Engineering / Indore, India</p>
                        <p className="text-sm leading-relaxed">
                            SAGE University, Indore · Graduating 2027
                        </p>
                        <div className="flex flex-wrap items-center gap-3">
                            <a href="#projects" className="btn-primary">
                                View Work <FaArrowRight size={10} />
                            </a>
                            <a href="#contact" className="btn-ghost">Contact</a>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7, duration: 0.7 }}
                    className="mt-14 md:mt-20 pt-6 border-t border-[var(--line)] flex flex-col md:flex-row md:items-center md:justify-between gap-4"
                >
                    <div className="meta-line flex items-center gap-5 flex-wrap">
                        <a href="https://github.com/Muskan-wagh" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent)]">GitHub</a>
                        <a href="https://www.linkedin.com/in/muskan-wagh" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent)]">LinkedIn</a>
                        <a href="https://leetcode.com/u/muskan_0/" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent)]">LeetCode</a>
                    </div>
                    <div className="meta-line">2027 · Indore, India</div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
