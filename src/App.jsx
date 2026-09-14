import Hero from "./Components/Hero.jsx";
import Stack from "./Components/Stack.jsx";
import Technology from "./Components/Technology.jsx";
import Navbar from "./Components/Navbar.jsx";
import Projects from "./Components/Projects.jsx";
import Contact from "./Components/Contact.jsx";
import SkillsBelt from "./Components/SkillsBelt.jsx";

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden text-slate-700 antialiased selection:bg-sky-200 selection:text-sky-950">
      <Navbar></Navbar>
      <div className="container relative mx-auto">
        <Hero></Hero>
        <SkillsBelt></SkillsBelt>
        <Stack></Stack>
        <Technology></Technology>
        <Projects></Projects>
        <Contact></Contact>
      </div>
    </div>
  );
}
