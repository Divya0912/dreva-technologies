import Navbar from "@/components/Navbar";
import AnimatedBackground from "@/components/AnimatedBackground";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Technologies from "@/components/Technologies";
import Journey from "@/components/Journey";
import FeaturedProjects from "@/components/FeaturedProjects";
import Thoughts from "@/components/Thoughts";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#03030b] text-white">

      <AnimatedBackground />

      <Navbar />

      <div className="ml-0 md:ml-[88px]">

        <div id="home">
          <Hero />
        </div>

        <div id="about">
          <About />
        </div>

        <Services />

        <div id="technologies">
          <Technologies />
        </div>

        <div id="journey">
          <Journey />
        </div>

        <div id="projects">
          <FeaturedProjects />
        </div>

        <div id="thoughts">
          <Thoughts />
        </div>

        <div id="contact">
          <Contact />
        </div>

      </div>

    </main>
  );
}