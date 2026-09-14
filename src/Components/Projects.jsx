import { motion } from "framer-motion";
import { RiArrowRightUpLine } from "react-icons/ri";
import { PROJECTS } from "../constants";

export default function Projects() {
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
      <div>
        {PROJECTS.map((project, index) => (
          <motion.div
            key={project.title}
            variants={fadeIn}
            className="grid grid-cols-[minmax(0,1.15fr)_minmax(7rem,0.85fr)] items-center gap-4 border-t border-sky-200 py-10 sm:gap-6 md:grid-cols-[minmax(0,1.2fr)_minmax(14rem,0.8fr)] md:gap-10"
          >
            <div>
              <span className="font-mono text-sm tracking-widest text-sky-500">
                {String(index + 1).padStart(2, "0")}
              </span>
              <a
                className="group mt-4 inline-flex items-center gap-2"
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <h3 className="text-lg font-medium tracking-tight text-slate-900 transition-colors duration-500 group-hover:text-sky-500 sm:text-2xl lg:text-3xl ml-2">
                  {project.title}
                </h3>
                <RiArrowRightUpLine
                  className="text-2xl text-sky-500 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600 sm:mt-4 sm:text-base sm:leading-7">{project.description}</p>
              <div className="mt-4 flex flex-wrap gap-2 sm:mt-6">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-sky-200 bg-white/70 px-2 py-1 text-[10px] font-medium text-sky-700 sm:px-3 sm:text-xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <a
              className="group mx-auto block w-full max-w-md overflow-hidden rounded-lg border border-sky-200 bg-white/60 p-2 shadow-sm shadow-sky-900/5 md:mx-0 md:ml-auto"
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="flex items-center gap-1.5 border-b border-sky-100 px-2 pb-2">
                <span className="h-2 w-2 rounded-full bg-sky-300" />
                <span className="h-2 w-2 rounded-full bg-sky-200" />
                <span className="h-2 w-2 rounded-full bg-slate-200" />
              </div>
              <motion.img
                src={project.image}
                alt={project.title}
                width={800}
                height={500}
                className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </a>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
