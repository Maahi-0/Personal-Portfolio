import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { FiArrowUpRight } from "react-icons/fi";

const channels = [
  {
    label: "Email",
    value: "muskanwagh1608@gmail.com",
    href: "mailto:muskanwagh1608@gmail.com",
    icon: <FaEnvelope size={16} />,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/muskan-wagh",
    href: "https://www.linkedin.com/in/muskan-wagh",
    icon: <FaLinkedin size={16} />,
  },
  {
    label: "GitHub",
    value: "github.com/Muskan-wagh",
    href: "https://github.com/Muskan-wagh",
    icon: <FaGithub size={16} />,
  },
  {
    label: "LeetCode",
    value: "leetcode.com/u/muskan_0",
    href: "https://leetcode.com/u/muskan_0/",
    icon: <SiLeetcode size={16} />,
  },
];

const profile = [
  { label: "Degree", value: "B.Tech Computer Science & Engineering" },
  { label: "University", value: "SAGE University, Indore" },
  { label: "Graduation", value: "2027" },
  { label: "Location", value: "Indore, India" },
  { label: "Interests", value: "Software engineering, application security, reliable systems" },
];

const Contact = () => {
  return (
    <section
      id="contact"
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
            <span className="section-label">08 — Contact</span>
            <h2 className="section-title">
              Get in
              <br />
              touch.
            </h2>
          </div>
          <p
            className="text-sm leading-relaxed max-w-xs"
            style={{ color: "var(--text-secondary)" }}
          >
            Interested in software engineering, application security, and reliable systems.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-7">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="paper-block p-6 md:p-7"
          >
            <span className="meta-line" style={{ color: "var(--accent)" }}>
              Contact Channels
            </span>
            <h3
              className="text-3xl font-semibold mt-2 mb-4 text-[var(--text-primary)]"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Reach out directly
            </h3>

            <div className="border-t border-[var(--line)] divide-y divide-[var(--line)]">
              {channels.map((ch) => (
                <a
                  key={ch.label}
                  href={ch.href}
                  target={ch.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 py-4 transition-colors duration-200 hover:text-[var(--accent)]"
                  aria-label={`Open ${ch.label}: ${ch.value}`}
                >
                  <span
                    className="w-9 h-9 border flex items-center justify-center shrink-0"
                    style={{
                      background: "var(--paper)",
                      borderColor: "var(--line)",
                      color: "var(--text-secondary)",
                    }}
                  >
                    {ch.icon}
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="meta-line block mb-0.5">{ch.label}</span>
                    <span
                      className="text-sm block truncate"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {ch.value}
                    </span>
                  </span>
                  <FiArrowUpRight
                    size={15}
                    className="shrink-0 transition-opacity duration-200 opacity-60 group-hover:opacity-100"
                    style={{ color: "var(--accent)" }}
                  />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="paper-block p-6 md:p-7 flex flex-col"
          >
            <span className="meta-line" style={{ color: "var(--accent)" }}>
              Profile
            </span>
            <h3
              className="text-3xl md:text-4xl font-semibold mt-2 mb-5 text-[var(--text-primary)]"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Muskan Wagh
            </h3>

            <div className="border-t border-[var(--line)] divide-y divide-[var(--line)]">
              {profile.map((item) => (
                <div
                  key={item.label}
                  className="py-3 flex flex-wrap items-baseline justify-between gap-2"
                >
                  <span className="meta-line">{item.label}</span>
                  <span
                    className="text-sm text-right"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-auto pt-6">
              <a
                href="mailto:muskanwagh1608@gmail.com"
                className="btn-primary self-start"
              >
                Send an Email <FiArrowUpRight size={16} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
