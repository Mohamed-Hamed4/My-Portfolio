import { motion } from "framer-motion";
import { ABOUT_TEXT } from "../constants";
import aboutimg from "/pxfuel2.jpeg";

export default function About() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 1 } },
  };
  
  // About Section
  return (
    <motion.div
      className="border-b border-sky-200 pb-4"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <h2 className="my-20 text-center text-4xl text-slate-900">
        About <span className="text-sky-600">Me</span>
      </h2>
      <div className="flex flex-wrap">
        <motion.div
          className="w-full lg:w-1/2 lg:p-8"
          variants={fadeInUp}
        >
          <div className="flex items-center justify-center ">
            <img className="h-[500px] w-[500px] rounded-2xl object-cover shadow-xl shadow-sky-900/10 ring-1 ring-sky-200" src={aboutimg} alt="About Me" />
          </div>
        </motion.div>
        <motion.div
          className="w-full lg:w-1/2"
          variants={fadeInUp}
        >
          <div className="flex justify-center lg:justify-start">
            <p className="my-2 max-w-xl whitespace-pre-line font-sans text-base leading-relaxed text-slate-600">{ABOUT_TEXT}</p>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
