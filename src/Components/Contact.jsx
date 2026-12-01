import { FaGithub, FaLinkedin, FaEnvelope, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { CONTACT } from "../constants";

export default function Contact() {
  return (
    <>
      <section className="border-b border-slate-800 bg-slate-950 px-6 pb-20 lg:px-12">
        <h2 className="section-heading !text-white">
          <span className="section-heading-mark" aria-hidden="true">04</span>
          Have a project in mind?
        </h2>
        <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(18rem,0.7fr)] md:items-end">
          <div>
            <p className="max-w-xl text-2xl font-medium leading-relaxed tracking-tight text-white lg:text-3xl">
              Let&apos;s build something useful, scalable and beautifully engineered.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="https://wa.me/201276549536"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-white transition-colors duration-500 hover:bg-emerald-400"
              >
                <FaWhatsapp aria-hidden="true" />
                Start a conversation
              </a>
              <a
                href={"mailto:" + CONTACT.email}
                className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-5 py-3 text-sm font-semibold text-slate-900 transition-colors duration-500 hover:bg-white"
              >
                <FaEnvelope aria-hidden="true" />
                Email me
              </a>
            </div>
          </div>
          <div className="space-y-4 border-l border-slate-700 pl-6">
            <a
              href={"mailto:" + CONTACT.email}
              className="group flex items-center gap-3 text-slate-300 transition-colors duration-500 hover:text-sky-300"
            >
              <FaEnvelope className="text-sky-400" aria-hidden="true" />
              <span>{CONTACT.email}</span>
            </a>
            <a
              href={`tel:${CONTACT.phoneNo.replace(/\s/g, "")}`}
              className="group flex items-center gap-3 text-slate-300 transition-colors duration-500 hover:text-sky-300"
            >
              <FaPhoneAlt className="text-sky-400" aria-hidden="true" />
              <span>{CONTACT.phoneNo}</span>
            </a>
            <div className="flex items-center gap-3 pt-2">
              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://www.linkedin.com/in/mohamedhamed123/"
                aria-label="LinkedIn"
                className="inline-flex items-center justify-center rounded-full bg-sky-600 p-2 text-xl text-white transition-transform duration-500 ease-in-out hover:rotate-[360deg] hover:scale-110 hover:drop-shadow-[0_0_10px_rgb(14,165,233)]"
              >
                <FaLinkedin />
              </a>
              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://github.com/Mohamed-Hamed4"
                aria-label="GitHub"
                className="inline-flex items-center justify-center rounded-full bg-slate-800 p-2 text-xl text-white transition-transform duration-500 ease-in-out hover:rotate-[360deg] hover:scale-110 hover:drop-shadow-[0_0_10px_rgb(71,85,105)]"
              >
                <FaGithub />
              </a>
            </div>
          </div>
        </div>
      </section>
      <footer className="flex flex-col gap-2 bg-slate-900 px-6 py-5 text-xs tracking-wide text-slate-400 sm:flex-row sm:items-center sm:justify-between lg:px-12">
        <span>© 2026 Mohamed Hamed. All rights reserved.</span>
        <span className="text-sky-400">Full-Stack Developer</span>
      </footer>
    </>
  );
}
