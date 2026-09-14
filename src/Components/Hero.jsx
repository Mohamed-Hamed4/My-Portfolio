import { motion } from "framer-motion";
import { HERO_CONTENT } from "../constants/index";
import profilePic from "/pxfuel3.jpg";

export default function Hero() {
  const fadeInFromLeft = {
    hidden: { opacity: 0, x: -100 },
    visible: { opacity: 1, x: 0, transition: { duration: 1 } },
  };

  const fadeInFromRight = {
    hidden: { opacity: 0, x: 100 },
    visible: { opacity: 1, x: 0, transition: { duration: 1 } },
  };

  return (
    <motion.div className="border-b border-sky-200 pb-4 lg:mb-35 mt-12 lg:mt-16 px-5 lg:px-16">
      <div className="flex flex-wrap">
        <motion.div
          className="w-full lg:w-1/2"
          variants={fadeInFromLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="flex flex-col items-center lg:items-start">
            <h1 className="pb-16 text-6xl font-semibold tracking-tight text-slate-950 lg:text-8xl mt-6">
              Mohamed Hamed
            </h1>
            <span className="bg-gradient-to-r from-sky-500 via-blue-600 to-cyan-500 bg-clip-text text-4xl font-medium tracking-tight text-transparent">
              Junior Full Stack Developer
            </span>
            <p className="my-2 max-w-xl py-6 text-lg leading-8 tracking-tight text-slate-600">
              {HERO_CONTENT}
            </p>
          </div>
        </motion.div>
        <motion.div
          className="w-full lg:w-1/2 lg:p-8"
          variants={fadeInFromRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="flex justify-center relative z-10">
            <div className="relative h-[500px] w-[500px] overflow-hidden rounded-xl shadow-xl shadow-sky-900/10 ring-1 ring-sky-200">
              <img 
                src={profilePic} 
                alt="Profile Picture" 
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 rounded-xl bg-gradient-to-t from-sky-950/20 via-transparent to-white/10"></div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
