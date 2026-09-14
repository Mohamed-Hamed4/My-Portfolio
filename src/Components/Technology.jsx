import { motion } from "framer-motion";
import {
  RiCloudLine,
  RiJavascriptFill,
  RiLockLine,
  RiNodejsFill,
  RiReactjsLine,
  RiTailwindCssFill,
} from "react-icons/ri";
import {
  SiExpress,
  SiFastapi,
  SiMongodb,
  SiN8N,
  SiNextdotjs,
  SiPython,
  SiTypescript,
} from "react-icons/si";

const technologyGroups = [
  {
    number: "01",
    title: "Frontend",
    description: "Responsive, accessible interfaces built for modern web experiences.",
    technologies: [
      { name: "React", icon: RiReactjsLine, color: "text-cyan-500" },
      { name: "JavaScript", icon: RiJavascriptFill, color: "text-yellow-500" },
      { name: "TypeScript", icon: SiTypescript, color: "text-blue-600" },
      { name: "Next.js", icon: SiNextdotjs, color: "text-slate-900" },
      { name: "Tailwind CSS", icon: RiTailwindCssFill, color: "text-cyan-600" },
    ],
  },
  {
    number: "02",
    title: "Backend",
    description: "Reliable server-side applications, APIs, and business logic.",
    technologies: [
      { name: "Node.js", icon: RiNodejsFill, color: "text-green-600" },
      { name: "Express.js", icon: SiExpress, color: "text-slate-800" },
      { name: "Python", icon: SiPython, color: "text-blue-600" },
      { name: "FastAPI", icon: SiFastapi, color: "text-teal-500" },
    ],
  },
  {
    number: "03",
    title: "Data & Services",
    description: "Secure data systems and integrations that keep products dependable.",
    technologies: [
      { name: "MongoDB", icon: SiMongodb, color: "text-green-600" },
      { name: "n8n Automation", icon: SiN8N, color: "text-orange-500" },
      { name: "REST APIs", icon: RiCloudLine, color: "text-sky-600" },
      { name: "Authentication", icon: RiLockLine, color: "text-sky-600" },
    ],
  },
];

export default function Technology() {
  return (
    <div className="border-b border-sky-200 px-6 pb-20 lg:px-12">
      <h2 className="section-heading">
        <span className="section-heading-mark" aria-hidden="true">02</span>
        Technologies
      </h2>
      <div>
        {technologyGroups.map(({ number, title, description, technologies }) => (
          <motion.div
            key={number}
            className="grid gap-6 border-t border-sky-200 py-8 md:grid-cols-[5rem_minmax(12rem,0.65fr)_minmax(0,1.35fr)] md:items-start md:gap-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="font-mono text-sm tracking-widest text-sky-500">{number}</span>
            <div>
              <h3 className="text-2xl font-medium tracking-tight text-slate-900">{title}</h3>
              <p className="mt-2 max-w-sm text-sm leading-7 text-slate-600">{description}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              {technologies.map(({ name, icon: Icon, color }) => (
                <div
                  className="flex items-center gap-2 rounded-full border border-sky-200 bg-white/70 px-4 py-2 text-sm font-medium text-slate-700 transition-colors duration-500 hover:border-sky-300 hover:bg-sky-50"
                  key={name}
                >
                  {Icon ? <Icon className={`text-xl ${color}`} aria-hidden="true" /> : null}
                  {name}
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
