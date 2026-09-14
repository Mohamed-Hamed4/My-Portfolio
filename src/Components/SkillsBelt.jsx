import {
  SiCss3,
  SiExpress,
  SiHtml5,
  SiJavascript,
  SiNextdotjs,
  SiNodedotjs,
  SiPython,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

const skills = [
  { name: "HTML5", icon: SiHtml5, color: "text-orange-500" },
  { name: "CSS3", icon: SiCss3, color: "text-blue-500" },
  { name: "JavaScript", icon: SiJavascript, color: "text-yellow-500" },
  { name: "TypeScript", icon: SiTypescript, color: "text-blue-600" },
  { name: "Node.js", icon: SiNodedotjs, color: "text-green-600" },
  { name: "Express.js", icon: SiExpress, color: "text-slate-800" },
  { name: "Next.js", icon: SiNextdotjs, color: "text-slate-950" },
  { name: "Python", icon: SiPython, color: "text-blue-600" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-cyan-500" },
];

function SkillItems() {
  return (
    <div className="flex shrink-0 items-center gap-8 px-4">
      {skills.map(({ name, icon: Icon, color }) => (
        <div
          className="flex min-w-max items-center gap-3 rounded-full border border-sky-200/80 bg-white/70 px-5 py-3 shadow-sm shadow-sky-900/5"
          key={name}
        >
          <Icon className={`text-3xl ${color}`} aria-hidden="true" />
          <span className="text-sm font-semibold tracking-wide text-slate-700">{name}</span>
        </div>
      ))}
    </div>
  );
}

export default function SkillsBelt() {
  return (
    <section className="skills-belt border-b border-sky-200 py-8" aria-label="Skills">
      <div className="overflow-hidden">
        <div className="skills-belt-track flex w-max">
          <SkillItems />
          <div aria-hidden="true">
            <SkillItems />
          </div>
        </div>
      </div>
    </section>
  );
}