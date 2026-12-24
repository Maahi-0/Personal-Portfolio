import { motion } from "framer-motion";

const facts = [
  { value: "B.Tech", label: "Computer Science & Engineering" },
  { value: "2027", label: "Expected Graduation" },
  { value: "Indore", label: "India" },
];

const About = () => {
  return (
    <section
      id="about"
      className="py-24 md:py-32 border-b border-[var(--line)]"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 md:mb-16"
        >
          <span className="section-label">01 — About</span>
          <h2 className="section-title">
            Software engineering
            <br />
            through full-stack and cloud work.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="flex flex-col justify-center"
        >
          <div className="space-y-5 text-base md:text-lg leading-relaxed mb-10">
            <p>
              Currently a{" "}
              <span className="text-[var(--text-primary)] font-medium">Full-Stack Developer at RoofOnClick (April 2026 — November 2026)</span>,
              working on authentication and email verification, REST API performance with Redis caching, and React
              component optimization.
            </p>

            <p>
              Previously an{" "}
              <span className="text-[var(--text-primary)] font-medium">AI/ML Intern at Coding Blocks (January 2026 — March 2026)</span>,
              working on model training and evaluation alongside LLM API and retrieval-based workflows.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-[var(--line)]">
            {facts.map((fact, i) => (
              <motion.div
                key={fact.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.08 }}
                className="paper-block px-4 py-4"
              >
                <div className="stat-number">{fact.value}</div>
                <div className="meta-line mt-1">{fact.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section >
  );
};

export default About;
