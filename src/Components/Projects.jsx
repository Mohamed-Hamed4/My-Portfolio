import { motion } from "framer-motion";
import { RiArrowRightUpLine } from "react-icons/ri";
import { PROJECTS } from "../constants";

export default function Projects() {
  const [featuredProject, ...otherProjects] = PROJECTS;

  const fadeIn = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  return (
    <motion.div
      className="border-b border-sky-200 bg-[#eef6fb] px-6 pb-20 lg:px-12"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <h2 className="section-heading">
        <span className="section-heading-mark" aria-hidden="true">03</span>
        Projects
      </h2>
      <motion.div variants={fadeIn} className="border-t border-sky-200 py-8 sm:py-10">
        <div className="grid items-center gap-8 md:grid-cols-[1.35fr_1fr] md:gap-12">
          <a
            className="group block overflow-hidden rounded-lg border border-sky-200 bg-white/60 p-2 shadow-sm shadow-sky-900/5"
            href={featuredProject.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="flex items-center gap-1.5 border-b border-sky-100 px-2 pb-2">
              <span className="h-2 w-2 rounded-full bg-sky-300" />
              <span className="h-2 w-2 rounded-full bg-sky-200" />
              <span className="h-2 w-2 rounded-full bg-slate-200" />
            </div>
            <motion.img
              src={featuredProject.image}
              alt={featuredProject.title}
              width={800}
              height={500}
              className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </a>
          <div>
            <span className="font-mono text-sm tracking-widest text-sky-500">01 / FEATURED </span>
            <a
              className="group mt-4 inline-flex items-center gap-2"
              href={featuredProject.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <h3 className="text-2xl font-medium tracking-tight text-slate-900 transition-colors duration-500 group-hover:text-sky-500 sm:text-3xl">
                {featuredProject.title}
              </h3>
              <RiArrowRightUpLine className="text-2xl text-sky-500 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true" />
            </a>
            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
              {featuredProject.description}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {featuredProject.technologies.slice(0, 5).map((tech) => (
                <span key={tech} className="rounded-full border border-sky-200 bg-white/70 px-3 py-1 text-xs font-medium text-sky-700">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
      <div className="grid gap-x-6 gap-y-8 border-t border-sky-200 pt-8 sm:grid-cols-2 lg:grid-cols-3">
        {otherProjects.map((project, index) => (
          <motion.article key={project.title} variants={fadeIn} className="group">
            <a className="block overflow-hidden rounded-lg border border-sky-200 bg-white/60 p-2" href={project.url} target="_blank" rel="noopener noreferrer">
              <motion.img
                src={project.image}
                alt={project.title}
                width={800}
                height={500}
                className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </a>
            <div className="mt-4">
              <span className="font-mono text-xs tracking-widest text-sky-500">{String(index + 2).padStart(2, "0")}</span>
              <a className="mt-2 flex items-start justify-between gap-3" href={project.url} target="_blank" rel="noopener noreferrer">
                <h3 className="text-lg font-medium tracking-tight text-slate-900 transition-colors duration-500 group-hover:text-sky-500">{project.title}</h3>
                <RiArrowRightUpLine className="mt-1 shrink-0 text-xl text-sky-500" aria-hidden="true" />
              </a>
              <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">{project.description}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.technologies.slice(0, 5).map((tech) => (
                  <span key={tech} className="text-xs font-medium text-sky-700">{tech}</span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.div>
  );
}
