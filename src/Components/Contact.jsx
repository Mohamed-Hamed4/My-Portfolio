import { FaGithub, FaLinkedin } from "react-icons/fa";
import { CONTACT } from "../constants";

export default function Contact() {
  return (
    <div className="border-b border-sky-200 px-6 pb-20 lg:px-12">
      <h2 className="section-heading">
        <span className="section-heading-mark" aria-hidden="true">04</span>
        Get in Touch
      </h2>
      <div className="text-center tracking-tighter">
        <p className="my-4 ">{CONTACT.phoneNo}</p>
        <a href={"mailto:" + CONTACT.email} className="border-b border-sky-500 text-sky-700">
          {CONTACT.email}
        </a>
        <div className="flex justify-center items-center my-6 text-5xl gap-6">
          <a
            target="_blank"
            href="https://www.linkedin.com/in/mohamedhamed123/"
            className="inline-flex items-center justify-center rounded-full bg-sky-600 p-2 text-2xl text-white transition-transform duration-500 ease-in-out hover:rotate-[360deg] hover:scale-110 hover:drop-shadow-[0_0_10px_rgb(14,165,233)]"
          >
            <FaLinkedin />
          </a>
          <a
            target="_blank"
            href="https://github.com/Passive-coder0"
            className="rounded-full bg-slate-800 p-1 text-3xl text-white transition-transform duration-500 ease-in-out hover:rotate-[360deg] hover:scale-110 hover:drop-shadow-[0_0_10px_rgb(71,85,105)]"
          >
            <FaGithub></FaGithub>
          </a>
        </div>
      </div>
    </div>
  );
}
