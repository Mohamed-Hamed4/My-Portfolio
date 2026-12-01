import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import { motion } from "framer-motion";
import logo from "/logo1.png";

export default function Navbar() {
  const h1Variants = {
    hover: {
      scale: 1.2,
      textShadow: "0px 0px 8px rgb(0, 0, 0)",
      transition: {
        duration: 0.3,
        ease: "easeInOut",
      },
    },
  };

  return (
    <motion.nav
      className="relative z-10 flex items-center justify-between border-b border-sky-200/80 bg-[#f8fcff] px-6 shadow-lg shadow-sky-200/80 lg:mb-12 md:px-16"
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="flex flex-shrink-0">
        {/* motion.div is for animation */}
        <motion.h1
          className="cursor-pointer text-5xl font-semibold tracking-tight text-black lg:mx-14"
          variants={h1Variants}
          whileHover="hover"
        >
          <img className="navbar-logo h-6 w-auto object-contain" src={logo} alt="Hamed Logo" />
        </motion.h1>
      </div>
      <div className="my-4 flex items-center justify-center gap-3 text-3xl lg:mx-14">
        <a
          target="_blank"
          href="https://www.linkedin.com/in/mohamedhamed123/"
          className="inline-flex items-center justify-center rounded-full bg-sky-600 p-2 text-2xl text-white shadow-sm shadow-sky-200 transition-transform duration-500 ease-in-out hover:rotate-[360deg] hover:scale-110 hover:drop-shadow-[0_0_10px_rgb(14,165,233)]"
        >
          <FaLinkedin />
        </a>
        <a
          target="_blank"
          href="https://github.com/Mohamed-Hamed4"
          className="rounded-full bg-slate-800 p-1 text-3xl text-white transition-transform duration-500 ease-in-out hover:rotate-[360deg] hover:scale-110 hover:drop-shadow-[0_0_10px_rgb(71,85,105)]"
        >
          <FaGithub />
        </a>
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://wa.me/201276549536"
          aria-label="WhatsApp"
          className="inline-flex items-center justify-center rounded-full bg-emerald-500 p-2 text-2xl text-white transition-transform duration-500 ease-in-out hover:rotate-[360deg] hover:scale-110 hover:drop-shadow-[0_0_10px_rgb(16,185,129)]"
        >
          <FaWhatsapp />
        </a>
      </div>
    </motion.nav>
  );
}
