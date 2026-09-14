import Hero from "./Components/Hero.jsx";
import About from "./Components/About.jsx";
import Technology from "./Components/Technology.jsx";
import Navbar from "./Components/Navbar.jsx";
import Projects from "./Components/Projects.jsx";
import Contact from "./Components/Contact.jsx";

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden text-slate-700 antialiased selection:bg-sky-200 selection:text-sky-950">
      <Navbar></Navbar>
      <div className="container relative mx-auto px-6 lg:px-8">
        <Hero></Hero>
        <About></About>
        <Technology></Technology>
        <Projects></Projects>
        <Contact></Contact>
      </div>
    </div>
  );
}
