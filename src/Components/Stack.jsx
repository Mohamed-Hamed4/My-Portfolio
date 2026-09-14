import { motion } from "framer-motion";

const stackItems = [
  {
    number: "01",
    title: "Full-Stack Development",
    description: "End-to-end web applications from frontend to backend.",
  },
  {
    number: "02",
    title: "Frontend Engineering",
    description: "Modern responsive interfaces using React, Next.js and Tailwind CSS.",
  },
  {
    number: "03",
    title: "Backend Development",
    description: "REST APIs, authentication, business logic and database architecture.",
  },
  {
    number: "04",
    title: "API & System Development",
    description: "Reliable backend services and integrations.",
  },
  {
    number: "05",
    title: "Performance & Optimization",
    description: "Improving loading speed, rendering and overall application performance.",
  },
  {
    number: "06",
    title: "Security-Focused Development",
    description: "Building applications with security-conscious architecture and secure coding practices.",
  },
];

export default function About() {
  const fadeIn = {
    hidden: { opacity: 0, y: 35 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: "easeOut" } },
  };

  return (
    <motion.div
      className="border-b border-sky-200 bg-sky-100 px-6 pb-20 lg:px-12"
      variants={fadeIn}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <h2 className="section-heading">
        <span className="section-heading-mark" aria-hidden="true">01</span>
        What I Do
      </h2>

      <div>
        {stackItems.map(({ number, title, description }) => (
          <div
            className="group grid gap-4 border-t border-sky-200 py-7 md:grid-cols-[5rem_minmax(0,1fr)_minmax(16rem,0.75fr)] md:items-baseline md:gap-8"
            key={number}
          >
            <span className="font-mono text-sm tracking-widest text-sky-500">{number}</span>
            <h3 className="text-2xl font-medium tracking-tight text-slate-900 transition-colors duration-500 group-hover:text-sky-400 lg:text-3xl">
              {title}
            </h3>
            <p className="max-w-md text-sm leading-7 text-slate-600">{description}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
