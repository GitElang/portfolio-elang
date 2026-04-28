import { FadeInView } from "@/components/ui/FadeInView";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import ProfessionalJourney from "@/components/sections/ProfessionalJourney";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects"; // Tambahkan ini

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white antialiased">
      <Hero />
      <About /> 
      
      {/* Professional Journey: Hitam */}
      <div className="bg-black">
        <ProfessionalJourney />
      </div>
      
      {/* Skills: Abu */}
      <div className="bg-neutral-900">
        <Skills />
      </div>
      
      {/* Projects: Hitam */}
      <div className="bg-black">
        <Projects />
      </div>
    </main>
  );
}
